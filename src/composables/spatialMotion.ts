import { computed, onBeforeUnmount, onMounted, ref, watch, type Ref } from 'vue'

export function useSpatialMotion(root: Ref<HTMLElement | null>) {
  const paused = ref(false)
  const reduced = ref(true)
  const visible = ref(true)
  const active = computed(() => !paused.value && !reduced.value && visible.value)
  let preference: MediaQueryList | undefined
  let finePointer: MediaQueryList | undefined
  let frame: number | null = null
  let surface: HTMLElement | null = null
  let pending: { x: number; y: number; target: Element | null } | null = null

  function resetSurface() {
    surface?.style.removeProperty('--depth-x')
    surface?.style.removeProperty('--depth-y')
    surface = null
  }
  function reset() {
    if (frame !== null) window.cancelAnimationFrame(frame)
    frame = null
    pending = null
    resetSurface()
    for (const name of ['--parallax-x', '--parallax-y', '--ambient-x', '--ambient-y'])
      root.value?.style.removeProperty(name)
  }
  function flushPointer() {
    frame = null
    if (!active.value || !pending || !root.value) return
    const { x, y, target } = pending
    const px = Math.max(-1, Math.min(1, (x / window.innerWidth - 0.5) * 2))
    const py = Math.max(-1, Math.min(1, (y / window.innerHeight - 0.5) * 2))
    root.value.style.setProperty('--parallax-x', `${px * 7}deg`)
    root.value.style.setProperty('--parallax-y', `${py * -4}deg`)
    root.value.style.setProperty('--ambient-x', `${px * 12}px`)
    root.value.style.setProperty('--ambient-y', `${py * 9}px`)
    const next = target?.closest<HTMLElement>('[data-depth]') ?? null
    if (next !== surface) {
      resetSurface()
      surface = next
    }
    if (surface) {
      const rect = surface.getBoundingClientRect()
      const sx = Math.max(-1, Math.min(1, ((x - rect.left) / Math.max(1, rect.width) - 0.5) * 2))
      const sy = Math.max(-1, Math.min(1, ((y - rect.top) / Math.max(1, rect.height) - 0.5) * 2))
      surface.style.setProperty('--depth-x', `${sy * -2.5}deg`)
      surface.style.setProperty('--depth-y', `${sx * 3}deg`)
    }
  }
  function onPointerMove(event: PointerEvent) {
    if (!active.value || !finePointer?.matches || event.pointerType !== 'mouse') return
    pending = {
      x: event.clientX,
      y: event.clientY,
      target: event.target instanceof Element ? event.target : null,
    }
    if (frame === null) frame = window.requestAnimationFrame(flushPointer)
  }
  function syncPreference() {
    reduced.value = preference?.matches ?? true
  }
  function syncVisibility() {
    visible.value = !document.hidden
  }
  function toggleMotion() {
    if (!reduced.value) paused.value = !paused.value
  }
  watch(
    active,
    (enabled) => {
      if (!enabled) reset()
    },
    { flush: 'sync' },
  )

  onMounted(() => {
    if (typeof window.matchMedia !== 'function') return
    preference = window.matchMedia('(prefers-reduced-motion: reduce)')
    finePointer = window.matchMedia('(hover: hover) and (pointer: fine)')
    syncPreference()
    syncVisibility()
    preference.addEventListener?.('change', syncPreference)
    document.addEventListener('visibilitychange', syncVisibility)
  })
  onBeforeUnmount(() => {
    reset()
    preference?.removeEventListener?.('change', syncPreference)
    document.removeEventListener('visibilitychange', syncVisibility)
  })
  return { active, paused, reduced, toggleMotion, onPointerMove, onPointerLeave: reset }
}
