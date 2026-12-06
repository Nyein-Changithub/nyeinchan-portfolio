import { nextTick, onBeforeUnmount, onMounted, ref, watch } from 'vue'
import { useRoute } from 'vue-router'

export const caseStudySections = [
  { id: 'context', label: '01 · Context' },
  { id: 'contributions', label: '02 · My contribution' },
  { id: 'overview', label: '03 · Technical highlights' },
  { id: 'decisions', label: '04 · Scope & evidence' },
  { id: 'outcome', label: '05 · Status' },
  { id: 'stack', label: '06 · Tech stack' },
] as const
export type CaseSection = (typeof caseStudySections)[number]['id']

export function useCaseStudyNavigation() {
  const route = useRoute()
  const activeSection = ref<CaseSection>('context')
  let mounted = false
  let frame: number | null = null
  let pending: CaseSection | null = null
  let timeout: ReturnType<typeof setTimeout> | undefined
  let observer: ResizeObserver | undefined

  function clearPending() {
    pending = null
    clearTimeout(timeout)
  }

  function update() {
    frame = null
    const positions = caseStudySections.flatMap(({ id }) => {
      const element = document.getElementById(id)
      return element ? [{ id, top: element.getBoundingClientRect().top }] : []
    })
    if (!positions.length) return
    const headerBottom =
      document.querySelector('.site-header')?.getBoundingClientRect().bottom ?? 80
    const boundary = Math.max(100, headerBottom + 24)
    const atBottom =
      window.scrollY > 0 &&
      window.scrollY + window.innerHeight >= document.documentElement.scrollHeight - 2
    const current = atBottom
      ? positions.at(-1)!.id
      : positions.reduce<CaseSection>(
          (selected, section) => (section.top <= boundary ? section.id : selected),
          positions[0].id,
        )
    if (pending && current !== pending) return
    clearPending()
    activeSection.value = current
  }

  function schedule() {
    if (mounted && frame === null) frame = window.requestAnimationFrame(update)
  }

  function activateSection(id: CaseSection) {
    clearPending()
    activeSection.value = id
    if (!mounted) return
    pending = id
    timeout = setTimeout(() => {
      clearPending()
      schedule()
    }, 1500)
  }

  function interrupt() {
    clearPending()
    schedule()
  }

  function onKeydown(event: KeyboardEvent) {
    if (['ArrowDown', 'ArrowUp', 'PageDown', 'PageUp', 'Home', 'End', ' '].includes(event.key))
      interrupt()
  }

  function observeLayout() {
    observer?.disconnect()
    const article = document.querySelector('.case-article')
    if (article) observer?.observe(article)
  }

  function fromHash() {
    const section = caseStudySections.find(({ id }) => route.hash === `#${id}`)
    if (section) activateSection(section.id)
    else activeSection.value = 'context'
  }

  watch(
    () => route.fullPath,
    async () => {
      clearPending()
      fromHash()
      await nextTick()
      if (!mounted) return
      observeLayout()
      schedule()
    },
  )

  // Set a useful initial state for direct hash links, including server rendering.
  fromHash()
  onMounted(() => {
    mounted = true
    fromHash()
    if (typeof ResizeObserver !== 'undefined') observer = new ResizeObserver(schedule)
    observeLayout()
    window.addEventListener('scroll', schedule, { passive: true })
    window.addEventListener('resize', schedule)
    window.addEventListener('wheel', interrupt, { passive: true })
    window.addEventListener('touchstart', interrupt, { passive: true })
    window.addEventListener('keydown', onKeydown)
    schedule()
  })

  onBeforeUnmount(() => {
    mounted = false
    clearPending()
    if (frame !== null) window.cancelAnimationFrame(frame)
    observer?.disconnect()
    window.removeEventListener('scroll', schedule)
    window.removeEventListener('resize', schedule)
    window.removeEventListener('wheel', interrupt)
    window.removeEventListener('touchstart', interrupt)
    window.removeEventListener('keydown', onKeydown)
  })

  return { activeSection, activateSection }
}
