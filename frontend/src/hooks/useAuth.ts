import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query'
import { useNavigate } from 'react-router-dom'
import { authApi, User, LoginRequest, RegisterRequest } from '../services/api'

// Login mutation
export const useLogin = () => {
  const queryClient = useQueryClient()
  const navigate = useNavigate()

  return useMutation({
    mutationFn: authApi.login,
    onSuccess: (data) => {
      // Store token and invalidate user query to refetch
      localStorage.setItem('access_token', data.access_token)
      queryClient.invalidateQueries({ queryKey: authKeys.user() })
      navigate('/dashboard')
    },
  })
}

// Register mutation
export const useRegister = () => {
  const navigate = useNavigate()

  return useMutation({
    mutationFn: authApi.register,
    onSuccess: () => {
      navigate('/login')
    },
  })
}

// Query keys
export const authKeys = {
  all: ['auth'] as const,
  user: () => [...authKeys.all, 'user'] as const,
}

// Get current user
export const useUser = () => {
  return useQuery({
    queryKey: authKeys.user(),
    queryFn: authApi.getCurrentUser,
    retry: false,
    staleTime: 5 * 60 * 1000, // 5 minutes
  })
}

// Logout function (not a mutation since it doesn't call API)
export const useLogout = () => {
  const queryClient = useQueryClient()
  const navigate = useNavigate()

  const logout = () => {
    authApi.logout()
    queryClient.clear() // Clear all cached data
    navigate('/login')
  }

  return logout
}