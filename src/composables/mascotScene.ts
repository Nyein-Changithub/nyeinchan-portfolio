import { computed, inject, onBeforeUnmount, onMounted, ref, watch, type Ref } from 'vue'
import { motionKey } from './motionContext'

export function useMascotScene(host: Ref<HTMLElement | null>) {
  const ready = ref(false)
  const motion = inject(
    motionKey,
    computed(() => false),
  )
  let disposed = false
  let scene:
    Awaited<ReturnType<(typeof import('../graphics/mascotScene'))['createMascotScene']>> | undefined
  let observer: IntersectionObserver | undefined
  let inView = true
  const syncMotion = () => scene?.setMotion(motion.value && inView)
  watch(motion, syncMotion, { flush: 'sync' })
  onMounted(async () => {
    // Keep the original SVG visible if graphics are unavailable or fail to load.
    try {
      if (!host.value || !window.WebGLRenderingContext) return
      const { createMascotScene } = await import('../graphics/mascotScene')
      if (disposed || !host.value) return
      scene = createMascotScene(host.value, () => {
        ready.value = false
      })
      ready.value = true
      if ('IntersectionObserver' in window) {
        observer = new IntersectionObserver(([entry]) => {
          inView = entry?.isIntersecting ?? false
          syncMotion()
        })
        observer.observe(host.value)
      }
      syncMotion()
    } catch {
      scene?.dispose()
      scene = undefined
      observer?.disconnect()
      ready.value = false
    }
  })
  onBeforeUnmount(() => {
    disposed = true
    observer?.disconnect()
    scene?.dispose()
  })
  return ready
}
