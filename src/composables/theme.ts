import { inject, onBeforeUnmount, onMounted, provide, ref, type InjectionKey, type Ref } from 'vue'

export type PortfolioTheme = 'dark' | 'light'
export const themeStorageKey = 'nca-portfolio-theme'
export const isPortfolioTheme = (value: unknown): value is PortfolioTheme =>
  value === 'dark' || value === 'light'
interface ThemeContext {
  theme: Ref<PortfolioTheme>
  toggleTheme: () => void
}
const themeKey: InjectionKey<ThemeContext> = Symbol('portfolio-theme')

export function providePortfolioTheme() {
  const theme = ref<PortfolioTheme>('dark')
  function applyTheme(value: PortfolioTheme) {
    theme.value = value
    document.documentElement.dataset.theme = value
    document
      .querySelector('meta[name="theme-color"]')
      ?.setAttribute('content', value === 'dark' ? '#252830' : '#e8ebf0')
  }
  function toggleTheme() {
    const value = theme.value === 'dark' ? 'light' : 'dark'
    applyTheme(value)
    try {
      window.localStorage.setItem(themeStorageKey, value)
    } catch {
      /* Storage may be disabled; the toggle still works. */
    }
  }
  function syncStorage(event: StorageEvent) {
    if (event.key === themeStorageKey || event.key === null)
      applyTheme(isPortfolioTheme(event.newValue) ? event.newValue : 'dark')
  }
  onMounted(() => {
    let initial = document.documentElement.dataset.theme
    try {
      initial = window.localStorage.getItem(themeStorageKey) ?? initial
    } catch {
      /* Keep the early HTML preference. */
    }
    applyTheme(isPortfolioTheme(initial) ? initial : 'dark')
    window.addEventListener('storage', syncStorage)
  })
  onBeforeUnmount(() => window.removeEventListener('storage', syncStorage))
  const context = { theme, toggleTheme }
  provide(themeKey, context)
  return context
}
export function usePortfolioTheme() {
  return inject(themeKey, { theme: ref<PortfolioTheme>('dark'), toggleTheme: () => {} })
}
