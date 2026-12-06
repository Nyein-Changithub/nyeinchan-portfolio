import { effectScope } from 'vue'
import { afterEach, describe, expect, it, vi } from 'vitest'
import { useTransientFeedback } from '../src/composables/transientFeedback'

afterEach(() => vi.useRealTimers())

function setup(onExpire = vi.fn()) {
  vi.useFakeTimers()
  const scope = effectScope()
  const feedback = scope.run(() => useTransientFeedback(onExpire))!
  return { ...feedback, scope, onExpire }
}

describe('temporary action feedback', () => {
  it('dismisses manually, resets copied state, and cancels automatic expiry', () => {
    const action = setup()
    action.showFeedback('Email copied')
    vi.advanceTimersByTime(1000)
    action.dismissFeedback()
    expect(action.feedback.value).toBe('')
    expect(action.onExpire).toHaveBeenCalledOnce()
    expect(vi.getTimerCount()).toBe(0)
    vi.advanceTimersByTime(6000)
    expect(action.onExpire).toHaveBeenCalledOnce()
    action.scope.stop()
  })

  it('announces an action then clears its message and copied state after six seconds', () => {
    const action = setup()
    action.showFeedback('Email copied')
    vi.advanceTimersByTime(5999)
    expect(action.feedback.value).toBe('Email copied')
    expect(action.onExpire).not.toHaveBeenCalled()
    vi.advanceTimersByTime(1)
    expect(action.feedback.value).toBe('')
    expect(action.onExpire).toHaveBeenCalledOnce()
    action.scope.stop()
  })

  it('restarts the timeout when the same action is clicked again', () => {
    const action = setup()
    action.showFeedback('CV download requested')
    vi.advanceTimersByTime(4000)
    action.showFeedback('CV download requested')
    vi.advanceTimersByTime(2000)
    expect(action.feedback.value).toBe('CV download requested')
    vi.advanceTimersByTime(4000)
    expect(action.feedback.value).toBe('')
    expect(action.onExpire).toHaveBeenCalledOnce()
    action.scope.stop()
  })

  it('cancels stale feedback when cleared or replaced', () => {
    const action = setup()
    action.showFeedback('First action')
    vi.advanceTimersByTime(3000)
    action.showFeedback('Second action')
    vi.advanceTimersByTime(3000)
    expect(action.feedback.value).toBe('Second action')
    action.clearFeedback()
    vi.advanceTimersByTime(6000)
    expect(action.feedback.value).toBe('')
    expect(action.onExpire).not.toHaveBeenCalled()
    action.scope.stop()
  })

  it('cleans up on navigation and ignores late clipboard results after disposal', () => {
    const action = setup()
    action.showFeedback('Email copied')
    action.scope.stop()
    action.showFeedback('Late clipboard result')
    vi.advanceTimersByTime(6000)
    expect(action.feedback.value).toBe('')
    expect(action.onExpire).not.toHaveBeenCalled()
    expect(vi.getTimerCount()).toBe(0)
  })
})
