import {
  computed,
  createRenderer,
  createSSRApp,
  defineComponent,
  h,
  nextTick,
  provide,
  ref,
} from 'vue'
import { renderToString } from 'vue/server-renderer'
import { afterEach, describe, expect, it, vi } from 'vitest'
import DeveloperMascot from '../src/components/DeveloperMascot.vue'
import { useMascotScene } from '../src/composables/mascotScene'
import { motionKey } from '../src/composables/motionContext'

const graphics = vi.hoisted(() => ({
  setMotion: vi.fn(),
  dispose: vi.fn(),
  create: vi.fn(),
}))
vi.mock('../src/graphics/mascotScene', () => ({
  createMascotScene: graphics.create,
}))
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
const SceneHarness = defineComponent({
  setup() {
    const host = ref<HTMLElement | null>(null)
    useMascotScene(host)
    return () => h('div', { ref: host })
  },
})
afterEach(() => {
  vi.unstubAllGlobals()
  vi.clearAllMocks()
})

describe('progressive 3D mascot', () => {
  it('renders an original static illustration without requiring browser APIs or a user photograph', async () => {
    const html = await renderToString(createSSRApp(DeveloperMascot))
    expect(html).toContain('aria-labelledby="mascot-caption"')
    expect(html).toContain('Original developer mascot · 3D illustration')
    expect(html).toContain('class="mascot-poster"')
    expect(html).not.toContain('<canvas')
    expect(html).not.toContain('https://')
    expect(html).not.toContain('Portrait of')
  })
  it('keeps the static illustration when WebGL is unavailable', async () => {
    vi.stubGlobal('window', {})
    const app = renderer.createApp(SceneHarness)
    app.mount({})
    await nextTick()
    expect(graphics.create).not.toHaveBeenCalled()
    app.unmount()
  })
  it('honors global motion and offscreen state, then disposes its scene and observer', async () => {
    const enabled = ref(false)
    const disconnect = vi.fn()
    let visibility: IntersectionObserverCallback | undefined
    const Observer = class {
      constructor(callback: IntersectionObserverCallback) {
        visibility = callback
      }
      observe = vi.fn()
      disconnect = disconnect
    }
    vi.stubGlobal('IntersectionObserver', Observer)
    vi.stubGlobal('window', { WebGLRenderingContext: class {}, IntersectionObserver: Observer })
    graphics.create.mockReturnValue({ setMotion: graphics.setMotion, dispose: graphics.dispose })
    const root = defineComponent({
      setup() {
        provide(
          motionKey,
          computed(() => enabled.value),
        )
        return () => h(SceneHarness)
      },
    })
    const app = renderer.createApp(root)
    app.mount({})
    try {
      await vi.waitFor(() => expect(graphics.create).toHaveBeenCalledOnce())
      expect(graphics.setMotion).toHaveBeenLastCalledWith(false)
      enabled.value = true
      await nextTick()
      expect(graphics.setMotion).toHaveBeenLastCalledWith(true)
      visibility?.(
        [{ isIntersecting: false } as IntersectionObserverEntry],
        {} as IntersectionObserver,
      )
      expect(graphics.setMotion).toHaveBeenLastCalledWith(false)
      visibility?.(
        [{ isIntersecting: true } as IntersectionObserverEntry],
        {} as IntersectionObserver,
      )
      expect(graphics.setMotion).toHaveBeenLastCalledWith(true)
      enabled.value = false
      await nextTick()
      expect(graphics.setMotion).toHaveBeenLastCalledWith(false)
    } finally {
      app.unmount()
    }
    expect(disconnect).toHaveBeenCalledOnce()
    expect(graphics.dispose).toHaveBeenCalledOnce()
  })
  it('does not create a graphics context after navigating away during lazy loading', async () => {
    vi.stubGlobal('window', { WebGLRenderingContext: class {} })
    const app = renderer.createApp(SceneHarness)
    app.mount({})
    app.unmount()
    await new Promise((resolve) => setTimeout(resolve, 10))
    expect(graphics.create).not.toHaveBeenCalled()
  })
})
