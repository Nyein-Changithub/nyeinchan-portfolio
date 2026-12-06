import { nextTick, onBeforeUnmount, onMounted, ref, watch } from 'vue'
import { useRoute } from 'vue-router'

// Follow the actual document order so scroll selection stays correct in both directions.
export const navigationItems = [
  { id: 'home', label: 'Home', to: '/#home' },
  { id: 'about', label: 'About', to: '/#about' },
  { id: 'expertise', label: 'Skills', to: '/#expertise' },
  { id: 'experience', label: 'Experience', to: '/#experience' },
  { id: 'work', label: 'Projects', to: '/#work' },
  { id: 'education', label: 'Education', to: '/#education' },
  { id: 'contact', label: 'Contact', to: '/#contact' },
] as const
export const headerNavigationItems = navigationItems.filter((item) => item.id !== 'education')
export const navigationSections = navigationItems.map((item) => item.id)
export type NavigationSection = (typeof navigationSections)[number]

export function sectionFromRoute(path: string, hash: string): NavigationSection | null {
  if (path === '/work' || path.startsWith('/work/')) return 'work'
  if (path !== '/') return null
  if (!hash) return 'home'
  const id = hash.slice(1)
  return navigationSections.includes(id as NavigationSection) ? (id as NavigationSection) : null
}

export function sectionFromPositions(
  sections: { id: NavigationSection; top: number }[],
  boundary: number,
): NavigationSection | null {
  return sections.reduce<NavigationSection | null>(
    (current, section) => (section.top <= boundary ? section.id : current),
    null,
  )
}

export function useActiveNavigation() {
  const route = useRoute()
  const activeSection = ref<NavigationSection | null>(sectionFromRoute(route.path, route.hash))
  let mounted = false
  let frame: number | null = null
  let pendingSection: NavigationSection | null = null
  let pendingTimeout: ReturnType<typeof setTimeout> | undefined

  function clearPending() {
    pendingSection = null
    clearTimeout(pendingTimeout)
  }

  function syncPosition() {
    frame = null
    if (route.path !== '/') {
      activeSection.value = sectionFromRoute(route.path, route.hash)
      return
    }
    const header = document.querySelector('.header-inner')?.getBoundingClientRect().height ?? 72
    const positions = navigationSections.flatMap((id) => {
      const element = document.getElementById(id)
      return element ? [{ id, top: element.getBoundingClientRect().top }] : []
    })
    const atBottom =
      window.scrollY > 0 &&
      window.scrollY + window.innerHeight >= document.documentElement.scrollHeight - 2
    const current = atBottom
      ? (positions.at(-1)?.id ?? null)
      : sectionFromPositions(positions, header + 40)
    // Keep click feedback stable while smooth scrolling past intermediate sections.
    if (pendingSection && current !== pendingSection) return
    clearPending()
    activeSection.value = current
  }

  function schedulePosition() {
    if (frame === null) frame = window.requestAnimationFrame(syncPosition)
  }

  function activateSection(id: NavigationSection) {
    activeSection.value = id
    clearPending()
    if (!mounted) return
    pendingSection = id
    pendingTimeout = setTimeout(() => {
      clearPending()
      schedulePosition()
    }, 1500)
  }

  function cancelPending() {
    clearPending()
    schedulePosition()
  }

  function onKeydown(event: KeyboardEvent) {
    if (['ArrowDown', 'ArrowUp', 'PageDown', 'PageUp', 'Home', 'End', ' '].includes(event.key))
      cancelPending()
  }

  watch(
    () => route.fullPath,
    async () => {
      const section = sectionFromRoute(route.path, route.hash)
      clearPending()
      activeSection.value = section
      if (!mounted) return
      if (route.path === '/' && section) activateSection(section)
      await nextTick()
      schedulePosition()
    },
  )

  onMounted(() => {
    mounted = true
    const section = sectionFromRoute(route.path, route.hash)
    if (route.path === '/' && section) activateSection(section)
    window.addEventListener('scroll', schedulePosition, { passive: true })
    window.addEventListener('resize', schedulePosition)
    window.addEventListener('wheel', cancelPending, { passive: true })
    window.addEventListener('touchstart', cancelPending, { passive: true })
    window.addEventListener('keydown', onKeydown)
    schedulePosition()
  })

  onBeforeUnmount(() => {
    mounted = false
    clearPending()
    if (frame !== null) window.cancelAnimationFrame(frame)
    window.removeEventListener('scroll', schedulePosition)
    window.removeEventListener('resize', schedulePosition)
    window.removeEventListener('wheel', cancelPending)
    window.removeEventListener('touchstart', cancelPending)
    window.removeEventListener('keydown', onKeydown)
  })

  return { activeSection, activateSection }
}
