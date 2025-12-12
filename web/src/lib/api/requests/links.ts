import { request } from '../client'
import type {
  CreateLinkRequest,
  CreateLinkResponse,
  ExportLinksResponse,
  GetLinkResponse,
  Link,
} from '../types'

export const linksRequests = {
  create: (data: CreateLinkRequest): Promise<CreateLinkResponse> =>
    request<CreateLinkResponse>('/links', {
      method: 'POST',
      body: JSON.stringify(data),
    }),

  list: (): Promise<Link[]> => request<Link[]>('/links'),

  getByShortUrl: (shortUrl: string): Promise<GetLinkResponse> =>
    request<GetLinkResponse>(`/links/${shortUrl}`),

  delete: (id: string): Promise<void> =>
    request<void>(`/links/${id}`, {
      method: 'DELETE',
    }),

  incrementVisits: (id: string): Promise<Link> =>
    request<Link>(`/links/${id}/visits`, {
      method: 'PATCH',
    }),

  export: (): Promise<ExportLinksResponse> =>
    request<ExportLinksResponse>('/links/export', {
      method: 'POST',
    }),
}
