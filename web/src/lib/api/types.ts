export interface Link {
  id: string
  originalUrl: string
  shortUrl: string
  visitsCount: number
  createdAt: string
}

export interface CreateLinkRequest {
  originalUrl: string
  shortUrl: string
}

export interface CreateLinkResponse {
  id: string
  shortUrl: string
}

export interface GetLinkResponse {
  id: string
  originalUrl: string
}

export interface ExportLinksResponse {
  reportUrl: string
}

export interface ApiErrorResponse {
  message: string
  issues?: Array<{
    message: string
  }>
}
