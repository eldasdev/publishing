import axios from 'axios'

// Configure axios with base URL
const api = axios.create({
  baseURL: 'http://localhost:8000/api',
  headers: {
    'Content-Type': 'application/json',
  },
})

// Add request interceptor for authentication
api.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem('access_token')
    if (token) {
      config.headers.Authorization = `Bearer ${token}`
    }
    return config
  },
  (error) => {
    return Promise.reject(error)
  }
)

// Add response interceptor for error handling
api.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response?.status === 401) {
      // Token expired or invalid
      localStorage.removeItem('access_token')
      window.location.href = '/login'
    }
    return Promise.reject(error)
  }
)

export interface Publication {
  id: number
  title: string
  subtitle?: string
  abstract?: string
  content?: string
  publication_type: string
  access_level: string
  publication_date: string
  doi?: string
  pages?: number
  word_count?: number
  pdf_url?: string
  cover_image_url?: string
  is_published: boolean
  featured: boolean
  citations?: number
  citation_index?: number
  authors: Array<{
    id: number
    name: string
    bio?: string
    institution?: string
    email?: string
    website?: string
    orcid?: string
    profile_image_url?: string
  }>
  topics: Array<{
    id: number
    name: string
    description?: string
    slug: string
  }>
  collection?: {
    id: number
    title: string
    slug: string
  }
}

export interface Author {
  id: number
  name: string
  bio?: string
  institution?: string
  email?: string
  website?: string
  orcid?: string
  profile_image_url?: string
  created_at: string
  updated_at?: string
  publications_count?: number
  citations_count?: number
  h_index?: number
}

export interface Collection {
  id: number
  title: string
  description?: string
  slug: string
  cover_image_url?: string
  is_active: boolean
  featured: boolean
  publication_count?: number
  total_pages?: number
  created_at: string
  updated_at?: string
  publications?: Publication[]
}

export interface PublicationSearchParams {
  query?: string
  publication_type?: string
  access_level?: string
  topic_ids?: number[]
  author_ids?: number[]
  collection_id?: number
  featured?: boolean
  is_published?: boolean
  skip?: number
  limit?: number
}

export interface PublicationListResponse {
  publications: Publication[]
  total: number
}

export interface User {
  id: number
  email: string
  full_name: string
  institution?: string
  role: string
  is_active: boolean
  created_at: string
  updated_at?: string
}

// Admin interfaces
export interface AdminUser extends User {}
export interface UnpublishedPublication extends Publication {}

export interface LoginRequest {
  email: string
  password: string
}

export interface RegisterRequest {
  email: string
  password: string
  full_name: string
  institution?: string
}

export interface TokenResponse {
  access_token: string
  token_type: string
}

// Publications API
export const publicationsApi = {
  getAll: async (params?: PublicationSearchParams): Promise<PublicationListResponse> => {
    const response = await api.get('/publications', { params })
    return response.data
  },

  getById: async (id: number): Promise<Publication> => {
    const response = await api.get(`/publications/${id}`)
    return response.data
  },

  create: async (publication: Partial<Publication>): Promise<Publication> => {
    const response = await api.post('/publications', publication)
    return response.data
  },

  update: async (id: number, publication: Partial<Publication>): Promise<Publication> => {
    const response = await api.put(`/publications/${id}`, publication)
    return response.data
  },

  delete: async (id: number): Promise<void> => {
    await api.delete(`/publications/${id}`)
  },
}

// Authors API
export const authorsApi = {
  getAll: async (skip = 0, limit = 100): Promise<Author[]> => {
    const response = await api.get('/authors', { params: { skip, limit } })
    return response.data
  },

  getById: async (id: number): Promise<Author> => {
    const response = await api.get(`/authors/${id}`)
    return response.data
  },

  create: async (author: Partial<Author>): Promise<Author> => {
    const response = await api.post('/authors', author)
    return response.data
  },

  update: async (id: number, author: Partial<Author>): Promise<Author> => {
    const response = await api.put(`/authors/${id}`, author)
    return response.data
  },

  delete: async (id: number): Promise<void> => {
    await api.delete(`/authors/${id}`)
  },
}

// Collections API
export const collectionsApi = {
  getAll: async (skip = 0, limit = 100, featured?: boolean): Promise<Collection[]> => {
    const response = await api.get('/collections', { params: { skip, limit, featured } })
    return response.data
  },

  getById: async (id: number): Promise<Collection> => {
    const response = await api.get(`/collections/${id}`)
    return response.data
  },

  create: async (collection: Partial<Collection>): Promise<Collection> => {
    const response = await api.post('/collections', collection)
    return response.data
  },

  update: async (id: number, collection: Partial<Collection>): Promise<Collection> => {
    const response = await api.put(`/collections/${id}`, collection)
    return response.data
  },

  delete: async (id: number): Promise<void> => {
    await api.delete(`/collections/${id}`)
  },
}

// Authentication API
export const authApi = {
  login: async (credentials: LoginRequest): Promise<TokenResponse> => {
    const response = await api.post('/auth/login', credentials)
    const { access_token } = response.data
    localStorage.setItem('access_token', access_token)
    return response.data
  },

  register: async (userData: RegisterRequest): Promise<User> => {
    const response = await api.post('/auth/register', userData)
    return response.data
  },

  getCurrentUser: async (): Promise<User> => {
    const response = await api.get('/auth/me')
    return response.data
  },

  logout: (): void => {
    localStorage.removeItem('access_token')
  },
}

// Admin API
export const adminApi = {
  getUnpublishedPublications: async (skip = 0, limit = 50): Promise<Publication[]> => {
    const response = await api.get(`/admin/publications/unpublished?skip=${skip}&limit=${limit}`)
    return response.data
  },

  publishPublication: async (publicationId: number): Promise<{ message: string }> => {
    const response = await api.post(`/admin/publications/${publicationId}/publish`)
    return response.data
  },

  getUsers: async (skip = 0, limit = 100): Promise<AdminUser[]> => {
    const response = await api.get(`/admin/users?skip=${skip}&limit=${limit}`)
    return response.data
  },
}

// Health check
export const healthApi = {
  check: async (): Promise<{ status: string; service: string }> => {
    const response = await api.get('/health')
    return response.data
  },
}

export default api