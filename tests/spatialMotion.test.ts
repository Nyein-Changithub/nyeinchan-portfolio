import { createRenderer, defineComponent, h, nextTick, shallowRef } from 'vue'
import { afterEach, describe, expect, it, vi } from 'vitest'
import { useSpatialMotion } from '../src/composables/spatialMotion'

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

function setup(reduced = false, fine = true) {
  const preferenceHandlers = new Map<string, () => void>()
  const documentHandlers = new Map<string, () => void>()
  const preference = {
    matches: reduced,
    addEventListener: vi.fn((name: string, fn: () => void) => preferenceHandlers.set(name, fn)),
    removeEventListener: vi.fn((name: string) => preferenceHandlers.delete(name)),
  }
  const frames = new Map<number, FrameRequestCallback>()
  let frameId = 0
  const rootValues = new Map<string, string>()
  const surfaceValues = new Map<string, string>()
  function style(values: Map<string, string>) {
    return {
      setProperty: (name: string, value: string) => values.set(name, value),
      removeProperty: (name: string) => values.delete(name),
    }
  }
  class Target {
    style = style(surfaceValues)
    closest() {
      return this
    }
    getBoundingClientRect() {
      return { left: 0, top: 0, width: 100, height: 100 }
    }
  }
  vi.stubGlobal('Element', Target)
  const win = {
    innerWidth: 1000,
    innerHeight: 800,
    matchMedia: (query: string) =>
      query.includes('reduced-motion') ? preference : { matches: fine },
    requestAnimationFrame: vi.fn((fn: FrameRequestCallback) => {
      frames.set(++frameId, fn)
      return frameId
    }),
    cancelAnimationFrame: vi.fn((id: number) => frames.delete(id)),
  }
  const doc = {
    hidden: false,
    addEventListener: vi.fn((name: string, fn: () => void) => documentHandlers.set(name, fn)),
    removeEventListener: vi.fn((name: string) => documentHandlers.delete(name)),
  }
  vi.stubGlobal('window', win)
  vi.stubGlobal('document', doc)
  const root = { style: style(rootValues) } as unknown as HTMLElement
  let motion: ReturnType<typeof useSpatialMotion> | undefined
  const component = defineComponent({
    setup() {
      motion = useSpatialMotion(shallowRef(root))
      return () => h('div')
    },
  })
  const app = renderer.createApp(component)
  app.mount({})
  return {
    app,
    motion: motion!,
    win,
    doc,
    rootValues,
    surfaceValues,
    preference,
    preferenceHandlers,
    documentHandlers,
    frames,
    event: {
      pointerType: 'mouse',
      clientX: 10000,
      clientY: 10000,
      target: new Target(),
    } as unknown as PointerEvent,
    flush: () => {
      const callbacks = [...frames.values()]
      frames.clear()
      callbacks.forEach((fn) => fn(0))
    },
  }
}

describe('page-wide motion preferences and pointer lifecycle', () => {
  it('bounds pointer transforms, batches events, stops on pause, and cleans up', async () => {
    const state = setup()
    try {
      expect(state.motion.active.value).toBe(true)
      state.motion.onPointerMove(state.event)
      state.motion.onPointerMove(state.event)
      expect(state.frames.size).toBe(1)
      state.flush()
      expect(state.rootValues.get('--parallax-x')).toBe('7deg')
      expect(state.rootValues.get('--parallax-y')).toBe('-4deg')
      expect(state.surfaceValues.get('--depth-y')).toBe('3deg')
      expect(state.surfaceValues.get('--depth-x')).toBe('-2.5deg')
      state.motion.onPointerMove(state.event)
      state.motion.toggleMotion()
      await nextTick()
      expect(state.motion.active.value).toBe(false)
      expect(state.frames.size).toBe(0)
      expect(state.rootValues.size).toBe(0)
      expect(state.surfaceValues.size).toBe(0)
      state.motion.onPointerMove(state.event)
      expect(state.frames.size).toBe(0)
      state.motion.toggleMotion()
      expect(state.motion.active.value).toBe(true)
    } finally {
      state.app.unmount()
      expect(state.documentHandlers.size).toBe(0)
      expect(state.preferenceHandlers.size).toBe(0)
      expect(state.frames.size).toBe(0)
    }
  })
  it('honors initial and changed reduced-motion settings and background-tab visibility', async () => {
    const state = setup(true)
    try {
      expect(state.motion.active.value).toBe(false)
      state.motion.toggleMotion()
      expect(state.motion.active.value).toBe(false)
      state.preference.matches = false
      state.preferenceHandlers.get('change')?.()
      expect(state.motion.active.value).toBe(true)
      state.motion.onPointerMove(state.event)
      state.flush()
      state.doc.hidden = true
      state.documentHandlers.get('visibilitychange')?.()
      await nextTick()
      expect(state.motion.active.value).toBe(false)
      expect(state.rootValues.size).toBe(0)
      state.doc.hidden = false
      state.documentHandlers.get('visibilitychange')?.()
      expect(state.motion.active.value).toBe(true)
      state.preference.matches = true
      state.preferenceHandlers.get('change')?.()
      expect(state.motion.active.value).toBe(false)
    } finally {
      state.app.unmount()
    }
  })
  it('does not schedule pointer parallax on touch or coarse-pointer devices', () => {
    const state = setup(false, false)
    try {
      state.motion.onPointerMove(state.event)
      state.motion.onPointerMove({ ...state.event, pointerType: 'touch' } as PointerEvent)
      expect(state.frames.size).toBe(0)
      expect(state.win.requestAnimationFrame).not.toHaveBeenCalled()
    } finally {
      state.app.unmount()
    }
  })
})
