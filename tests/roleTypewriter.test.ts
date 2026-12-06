import {
  computed,
  createRenderer,
  createSSRApp,
  defineComponent,
  h,
  provide,
  ref,
  shallowRef,
  watch,
} from 'vue'
import { renderToString } from 'vue/server-renderer'
import { afterEach, describe, expect, it, vi } from 'vitest'
import RoleTypewriter from '../src/components/RoleTypewriter.vue'
import { developerRoles, useRoleTypewriter } from '../src/composables/roleTypewriter'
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
function setup(motionEnabled = true) {
  vi.useFakeTimers()
  const motion = ref(motionEnabled)
  const disconnect = vi.fn()
  let visibility: IntersectionObserverCallback | undefined
  vi.stubGlobal(
    'IntersectionObserver',
    class {
      constructor(callback: IntersectionObserverCallback) {
        visibility = callback
      }
      observe = vi.fn()
      disconnect = disconnect
    },
  )
  const completed = new Set<string>()
  let typewriter: ReturnType<typeof useRoleTypewriter> | undefined
  const child = defineComponent({
    setup() {
      typewriter = useRoleTypewriter(shallowRef({} as HTMLElement))
      watch(
        typewriter.text,
        (value) => {
          if (developerRoles.some((role) => role.title === value)) completed.add(value)
        },
        { flush: 'sync', immediate: true },
      )
      return () => h('div')
    },
  })
  const app = renderer.createApp(
    defineComponent({
      setup() {
        provide(
          motionKey,
          computed(() => motion.value),
        )
        return () => h(child)
      },
    }),
  )
  app.mount({})
  return {
    app,
    motion,
    completed,
    disconnect,
    typewriter: typewriter!,
    visibility: (visible: boolean) =>
      visibility?.(
        [{ isIntersecting: visible } as IntersectionObserverEntry],
        {} as IntersectionObserver,
      ),
  }
}
describe('role typewriter lifecycle', () => {
  it('renders useful static text and stable screen reader copy without browser APIs', async () => {
    const html = await renderToString(createSSRApp(RoleTypewriter))
    expect(html).toContain('Full Stack Developer')
    expect(html).toContain('Roles &amp; interests')
    expect(html).toContain('Generative AI Developer is an area of interest.')
    expect(html).toContain('aria-hidden="true"')
    expect(html).not.toContain('aria-live=')
  })
  it('types, erases, visits all five roles, and clears its timer and observer on unmount', () => {
    const env = setup()
    try {
      const first = env.typewriter.text.value
      vi.advanceTimersByTime(2042)
      expect(env.typewriter.text.value.length).toBeLessThan(first.length)
      vi.advanceTimersByTime(40_000)
      expect([...env.completed].sort()).toEqual(developerRoles.map((role) => role.title).sort())
      expect(vi.getTimerCount()).toBe(1)
    } finally {
      env.app.unmount()
    }
    expect(vi.getTimerCount()).toBe(0)
    expect(env.disconnect).toHaveBeenCalledOnce()
  })
  it('uses static full text for reduced/paused motion and safely resumes', () => {
    const env = setup(false)
    try {
      expect(env.typewriter.running.value).toBe(false)
      expect(vi.getTimerCount()).toBe(0)
      env.motion.value = true
      vi.advanceTimersByTime(2200)
      env.motion.value = false
      expect(env.typewriter.text.value).toBe(env.typewriter.role.value.title)
      expect(vi.getTimerCount()).toBe(0)
      env.motion.value = true
      expect(vi.getTimerCount()).toBe(1)
    } finally {
      env.app.unmount()
    }
  })
  it('stops offscreen and resumes on re-entry without accumulating timers', () => {
    const env = setup()
    try {
      vi.advanceTimersByTime(2200)
      env.visibility(false)
      expect(vi.getTimerCount()).toBe(0)
      expect(env.typewriter.text.value).toBe(env.typewriter.role.value.title)
      env.visibility(true)
      expect(vi.getTimerCount()).toBe(1)
      env.visibility(true)
      expect(vi.getTimerCount()).toBe(1)
    } finally {
      env.app.unmount()
    }
  })
})
