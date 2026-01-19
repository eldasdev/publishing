import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query'
import { authorsApi, Author } from '../services/api'

// Query keys
export const authorKeys = {
  all: ['authors'] as const,
  lists: () => [...authorKeys.all, 'list'] as const,
  list: (params: { skip?: number; limit?: number }) => [...authorKeys.lists(), params] as const,
  details: () => [...authorKeys.all, 'detail'] as const,
  detail: (id: number) => [...authorKeys.details(), id] as const,
}

// Get all authors
export const useAuthors = (skip = 0, limit = 100) => {
  return useQuery({
    queryKey: authorKeys.list({ skip, limit }),
    queryFn: () => authorsApi.getAll(skip, limit),
    staleTime: 10 * 60 * 1000, // 10 minutes
  })
}

// Get single author by ID
export const useAuthor = (id: number) => {
  return useQuery({
    queryKey: authorKeys.detail(id),
    queryFn: () => authorsApi.getById(id),
    enabled: !!id,
    staleTime: 10 * 60 * 1000, // 10 minutes
  })
}

// Create author (admin/editor only)
export const useCreateAuthor = () => {
  const queryClient = useQueryClient()

  return useMutation({
    mutationFn: authorsApi.create,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: authorKeys.lists() })
    },
  })
}

// Update author (admin/editor only)
export const useUpdateAuthor = () => {
  const queryClient = useQueryClient()

  return useMutation({
    mutationFn: ({ id, data }: { id: number; data: Partial<Author> }) =>
      authorsApi.update(id, data),
    onSuccess: (updatedAuthor) => {
      queryClient.setQueryData(
        authorKeys.detail(updatedAuthor.id),
        updatedAuthor
      )
      queryClient.invalidateQueries({ queryKey: authorKeys.lists() })
    },
  })
}

// Delete author (admin/editor only)
export const useDeleteAuthor = () => {
  const queryClient = useQueryClient()

  return useMutation({
    mutationFn: authorsApi.delete,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: authorKeys.all })
    },
  })
}