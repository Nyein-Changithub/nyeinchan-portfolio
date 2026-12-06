import { createRenderer, defineComponent, h, nextTick } from 'vue'
import { createMemoryHistory, createRouter } from 'vue-router'
import { expect, it, vi } from 'vitest'
import { caseStudySections, useCaseStudyNavigation } from '../src/composables/caseStudyNavigation'

it('tracks all six sections, interrupted anchor clicks, page end, route changes, and cleanup', async () => {
  vi.useFakeTimers()
  const handlers = new Map<string, (event?: unknown) => void>()
  const frames = new Map<number, FrameRequestCallback>()
  let frameId = 0
  let offset = 0
  let headerBottom = 90
  const win = {
    scrollY: 0,
    innerHeight: 800,
    addEventListener: vi.fn((type: string, fn: (event?: unknown) => void) =>
      handlers.set(type, fn),
    ),
    removeEventListener: vi.fn((type: string) => handlers.delete(type)),
    requestAnimationFrame: vi.fn((fn: FrameRequestCallback) => {
      frames.set(++frameId, fn)
      return frameId
    }),
    cancelAnimationFrame: vi.fn((id: number) => frames.delete(id)),
  }
  const disconnect = vi.fn()
  let resize: ResizeObserverCallback | undefined
  vi.stubGlobal(
    'ResizeObserver',
    class {
      constructor(fn: ResizeObserverCallback) {
        resize = fn
      }
      observe = vi.fn()
      disconnect = disconnect
    },
  )
  vi.stubGlobal('window', win)
  vi.stubGlobal('document', {
    documentElement: { scrollHeight: 5000 },
    querySelector: (selector: string) =>
      selector === '.site-header'
        ? { getBoundingClientRect: () => ({ bottom: headerBottom }) }
        : {},
    getElementById: (id: string) => {
      const index = caseStudySections.findIndex((section) => section.id === id)
      return index < 0
        ? null
        : { getBoundingClientRect: () => ({ top: 900 + index * 600 - offset }) }
    },
  })
  function flush() {
    const callbacks = [...frames.values()]
    frames.clear()
    callbacks.forEach((fn) => fn(0))
  }
  function scroll(to: number) {
    offset = to
    win.scrollY = to
    handlers.get('scroll')?.()
    flush()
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
  let navigation: ReturnType<typeof useCaseStudyNavigation> | undefined
  const component = defineComponent({
    setup() {
      navigation = useCaseStudyNavigation()
      return () => h('div')
    },
  })
  const router = createRouter({
    history: createMemoryHistory(),
    routes: [{ path: '/work/:slug', component }],
  })
  await router.push('/work/first')
  const app = renderer.createApp(component).use(router)
  try {
    app.mount({})
    flush()
    expect(navigation!.activeSection.value).toBe('context')
    for (const [index, section] of caseStudySections.entries()) {
      scroll(900 + index * 600 - 114)
      expect(navigation!.activeSection.value).toBe(section.id)
    }
    scroll(1400)
    expect(navigation!.activeSection.value).toBe('contributions')
    navigation!.activateSection('stack')
    scroll(2000)
    expect(navigation!.activeSection.value).toBe('stack')
    handlers.get('wheel')?.()
    flush()
    expect(navigation!.activeSection.value).toBe('overview')
    navigation!.activateSection('stack')
    vi.advanceTimersByTime(1500)
    flush()
    expect(navigation!.activeSection.value).toBe('overview')
    scroll(4200)
    expect(navigation!.activeSection.value).toBe('stack')
    await router.push('/work/second#decisions')
    await nextTick()
    expect(navigation!.activeSection.value).toBe('decisions')
    scroll(2586)
    expect(navigation!.activeSection.value).toBe('decisions')
    headerBottom = 150
    scroll(2526)
    handlers.get('resize')?.()
    flush()
    expect(navigation!.activeSection.value).toBe('decisions')
    scroll(0)
    expect(navigation!.activeSection.value).toBe('context')
    resize?.([], {} as ResizeObserver)
    flush()
    await router.push('/work/third')
    await nextTick()
    flush()
    expect(navigation!.activeSection.value).toBe('context')
    navigation!.activateSection('stack')
    app.unmount()
    expect(handlers.size).toBe(0)
    expect(frames.size).toBe(0)
    expect(vi.getTimerCount()).toBe(0)
    expect(disconnect).toHaveBeenCalled()
  } finally {
    if (handlers.size) app.unmount()
    vi.unstubAllGlobals()
    vi.useRealTimers()
  }
})
