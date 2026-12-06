import { computed, createSSRApp, createRenderer, defineComponent, h, provide, ref } from 'vue'
import { renderToString } from 'vue/server-renderer'
import { afterEach, describe, expect, it, vi } from 'vitest'
import ProjectVisual from '../src/components/ProjectVisual.vue'
import DeveloperPortrait from '../src/components/DeveloperPortrait.vue'
import DeveloperWorkspace from '../src/components/DeveloperWorkspace.vue'
import { profile } from '../src/data/portfolio'
import { motionKey } from '../src/composables/motionContext'
import { useRevealMotion } from '../src/composables/revealMotion'
import type { Project } from '../src/types/portfolio'

const originalPortrait = profile.portraitUrl
afterEach(() => {
  profile.portraitUrl = originalPortrait
  vi.unstubAllGlobals()
})

describe('truthful visual assets', () => {
  it.each([
    'health',
    'transport',
    'hotel',
    'commerce',
    'integration',
    'lab',
  ] as Project['visual'][])(
    'labels %s as a conceptual illustration instead of a screenshot',
    async (variant) => {
      const html = await renderToString(createSSRApp(ProjectVisual, { variant }))
      expect(html).toContain('role="img"')
      expect(html).toContain('conceptual domain illustration')
      expect(html).toContain('Conceptual illustration')
      expect(html).not.toContain('<image')
      expect(html).not.toContain('<script')
      expect(html).not.toContain('https://')
    },
  )
  it('provides an original 3D workspace with a labeled keyboard-operable native rotation control', async () => {
    const html = await renderToString(createSSRApp(DeveloperWorkspace))
    expect(html).toContain('aria-labelledby="workspace-caption"')
    expect(html).toContain('for="workspace-rotation"')
    expect(html).toContain('id="workspace-rotation"')
    expect(html).toContain('type="range"')
    expect(html).toContain('aria-valuetext="-24 degrees"')
    expect(html).toContain('Reset')
    expect(html).toContain('An original 3D illustration')
    expect(html).toContain('Explore the 3D scene')
    expect(html).not.toContain('Backend · Server · Mobile')
    expect(html).not.toContain('CSS 3D')
    expect(html).not.toContain('<canvas')
    expect(html).not.toContain('https://')
  })
  it('uses an honest initials fallback when the owner has not provided a photo', async () => {
    profile.portraitUrl = null
    const html = await renderToString(createSSRApp(DeveloperPortrait))
    expect(html).toContain('Nyein Chan Aung initials')
    expect(html).not.toContain('<img')
  })
  it('uses the configured owner portrait in the circular hero with reserved dimensions', async () => {
    profile.portraitUrl = '/profile/portrait.webp'
    const html = await renderToString(createSSRApp(DeveloperPortrait, { featured: true }))
    expect(html).toContain('portrait-featured')
    expect(html).toContain('alt="Portrait of Nyein Chan Aung"')
    expect(html).toContain('width="400" height="400"')
    expect(html).not.toContain('Nyein Chan Aung initials')
  })
  it('gives an approved portrait accessible text and reserved layout space when configured', async () => {
    profile.portraitUrl = '/profile/portrait.webp'
    const html = await renderToString(createSSRApp(DeveloperPortrait))
    expect(html).toContain('src="/profile/portrait.webp"')
    expect(html).toContain('alt="Portrait of Nyein Chan Aung"')
    expect(html).toContain('width="88" height="88"')
  })
})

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

describe('progressive motion lifecycle', () => {
  it('leaves content alone when reduced motion is requested', () => {
    vi.stubGlobal('window', {
      matchMedia: () => ({
        matches: true,
        addEventListener: vi.fn(),
        removeEventListener: vi.fn(),
      }),
    })
    const observer = vi.fn()
    vi.stubGlobal('IntersectionObserver', observer)
    const component = defineComponent({
      setup() {
        useRevealMotion(ref(null))
        return () => h('div')
      },
    })
    const app = renderer.createApp(component)
    try {
      app.mount({})
      expect(observer).not.toHaveBeenCalled()
    } finally {
      app.unmount()
    }
  })
  it('disconnects on global pause and observes again on resume', () => {
    const enabled = ref(false)
    const preference = { matches: false, addEventListener: vi.fn(), removeEventListener: vi.fn() }
    vi.stubGlobal('window', { matchMedia: () => preference })
    const observe = vi.fn(),
      disconnect = vi.fn()
    vi.stubGlobal(
      'IntersectionObserver',
      class {
        observe = observe
        disconnect = disconnect
      },
    )
    const element = { classList: { remove: vi.fn() } }
    const root = { querySelectorAll: () => [element] } as unknown as HTMLElement
    const child = defineComponent({
      setup() {
        useRevealMotion(ref(root))
        return () => h('div')
      },
    })
    const app = renderer.createApp(
      defineComponent({
        setup() {
          provide(
            motionKey,
            computed(() => enabled.value),
          )
          return () => h(child)
        },
      }),
    )
    app.mount({})
    try {
      expect(observe).not.toHaveBeenCalled()
      enabled.value = true
      expect(observe).toHaveBeenCalledOnce()
      enabled.value = false
      expect(disconnect).toHaveBeenCalled()
      expect(element.classList.remove).toHaveBeenCalledWith('motion-arrived')
      enabled.value = true
      expect(observe).toHaveBeenCalledTimes(2)
    } finally {
      app.unmount()
    }
    expect(preference.removeEventListener).toHaveBeenCalled()
  })
  it('animates re-entry, honors preference changes, and disconnects/removes listeners', () => {
    const element = { classList: { add: vi.fn(), remove: vi.fn() } }
    const preference = { matches: false, addEventListener: vi.fn(), removeEventListener: vi.fn() }
    vi.stubGlobal('window', { matchMedia: () => preference })
    const observe = vi.fn(),
      unobserve = vi.fn(),
      disconnect = vi.fn()
    let callback: IntersectionObserverCallback | undefined
    vi.stubGlobal(
      'IntersectionObserver',
      class {
        constructor(fn: IntersectionObserverCallback) {
          callback = fn
        }
        observe = observe
        unobserve = unobserve
        disconnect = disconnect
      },
    )
    const root = { querySelectorAll: vi.fn(() => [element]) } as unknown as HTMLElement
    const component = defineComponent({
      setup() {
        useRevealMotion(ref(root))
        return () => h('div')
      },
    })
    const app = renderer.createApp(component)
    try {
      app.mount({})
      expect(observe).toHaveBeenCalledWith(element)
      callback?.(
        [{ isIntersecting: true, target: element } as unknown as IntersectionObserverEntry],
        {} as IntersectionObserver,
      )
      expect(element.classList.add).toHaveBeenCalledWith('motion-arrived')
      expect(unobserve).not.toHaveBeenCalled()
      callback?.(
        [{ isIntersecting: false, target: element } as unknown as IntersectionObserverEntry],
        {} as IntersectionObserver,
      )
      expect(element.classList.remove).toHaveBeenCalledWith('motion-arrived')
      callback?.(
        [{ isIntersecting: true, target: element } as unknown as IntersectionObserverEntry],
        {} as IntersectionObserver,
      )
      expect(element.classList.add).toHaveBeenCalledTimes(2)
      preference.matches = true
      preference.addEventListener.mock.calls[0]?.[1]()
      expect(disconnect).toHaveBeenCalled()
      expect(element.classList.remove).toHaveBeenCalledWith('motion-arrived')
    } finally {
      app.unmount()
      expect(preference.removeEventListener).toHaveBeenCalledWith('change', expect.any(Function))
    }
  })
})
