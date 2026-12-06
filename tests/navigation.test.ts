import { describe, expect, it, vi } from 'vitest'
import { createRenderer, defineComponent, h, nextTick } from 'vue'
import { createMemoryHistory, createRouter } from 'vue-router'
import {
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
    expect(sectionFromRoute('/', '')).toBeNull()
    expect(sectionFromRoute('/work', '')).toBe('work')
    expect(sectionFromRoute('/work/hotel-api-integration', '#stack')).toBe('work')
    expect(sectionFromRoute('/workshop', '')).toBeNull()
  })
  it('keeps the preceding section active between headings while scrolling down or up', () => {
    const positions = [
      { id: 'work' as const, top: -900 },
      { id: 'expertise' as const, top: 100 },
      { id: 'experience' as const, top: 900 },
      { id: 'contact' as const, top: 1800 },
    ]
    expect(sectionFromPositions(positions, 112)).toBe('expertise')
    expect(sectionFromPositions(positions, 80)).toBe('work')
    expect(sectionFromPositions(positions, 1000)).toBe('experience')
    expect(sectionFromPositions(positions, 1800)).toBe('contact')
  })
  it('does not highlight a section before the visitor reaches the work section', () => {
    expect(sectionFromPositions([{ id: 'work', top: 700 }], 112)).toBeNull()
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
  let pageHeight = 4000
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
    work: 700,
    expertise: 1600,
    experience: 2400,
    contact: 3300,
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
    expect(navigation?.activeSection.value).toBeNull()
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
    pageHeight = 3200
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
