import { useCallback, useState } from 'react'

export type ViewMode = 'interactive' | 'classic'

const STORAGE_KEY = 'portfolio-view'

function readInitial(): ViewMode {
  const fromUrl = new URLSearchParams(window.location.search).get('view')
  if (fromUrl === 'classic' || fromUrl === 'interactive') return fromUrl
  try {
    const stored = window.localStorage.getItem(STORAGE_KEY)
    if (stored === 'classic' || stored === 'interactive') return stored
  } catch {
    /* storage unavailable (private mode) */
  }
  return 'interactive'
}

/** View mode from ?view=classic, then localStorage, else "interactive". */
export function useViewMode() {
  const [view, setViewState] = useState<ViewMode>(readInitial)

  const setView = useCallback((next: ViewMode) => {
    setViewState(next)
    try {
      window.localStorage.setItem(STORAGE_KEY, next)
    } catch {
      /* ignore */
    }
    // Keep a shared ?view= link in step with the toggle.
    const url = new URL(window.location.href)
    if (url.searchParams.has('view')) {
      url.searchParams.set('view', next)
      window.history.replaceState(null, '', url)
    }
  }, [])

  return [view, setView] as const
}
