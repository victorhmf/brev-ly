import { apiConfig } from './config'
import type { ApiErrorResponse } from './types'

export class ApiError extends Error {
  status: number
  data: ApiErrorResponse

  constructor(status: number, data: ApiErrorResponse, message?: string) {
    super(message || data.message)
    this.name = 'ApiError'
    this.status = status
    this.data = data
  }
}

export async function request<T>(
  endpoint: string,
  options?: RequestInit
): Promise<T> {
  const url = `${apiConfig.baseURL}${endpoint}`

  // Only include Content-Type for requests with a body
  const hasBody = options?.body !== undefined
  const headers: HeadersInit = {
    ...(hasBody ? apiConfig.headers : {}),
    ...options?.headers,
  }

  const config: RequestInit = {
    ...options,
    headers,
  }

  const response = await fetch(url, config)

  if (!response.ok) {
    const errorData: ApiErrorResponse = await response.json().catch(() => ({
      message: response.statusText,
    }))
    throw new ApiError(response.status, errorData)
  }

  if (response.status === 204) {
    return undefined as T
  }

  return response.json()
}
