import { createRenderer, createSSRApp, defineComponent, h } from 'vue'
import { renderToString } from 'vue/server-renderer'
import { afterEach, describe, expect, it, vi } from 'vitest'
import { readFileSync } from 'node:fs'
import { runInNewContext } from 'node:vm'
import ThemeToggle from '../src/components/ThemeToggle.vue'
import { providePortfolioTheme, themeStorageKey } from '../src/composables/theme'

const renderer = createRenderer<object, object>({
  patchProp: () => {},
  insert: () => {},
  remove: () => {},
  createElement: () => ({}),
  createText: () => ({}),
  createComment: () => ({}),
  setText: () => {},
  setElementText: () => {},
  parentNode: () => null,
  nextSibling: () => null,
})
afterEach(() => vi.unstubAllGlobals())

function environment(saved: string | null = null, blocked = false) {
  const handlers = new Map<string, (event: StorageEvent) => void>()
  const meta = { setAttribute: vi.fn() }
  const document = {
    documentElement: { dataset: {} as Record<string, string> },
    querySelector: () => meta,
  }
  const storage = {
    getItem: vi.fn(() => {
      if (blocked) throw new Error('Blocked storage')
      return saved
    }),
    setItem: vi.fn(() => {
      if (blocked) throw new Error('Blocked storage')
    }),
  }
  const window = {
    localStorage: storage,
    addEventListener: vi.fn((name: string, listener: (event: StorageEvent) => void) =>
      handlers.set(name, listener),
    ),
    removeEventListener: vi.fn((name: string) => handlers.delete(name)),
  }
  vi.stubGlobal('document', document)
  vi.stubGlobal('window', window)
  let context: ReturnType<typeof providePortfolioTheme> | undefined
  const app = renderer.createApp(
    defineComponent({
      setup() {
        context = providePortfolioTheme()
        return () => h('div')
      },
    }),
  )
  app.mount({})
  return { context: context!, app, handlers, storage, document, meta }
}

describe('theme preference and accessibility', () => {
  it('exposes a labeled native toggle without requiring browser storage during server rendering', async () => {
    const html = await renderToString(createSSRApp(ThemeToggle))
    expect(html).toContain('type="button"')
    expect(html).toContain('aria-label="Switch to light theme"')
  })
  it.each([
    ['light', 'light'],
    ['dark', 'dark'],
    [null, 'dark'],
    ['unknown', 'dark'],
  ])('uses saved preference %s with a safe default', (saved, expected) => {
    const env = environment(saved)
    try {
      expect(env.context.theme.value).toBe(expected)
      expect(env.document.documentElement.dataset.theme).toBe(expected)
    } finally {
      env.app.unmount()
    }
  })
  it('toggles both directions, persists the preference, updates browser chrome, and cleans up', () => {
    const env = environment()
    try {
      env.context.toggleTheme()
      expect(env.context.theme.value).toBe('light')
      expect(env.document.documentElement.dataset.theme).toBe('light')
      expect(env.storage.setItem).toHaveBeenLastCalledWith(themeStorageKey, 'light')
      expect(env.meta.setAttribute).toHaveBeenLastCalledWith('content', '#e8ebf0')
      env.context.toggleTheme()
      expect(env.context.theme.value).toBe('dark')
      expect(env.storage.setItem).toHaveBeenLastCalledWith(themeStorageKey, 'dark')
      expect(env.meta.setAttribute).toHaveBeenLastCalledWith('content', '#252830')
    } finally {
      env.app.unmount()
    }
    expect(env.handlers.size).toBe(0)
  })
  it('still changes theme when localStorage is blocked', () => {
    const env = environment(null, true)
    try {
      expect(() => env.context.toggleTheme()).not.toThrow()
      expect(env.context.theme.value).toBe('light')
    } finally {
      env.app.unmount()
    }
  })
  it('synchronizes preference changes from another tab and ignores unrelated storage', () => {
    const env = environment()
    try {
      const handler = env.handlers.get('storage')!
      handler({ key: 'unrelated', newValue: 'light' } as StorageEvent)
      expect(env.context.theme.value).toBe('dark')
      handler({ key: themeStorageKey, newValue: 'light' } as StorageEvent)
      expect(env.context.theme.value).toBe('light')
      handler({ key: themeStorageKey, newValue: null } as StorageEvent)
      expect(env.context.theme.value).toBe('dark')
    } finally {
      env.app.unmount()
    }
  })
})

const bootstrap = readFileSync(new URL('../public/theme-init.js', import.meta.url), 'utf8')
describe('theme before first paint', () => {
  it.each(['dark', 'light', 'invalid', null])(
    'applies saved %s safely before the app loads',
    (saved) => {
      const dataset = {}
      const setAttribute = vi.fn()
      runInNewContext(bootstrap, {
        localStorage: { getItem: () => saved },
        document: { documentElement: { dataset }, querySelector: () => ({ setAttribute }) },
      })
      expect(dataset).toEqual({ theme: saved === 'light' ? 'light' : 'dark' })
    },
  )
  it('defaults to dark if storage access is denied', () => {
    const dataset = {}
    expect(() =>
      runInNewContext(bootstrap, {
        localStorage: {
          getItem: () => {
            throw new Error('Blocked')
          },
        },
        document: { documentElement: { dataset }, querySelector: () => null },
      }),
    ).not.toThrow()
    expect(dataset).toEqual({ theme: 'dark' })
  })
})

function luminance(hex: string) {
  const channels = [0, 2, 4]
    .map((offset) => parseInt(hex.slice(offset, offset + 2), 16) / 255)
    .map((value) => (value <= 0.04045 ? value / 12.92 : ((value + 0.055) / 1.055) ** 2.4))
  return channels.reduce(
    (total, value, index) => total + value * [0.2126, 0.7152, 0.0722][index],
    0,
  )
}
function contrast(first: string, second: string) {
  const [dark, light] = [luminance(first), luminance(second)].sort((a, b) => a - b)
  return (light + 0.05) / (dark + 0.05)
}
it.each(['dark', 'light'])('keeps %s theme text and action colors at WCAG AA contrast', (theme) => {
  const css = readFileSync(new URL('../src/styles/soft-ui.css', import.meta.url), 'utf8')
  const dark = css.match(/:root \{([\s\S]*?)\}/)![1]
  const light = css.match(/:root\[data-theme='light'\] \{([\s\S]*?)\}/)![1]
  const tokens = Object.fromEntries(
    [...`${dark}\n${theme === 'light' ? light : ''}`.matchAll(/(--[\w-]+): #([0-9a-f]{6});/g)].map(
      (match) => [match[1], match[2]],
    ),
  )
  for (const fg of ['--text', '--text-secondary', '--accent-text', '--cyan'])
    for (const bg of ['--background', '--surface'])
      expect(contrast(tokens[fg], tokens[bg]), `${theme}: ${fg} on ${bg}`).toBeGreaterThanOrEqual(
        4.5,
      )
  for (const endpoint of ['b59afc', '85e6f2'])
    expect(contrast(tokens['--on-accent'], endpoint)).toBeGreaterThanOrEqual(4.5)
})
