import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query'
import { collectionsApi, Collection } from '../services/api'

// Query keys
export const collectionKeys = {
  all: ['collections'] as const,
  lists: () => [...collectionKeys.all, 'list'] as const,
  list: (params: { skip?: number; limit?: number; featured?: boolean }) => [...collectionKeys.lists(), params] as const,
  details: () => [...collectionKeys.all, 'detail'] as const,
  detail: (id: number) => [...collectionKeys.details(), id] as const,
}

// Get all collections
export const useCollections = (skip = 0, limit = 100, featured?: boolean) => {
  return useQuery({
    queryKey: collectionKeys.list({ skip, limit, featured }),
    queryFn: () => collectionsApi.getAll(skip, limit, featured),
    staleTime: 10 * 60 * 1000, // 10 minutes
  })
}

// Get single collection by ID
export const useCollection = (id: number) => {
  return useQuery({
    queryKey: collectionKeys.detail(id),
    queryFn: () => collectionsApi.getById(id),
    enabled: !!id,
    staleTime: 10 * 60 * 1000, // 10 minutes
  })
}

// Create collection (admin/editor only)
export const useCreateCollection = () => {
  const queryClient = useQueryClient()

  return useMutation({
    mutationFn: collectionsApi.create,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: collectionKeys.lists() })
    },
  })
}

// Update collection (admin/editor only)
export const useUpdateCollection = () => {
  const queryClient = useQueryClient()

  return useMutation({
    mutationFn: ({ id, data }: { id: number; data: Partial<Collection> }) =>
      collectionsApi.update(id, data),
    onSuccess: (updatedCollection) => {
      queryClient.setQueryData(
        collectionKeys.detail(updatedCollection.id),
        updatedCollection
      )
      queryClient.invalidateQueries({ queryKey: collectionKeys.lists() })
    },
  })
}

// Delete collection (admin/editor only)
export const useDeleteCollection = () => {
  const queryClient = useQueryClient()

  return useMutation({
    mutationFn: collectionsApi.delete,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: collectionKeys.all })
    },
  })
}