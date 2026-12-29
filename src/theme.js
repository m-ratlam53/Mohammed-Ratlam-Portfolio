import { useSyncExternalStore } from 'react'

const root = document.documentElement

function subscribe(cb) {
  const o = new MutationObserver(cb)
  o.observe(root, { attributes: true, attributeFilter: ['data-theme'] })
  return () => o.disconnect()
}

export const useTheme = () => useSyncExternalStore(subscribe, () => root.dataset.theme)

export function toggleTheme() {
  const next = root.dataset.theme === 'dark' ? 'light' : 'dark'
  root.dataset.theme = next
  try {
    localStorage.setItem('theme', next)
  } catch {
    // Storage can be blocked. The theme still changes for this visit.
  }
}
