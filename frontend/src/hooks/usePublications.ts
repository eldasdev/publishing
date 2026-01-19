import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query'
import { publicationsApi, Publication, PublicationSearchParams, PublicationListResponse } from '../services/api'

// Query keys
export const publicationKeys = {
  all: ['publications'] as const,
  lists: () => [...publicationKeys.all, 'list'] as const,
  list: (params: PublicationSearchParams) => [...publicationKeys.lists(), params] as const,
  details: () => [...publicationKeys.all, 'detail'] as const,
  detail: (id: number) => [...publicationKeys.details(), id] as const,
}

// Get all publications with search/filter
export const usePublications = (params: PublicationSearchParams = {}) => {
  return useQuery({
    queryKey: publicationKeys.list(params),
    queryFn: () => publicationsApi.getAll(params),
    staleTime: 5 * 60 * 1000, // 5 minutes
  })
}

// Get single publication by ID
export const usePublication = (id: number) => {
  return useQuery({
    queryKey: publicationKeys.detail(id),
    queryFn: () => publicationsApi.getById(id),
    enabled: !!id,
    staleTime: 10 * 60 * 1000, // 10 minutes
  })
}

// Create publication (admin/editor only)
export const useCreatePublication = () => {
  const queryClient = useQueryClient()

  return useMutation({
    mutationFn: publicationsApi.create,
    onSuccess: () => {
      // Invalidate and refetch publications
      queryClient.invalidateQueries({ queryKey: publicationKeys.lists() })
    },
  })
}

// Update publication (admin/editor only)
export const useUpdatePublication = () => {
  const queryClient = useQueryClient()

  return useMutation({
    mutationFn: ({ id, data }: { id: number; data: Partial<Publication> }) =>
      publicationsApi.update(id, data),
    onSuccess: (updatedPublication) => {
      // Update the specific publication in cache
      queryClient.setQueryData(
        publicationKeys.detail(updatedPublication.id),
        updatedPublication
      )
      // Invalidate lists to refetch
      queryClient.invalidateQueries({ queryKey: publicationKeys.lists() })
    },
  })
}

// Delete publication (admin only)
export const useDeletePublication = () => {
  const queryClient = useQueryClient()

  return useMutation({
    mutationFn: publicationsApi.delete,
    onSuccess: () => {
      // Invalidate all publication queries
      queryClient.invalidateQueries({ queryKey: publicationKeys.all })
    },
  })
}