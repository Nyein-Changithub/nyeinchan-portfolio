import { describe, expect, it, vi } from 'vitest'
import { createRenderer, defineComponent, h, nextTick } from 'vue'
import { createMemoryHistory, createRouter } from 'vue-router'
import {
  navigationSections,
  sectionFromPositions,
  sectionFromRoute,
  useActiveNavigation,
} from '../src/composables/activeNavigation'

describe('navigation destination and scroll selection', () => {
  it('distinguishes homepage anchors, nested work pages, and unrelated routes', () => {
    expect(sectionFromRoute('/', '#expertise')).toBe('expertise')
    expect(sectionFromRoute('/', '#experience')).toBe('experience')
    expect(sectionFromRoute('/', '#contact')).toBe('contact')
    expect(sectionFromRoute('/', '#engineering')).toBeNull()
    expect(sectionFromRoute('/', '')).toBe('home')
    expect(sectionFromRoute('/', '#home')).toBe('home')
    expect(sectionFromRoute('/', '#about')).toBe('about')
    expect(sectionFromRoute('/', '#education')).toBe('education')
    expect(sectionFromRoute('/', '#unknown')).toBeNull()
    expect(sectionFromRoute('/work', '')).toBe('work')
    expect(sectionFromRoute('/work/hotel-api-integration', '#stack')).toBe('work')
    expect(sectionFromRoute('/workshop', '')).toBeNull()
  })
  it('selects every destination at its boundary in actual document order', () => {
    const positions = navigationSections.map((id, index) => ({ id, top: index * 700 }))
    for (const [index, id] of navigationSections.entries()) {
      expect(sectionFromPositions(positions, index * 700)).toBe(id)
      if (index > 0)
        expect(sectionFromPositions(positions, index * 700 - 1)).toBe(navigationSections[index - 1])
    }
    // Reversing boundary checks exercises the same selection while scrolling up.
    for (let index = positions.length - 1; index >= 0; index--)
      expect(sectionFromPositions(positions, index * 700 + 100)).toBe(navigationSections[index])
  })
  it('does not highlight a section on unrelated or empty documents', () => {
    expect(sectionFromPositions([{ id: 'home', top: 700 }], 112)).toBeNull()
    expect(sectionFromPositions([], 112)).toBeNull()
  })
})

// Mount the composable with a minimal Vue renderer to exercise route/scroll state
// and cleanup. This verifies lifecycle behavior, not browser layout geometry.
it('updates selected navigation after route changes, interrupted clicks, and scrolling; cleans up on unmount', async () => {
  vi.useFakeTimers()
  const handlers = new Map<string, () => void>()
  const frames = new Map<number, FrameRequestCallback>()
  let frameId = 0
  let offset = 0
  let pageHeight = 4800
  const win = {
    scrollY: 0,
    innerHeight: 800,
    addEventListener: vi.fn((type: string, callback: () => void) => handlers.set(type, callback)),
    removeEventListener: vi.fn((type: string) => handlers.delete(type)),
    requestAnimationFrame: vi.fn((callback: FrameRequestCallback) => {
      frames.set(++frameId, callback)
      return frameId
    }),
    cancelAnimationFrame: vi.fn((id: number) => frames.delete(id)),
  }
  const tops: Record<string, number> = {
    home: 0,
    about: 700,
    expertise: 1600,
    experience: 2400,
    work: 3000,
    education: 3500,
    contact: 4300,
  }
  vi.stubGlobal('window', win)
  vi.stubGlobal('document', {
    querySelector: () => ({ getBoundingClientRect: () => ({ height: 72 }) }),
    getElementById: (id: string) =>
      id in tops ? { getBoundingClientRect: () => ({ top: tops[id] - offset }) } : null,
    documentElement: {
      get scrollHeight() {
        return pageHeight
      },
    },
  })
  const flushFrames = () => {
    const pending = [...frames.values()]
    frames.clear()
    pending.forEach((fn) => fn(0))
  }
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
  let navigation: ReturnType<typeof useActiveNavigation> | undefined
  const component = defineComponent({
    setup() {
      navigation = useActiveNavigation()
      return () => h('div')
    },
  })
  const router = createRouter({
    history: createMemoryHistory(),
    routes: [{ path: '/:pathMatch(.*)*', component }],
  })
  await router.push('/')
  const app = renderer.createApp(component).use(router)
  try {
    app.mount({})
    flushFrames()
    expect(navigation?.activeSection.value).toBe('home')
    offset = 1650
    win.scrollY = offset
    handlers.get('scroll')?.()
    flushFrames()
    expect(navigation?.activeSection.value).toBe('expertise')
    navigation?.activateSection('contact')
    expect(navigation?.activeSection.value).toBe('contact')
    handlers.get('scroll')?.()
    flushFrames()
    expect(navigation?.activeSection.value).toBe('contact')
    handlers.get('wheel')?.()
    flushFrames()
    expect(navigation?.activeSection.value).toBe('expertise')
    await router.push('/#experience')
    await nextTick()
    expect(navigation?.activeSection.value).toBe('experience')
    offset = 2400
    win.scrollY = offset
    handlers.get('scroll')?.()
    flushFrames()
    expect(navigation?.activeSection.value).toBe('experience')
    await router.push('/#education')
    await nextTick()
    expect(navigation?.activeSection.value).toBe('education')
    offset = 3500
    win.scrollY = offset
    handlers.get('scroll')?.()
    flushFrames()
    expect(navigation?.activeSection.value).toBe('education')
    offset = 4000
    win.scrollY = offset
    pageHeight = 4800
    handlers.get('scroll')?.()
    flushFrames()
    expect(navigation?.activeSection.value).toBe('contact')
    await router.push('/work/hotel-api-integration')
    await nextTick()
    flushFrames()
    expect(navigation?.activeSection.value).toBe('work')
  } finally {
    app.unmount()
    expect(handlers.size).toBe(0)
    expect(frames.size).toBe(0)
    expect(vi.getTimerCount()).toBe(0)
    vi.unstubAllGlobals()
    vi.useRealTimers()
  }
})
