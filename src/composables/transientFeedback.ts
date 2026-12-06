import { onScopeDispose, ref } from 'vue'

export function useTransientFeedback(onExpire?: () => void, duration = 6000) {
  const feedback = ref('')
  let timer: ReturnType<typeof setTimeout> | undefined
  let disposed = false

  function clearFeedback() {
    clearTimeout(timer)
    timer = undefined
    feedback.value = ''
  }

  function showFeedback(message: string) {
    if (disposed) return
    clearFeedback()
    feedback.value = message
    if (message) {
      timer = setTimeout(dismissFeedback, duration)
    }
  }

  function dismissFeedback() {
    clearFeedback()
    onExpire?.()
  }

  onScopeDispose(() => {
    disposed = true
    clearFeedback()
  })

  return { feedback, showFeedback, clearFeedback, dismissFeedback }
}
