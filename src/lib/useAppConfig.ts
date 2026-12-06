import { useEffect, useState } from 'react'
import api from './api'

export interface AppConfig {
  /** True on the public demo: the server rejects every add, edit and delete. */
  readOnly: boolean
}

let configRequest: Promise<AppConfig> | null = null

const loadConfig = (): Promise<AppConfig> => {
  configRequest ??= api
    .get<AppConfig>('/config')
    .then(res => res.data)
    .catch(() => {
      configRequest = null // try again on the next mount
      return { readOnly: false }
    })
  return configRequest
}

/** Server settings the UI depends on, fetched once and shared by every component. */
export const useAppConfig = (): AppConfig => {
  const [config, setConfig] = useState<AppConfig>({ readOnly: false })

  useEffect(() => {
    let active = true
    loadConfig().then(c => { if (active) setConfig(c) })
    return () => { active = false }
  }, [])

  return config
}
