import { computed, inject, onBeforeUnmount, onMounted, watch, type Ref } from 'vue'
import { motionKey } from './motionContext'

// Content stays readable without JavaScript. Re-entry adds a brief arrival,
// while global pause / visibility and OS preference always take precedence.
export function useRevealMotion(root: Ref<HTMLElement | null>) {
  const motion = inject(
    motionKey,
    computed(() => true),
  )
  let observer: IntersectionObserver | undefined
  let preference: MediaQueryList | undefined
  let mounted = false
  function stop() {
    observer?.disconnect()
    root.value
      ?.querySelectorAll('.motion-arrived')
      .forEach((element) => element.classList.remove('motion-arrived'))
  }
  function sync() {
    if (!mounted) return
    stop()
    if (
      !motion.value ||
      preference?.matches ||
      typeof IntersectionObserver === 'undefined' ||
      !root.value
    )
      return
    observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) entry.target.classList.add('motion-arrived')
          else entry.target.classList.remove('motion-arrived')
        }
      },
      { threshold: 0.06 },
    )
    const sections = root.value.querySelectorAll('section[id]')
    const targets = sections.length ? sections : root.value.querySelectorAll('[data-reveal]')
    targets.forEach((element) => observer?.observe(element))
  }
  watch(motion, sync, { flush: 'sync' })
  onMounted(() => {
    if (typeof window.matchMedia !== 'function') return
    mounted = true
    preference = window.matchMedia('(prefers-reduced-motion: reduce)')
    preference.addEventListener?.('change', sync)
    sync()
  })
  onBeforeUnmount(() => {
    mounted = false
    stop()
    preference?.removeEventListener?.('change', sync)
  })
}
