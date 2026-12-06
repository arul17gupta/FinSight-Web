import { lazy, type ComponentType } from 'react'

const RELOAD_FLAG = 'finsight:chunk-reload'

/**
 * React.lazy that survives a new deploy: if an old page asks for a chunk that no longer
 * exists, reload once to fetch the new build instead of showing an error.
 */
export const lazyWithRetry = <T extends ComponentType>(load: () => Promise<{ default: T }>) =>
  lazy(async () => {
    try {
      const module = await load()
      sessionStorage.removeItem(RELOAD_FLAG)
      return module
    } catch (error) {
      if (!sessionStorage.getItem(RELOAD_FLAG)) {
        sessionStorage.setItem(RELOAD_FLAG, '1')
        window.location.reload()
        return new Promise<never>(() => {}) // the reload replaces the page
      }
      throw error
    }
  })
