import { computed, createRenderer, defineComponent, h, provide, ref, shallowRef } from 'vue'
import { afterEach, describe, expect, it, vi } from 'vitest'
import { usePointerEffects } from '../src/composables/pointerEffects'
import { motionKey } from '../src/composables/motionContext'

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
afterEach(() => {
  vi.unstubAllGlobals()
  vi.useRealTimers()
})
function setup(finePointer = true) {
  vi.useFakeTimers()
  const motion = ref(true)
  const handlers = new Map<string, (event?: unknown) => void>()
  const frames = new Map<number, FrameRequestCallback>()
  const coordinates = new Map<string, string>()
  const classes = new Set<string>()
  let id = 0
  class Target {
    constructor(public kind = 'button') {}
    closest(selector: string) {
      return selector.split(',').includes(this.kind) ? this : null
    }
  }
  vi.stubGlobal('Element', Target)
  const fine = { matches: finePointer, addEventListener: vi.fn(), removeEventListener: vi.fn() }
  const win = {
    matchMedia: () => fine,
    requestAnimationFrame: vi.fn((fn: FrameRequestCallback) => {
      frames.set(++id, fn)
      return id
    }),
    cancelAnimationFrame: vi.fn((key: number) => frames.delete(key)),
    addEventListener: vi.fn((name: string, fn: (event?: unknown) => void) =>
      handlers.set(name, fn),
    ),
    removeEventListener: vi.fn((name: string) => handlers.delete(name)),
  }
  vi.stubGlobal('window', win)
  vi.stubGlobal('document', {
    documentElement: {
      classList: {
        add: (name: string) => classes.add(name),
        remove: (name: string) => classes.delete(name),
      },
    },
    addEventListener: win.addEventListener,
    removeEventListener: win.removeEventListener,
  })
  const root = {
    style: { setProperty: (name: string, value: string) => coordinates.set(name, value) },
  } as unknown as HTMLElement
  let effects: ReturnType<typeof usePointerEffects> | undefined
  const app = renderer.createApp(
    defineComponent({
      setup() {
        provide(
          motionKey,
          computed(() => motion.value),
        )
        return () =>
          h(
            defineComponent({
              setup() {
                effects = usePointerEffects(shallowRef(root))
                return () => h('div')
              },
            }),
          )
      },
    }),
  )
  app.mount({})
  const event = (kind = 'button', pointerType = 'mouse') => ({
    target: new Target(kind),
    pointerType,
    clientX: 100,
    clientY: 200,
    button: 0,
  })
  return {
    app,
    effects: effects!,
    motion,
    fine,
    handlers,
    frames,
    coordinates,
    classes,
    event,
    flush() {
      const pending = [...frames.values()]
      frames.clear()
      pending.forEach((fn) => fn(0))
    },
  }
}
describe('pointer decoration lifecycle', () => {
  it('batches position updates, expands on controls, restarts click ripples, and restores native cursor for keyboard input', () => {
    const env = setup()
    try {
      expect(env.classes.size).toBe(0)
      env.handlers.get('pointermove')!(env.event())
      env.handlers.get('pointermove')!(env.event())
      expect(env.frames.size).toBe(1)
      env.flush()
      expect(env.coordinates.get('--cursor-x')).toBe('100px')
      expect(env.coordinates.get('--cursor-y')).toBe('200px')
      expect(env.effects.visible.value).toBe(true)
      expect(env.effects.engaged.value).toBe(true)
      expect(env.classes.has('portfolio-cursor-on')).toBe(true)
      env.handlers.get('pointerdown')!(env.event())
      const first = env.effects.ripple.value!.id
      env.handlers.get('pointerup')!()
      expect(env.effects.pressed.value).toBe(false)
      env.handlers.get('pointerdown')!(env.event())
      expect(env.effects.ripple.value!.id).toBeGreaterThan(first)
      vi.advanceTimersByTime(450)
      expect(env.effects.ripple.value).toBeNull()
      env.handlers.get('keydown')!()
      expect(env.effects.visible.value).toBe(false)
      expect(env.classes.size).toBe(0)
      expect(env.frames.size).toBe(0)
    } finally {
      env.app.unmount()
    }
    expect(env.handlers.size).toBe(0)
    expect(vi.getTimerCount()).toBe(0)
    expect(env.fine.removeEventListener).toHaveBeenCalled()
  })
  it('ignores coarse/touch input and preserves text editing cursors', () => {
    const env = setup(false)
    try {
      env.handlers.get('pointermove')!(env.event())
      expect(env.frames.size).toBe(0)
      env.fine.matches = true
      env.handlers.get('pointermove')!(env.event('button', 'touch'))
      expect(env.frames.size).toBe(0)
      env.handlers.get('pointermove')!(env.event())
      env.flush()
      env.handlers.get('pointermove')!(env.event('input'))
      expect(env.classes.size).toBe(0)
      expect(env.effects.visible.value).toBe(false)
      env.handlers.get('pointerdown')!(env.event('textarea'))
      expect(env.effects.ripple.value).toBeNull()
    } finally {
      env.app.unmount()
    }
  })
  it('cancels pending frames/ripples on pause, blur and page exit, then cleans up', () => {
    const env = setup()
    try {
      env.handlers.get('pointerdown')!(env.event())
      expect(env.frames.size).toBe(1)
      env.motion.value = false
      expect(env.frames.size).toBe(0)
      expect(env.effects.ripple.value).toBeNull()
      expect(env.classes.size).toBe(0)
      env.motion.value = true
      env.handlers.get('pointermove')!(env.event())
      env.flush()
      env.handlers.get('pointerout')!({ relatedTarget: null })
      expect(env.effects.visible.value).toBe(false)
      env.handlers.get('pointermove')!(env.event())
      env.flush()
      env.handlers.get('blur')!()
      expect(env.classes.size).toBe(0)
    } finally {
      env.app.unmount()
    }
    expect(env.handlers.size).toBe(0)
  })
})
