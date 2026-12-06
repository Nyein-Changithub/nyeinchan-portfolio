import { computed, inject, onBeforeUnmount, onMounted, ref, watch, type Ref } from 'vue'
import { motionKey } from './motionContext'

export const developerRoles = [
  { title: 'Full Stack Developer', interest: false },
  { title: 'Backend Developer', interest: false },
  { title: 'Frontend Developer', interest: false },
  { title: 'Mobile Developer', interest: false },
  { title: 'Generative AI Developer', interest: true },
] as const

export function useRoleTypewriter(root: Ref<HTMLElement | null>) {
  const motion = inject(
    motionKey,
    computed(() => false),
  )
  const index = ref(0)
  const role = computed(() => developerRoles[index.value])
  const text = ref<string>(developerRoles[0].title)
  const mounted = ref(false)
  const inView = ref(true)
  const running = computed(() => mounted.value && motion.value && inView.value)
  let observer: IntersectionObserver | undefined
  let timer: ReturnType<typeof setTimeout> | undefined
  let deleting = true
  function clear() {
    clearTimeout(timer)
    timer = undefined
  }
  function schedule(delay: number) {
    clear()
    if (running.value) timer = setTimeout(tick, delay)
  }
  function tick() {
    timer = undefined
    if (!running.value) return
    if (deleting) {
      text.value = text.value.slice(0, -1)
      if (!text.value) {
        index.value = (index.value + 1) % developerRoles.length
        deleting = false
        schedule(260)
      } else schedule(42)
    } else {
      text.value = role.value.title.slice(0, text.value.length + 1)
      if (text.value === role.value.title) {
        deleting = true
        schedule(2000)
      } else schedule(85)
    }
  }
  watch(
    running,
    (enabled) => {
      clear()
      text.value = role.value.title
      deleting = true
      if (enabled) schedule(2000)
    },
    { flush: 'sync' },
  )
  onMounted(() => {
    if (root.value && typeof IntersectionObserver !== 'undefined') {
      observer = new IntersectionObserver(
        ([entry]) => {
          inView.value = entry?.isIntersecting ?? false
        },
        { threshold: 0.05 },
      )
      observer.observe(root.value)
    }
    mounted.value = true
  })
  onBeforeUnmount(() => {
    mounted.value = false
    clear()
    observer?.disconnect()
  })
  return { text, role, running }
}
