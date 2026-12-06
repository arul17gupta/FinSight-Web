import { isAxiosError, type AxiosRequestConfig } from 'axios'
import { apiClient } from './api-client'

/** Error thrown by every API wrapper: the server's message plus the HTTP status. */
export class ApiError extends Error {
  status: number | undefined

  constructor(message: string, status?: number) {
    super(message)
    this.name = 'ApiError'
    this.status = status
  }
}

const toApiError = (error: unknown): ApiError => {
  if (isAxiosError<{ error?: string; message?: string }>(error)) {
    const body = error.response?.data
    const fallback =
      error.code === 'ECONNABORTED' ? 'The server took too long to answer.' : error.message
    return new ApiError(body?.error ?? body?.message ?? fallback, error.response?.status)
  }
  return new ApiError(error instanceof Error ? error.message : 'Something went wrong.')
}

const unwrap = async <T>(request: Promise<{ data: T }>): Promise<T> => {
  try {
    const { data } = await request
    return data
  } catch (error) {
    if (import.meta.env.DEV) console.error('API error', error)
    throw toApiError(error)
  }
}

export const getApi = <T>(url: string, config?: AxiosRequestConfig) =>
  unwrap<T>(apiClient.get<T>(url, config))

export const createApi = <T, B = unknown>(url: string, body: B, config?: AxiosRequestConfig) =>
  unwrap<T>(apiClient.post<T>(url, body, config))

export const updateApi = <T, B = unknown>(url: string, body: B, config?: AxiosRequestConfig) =>
  unwrap<T>(apiClient.put<T>(url, body, config))

export const deleteApi = <T = void>(url: string, config?: AxiosRequestConfig) =>
  unwrap<T>(apiClient.delete<T>(url, config))
