import { ref, watchEffect } from 'vue'

const KEY = 'nasa-2025-theme'
const stored = typeof localStorage !== 'undefined' ? localStorage.getItem(KEY) : null
const prefersDark =
  typeof window !== 'undefined' && window.matchMedia?.('(prefers-color-scheme: dark)').matches

// 'white' and 'g100' are the Carbon theme names.
const theme = ref(stored ?? (prefersDark ? 'g100' : 'white'))

watchEffect(() => {
  document.documentElement.dataset.theme = theme.value
  localStorage.setItem(KEY, theme.value)
})

export function useTheme() {
  const toggle = () => (theme.value = theme.value === 'white' ? 'g100' : 'white')
  return { theme, toggle }
}
