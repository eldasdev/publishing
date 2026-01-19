import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query'
import { adminApi, Publication, AdminUser } from '../services/api'

// Query keys
export const adminKeys = {
  all: ['admin'] as const,
  unpublishedPublications: () => [...adminKeys.all, 'unpublishedPublications'] as const,
  users: () => [...adminKeys.all, 'users'] as const,
}

// Get unpublished publications (admin only)
export const useUnpublishedPublications = (skip = 0, limit = 50) => {
  return useQuery({
    queryKey: [...adminKeys.unpublishedPublications(), skip, limit],
    queryFn: () => adminApi.getUnpublishedPublications(skip, limit),
    staleTime: 5 * 60 * 1000, // 5 minutes
  })
}

// Publish a publication (admin only)
export const usePublishPublication = () => {
  const queryClient = useQueryClient()

  return useMutation({
    mutationFn: adminApi.publishPublication,
    onSuccess: () => {
      // Invalidate unpublished publications and all publications
      queryClient.invalidateQueries({ queryKey: adminKeys.unpublishedPublications() })
      queryClient.invalidateQueries({ queryKey: ['publications'] })
    },
  })
}

// Get all users (admin only)
export const useAdminUsers = (skip = 0, limit = 100) => {
  return useQuery({
    queryKey: [...adminKeys.users(), skip, limit],
    queryFn: () => adminApi.getUsers(skip, limit),
    staleTime: 10 * 60 * 1000, // 10 minutes
  })
}