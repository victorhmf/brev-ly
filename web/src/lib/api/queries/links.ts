import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query'
import { linksRequests } from '../requests/links'
import type { CreateLinkRequest, CreateLinkResponse, Link } from '../types'

export const linkQueryKeys = {
  all: ['links'] as const,
  lists: () => [...linkQueryKeys.all, 'list'] as const,
  list: () => [...linkQueryKeys.lists()] as const,
  details: () => [...linkQueryKeys.all, 'detail'] as const,
  detail: (shortUrl: string) => [...linkQueryKeys.details(), shortUrl] as const,
} as const

export function useLinks() {
  return useQuery({
    queryKey: linkQueryKeys.list(),
    queryFn: () => linksRequests.list(),
  })
}

export function useLink(shortUrl: string) {
  return useQuery({
    queryKey: linkQueryKeys.detail(shortUrl),
    queryFn: () => linksRequests.getByShortUrl(shortUrl),
    enabled: !!shortUrl,
  })
}

export function useCreateLink() {
  const queryClient = useQueryClient()

  return useMutation<CreateLinkResponse, Error, CreateLinkRequest>({
    mutationFn: data => linksRequests.create(data),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: linkQueryKeys.list() })
    },
  })
}

export function useDeleteLink() {
  const queryClient = useQueryClient()

  return useMutation<void, Error, string>({
    mutationFn: id => linksRequests.delete(id),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: linkQueryKeys.list() })
    },
  })
}

export function useIncrementVisits() {
  const queryClient = useQueryClient()

  return useMutation<Link, Error, string>({
    mutationFn: id => linksRequests.incrementVisits(id),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: linkQueryKeys.list() })
    },
  })
}

export function useExportLinks() {
  return useMutation({
    mutationFn: () => linksRequests.export(),
  })
}
