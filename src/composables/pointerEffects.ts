import { computed, inject, onBeforeUnmount, onMounted, ref, watch, type Ref } from 'vue'
import { motionKey } from './motionContext'

/** Pointer decoration never receives events or replaces keyboard focus. */
export function usePointerEffects(root: Ref<HTMLElement | null>) {
  const motion = inject(
    motionKey,
    computed(() => false),
  )
  const visible = ref(false)
  const engaged = ref(false)
  const pressed = ref(false)
  const ripple = ref<{ id: number; x: number; y: number } | null>(null)
  let fine: MediaQueryList | undefined
  let mounted = false
  let frame: number | null = null
  let pending: { x: number; y: number } | null = null
  let rippleId = 0
  let timer: ReturnType<typeof setTimeout> | undefined
  const interactive = 'a,button,summary,[role="button"],input,textarea,select'
  const editable = 'input,textarea,select,[contenteditable="true"],[contenteditable=""]'
  function reset() {
    visible.value = engaged.value = pressed.value = false
    ripple.value = null
    pending = null
    if (frame !== null) window.cancelAnimationFrame(frame)
    frame = null
    clearTimeout(timer)
    document.documentElement.classList.remove('portfolio-cursor-on')
  }
  function eligible(event: PointerEvent) {
    return motion.value && fine?.matches && event.pointerType === 'mouse' && root.value
  }
  function targetElement(event: PointerEvent) {
    return event.target instanceof Element ? event.target : null
  }
  function flush() {
    frame = null
    if (!pending || !motion.value || !root.value) return
    root.value.style.setProperty('--cursor-x', `${pending.x}px`)
    root.value.style.setProperty('--cursor-y', `${pending.y}px`)
    visible.value = true
    document.documentElement.classList.add('portfolio-cursor-on')
    pending = null
  }
  function move(event: PointerEvent) {
    if (!eligible(event) || targetElement(event)?.closest(editable)) {
      reset()
      return
    }
    engaged.value = !!targetElement(event)?.closest(interactive)
    pending = { x: event.clientX, y: event.clientY }
    if (frame === null) frame = window.requestAnimationFrame(flush)
  }
  function down(event: PointerEvent) {
    if (!eligible(event) || targetElement(event)?.closest(editable)) {
      reset()
      return
    }
    if (event.button !== 0) return
    move(event)
    pressed.value = true
    ripple.value = { id: ++rippleId, x: event.clientX, y: event.clientY }
    clearTimeout(timer)
    timer = setTimeout(() => {
      ripple.value = null
    }, 450)
  }
  function up() {
    pressed.value = false
  }
  function out(event: PointerEvent) {
    if (event.relatedTarget === null) reset()
  }
  function preference() {
    if (!fine?.matches) reset()
  }
  watch(
    motion,
    (value) => {
      if (mounted && !value) reset()
    },
    { flush: 'sync' },
  )
  onMounted(() => {
    if (typeof window.matchMedia !== 'function') return
    mounted = true
    fine = window.matchMedia('(hover: hover) and (pointer: fine)')
    fine.addEventListener?.('change', preference)
    document.addEventListener('pointermove', move, { passive: true })
    document.addEventListener('pointerdown', down, { passive: true })
    document.addEventListener('pointerup', up, { passive: true })
    document.addEventListener('pointerout', out, { passive: true })
    document.addEventListener('keydown', reset)
    window.addEventListener('blur', reset)
  })
  onBeforeUnmount(() => {
    if (!mounted) return
    reset()
    fine?.removeEventListener?.('change', preference)
    document.removeEventListener('pointermove', move)
    document.removeEventListener('pointerdown', down)
    document.removeEventListener('pointerup', up)
    document.removeEventListener('pointerout', out)
    document.removeEventListener('keydown', reset)
    window.removeEventListener('blur', reset)
  })
  return { visible, engaged, pressed, ripple }
}
