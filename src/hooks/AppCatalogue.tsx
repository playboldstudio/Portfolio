import { createContext, useContext, useEffect, useMemo, useState, type ReactNode } from 'react'
import { fallbackApps, type AppCatalogue, type AppInfo } from '../data/apps'

interface CatalogueState {
  apps: AppInfo[]
  loading: boolean
  error: boolean
}

const CatalogueContext = createContext<CatalogueState>({
  apps: fallbackApps,
  loading: true,
  error: false,
})

export function AppCatalogueProvider({ children }: { children: ReactNode }) {
  const [apps, setApps] = useState<AppInfo[]>(fallbackApps)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(false)

  useEffect(() => {
    const controller = new AbortController()

    fetch('/apps.json', { signal: controller.signal, cache: 'no-cache' })
      .then((response) => {
        if (!response.ok) throw new Error('Catalogue request failed')
        return response.json() as Promise<AppCatalogue>
      })
      .then((catalogue) => {
        if (!catalogue || !Array.isArray(catalogue.apps)) {
          throw new Error('Invalid catalogue format')
        }

        const visibleApps = catalogue.apps
          .filter((app) => app.show !== false && app.id && app.name && app.icon)
          .sort((a, b) => a.order - b.order)

        setApps(visibleApps)
        setError(false)
      })
      .catch((cause: unknown) => {
        if (cause instanceof Error && cause.name === 'AbortError') return
        setError(true)
      })
      .finally(() => {
        if (!controller.signal.aborted) setLoading(false)
      })

    return () => controller.abort()
  }, [])

  const value = useMemo(() => ({ apps, loading, error }), [apps, loading, error])

  return <CatalogueContext.Provider value={value}>{children}</CatalogueContext.Provider>
}

export function useAppCatalogue() {
  return useContext(CatalogueContext)
}
