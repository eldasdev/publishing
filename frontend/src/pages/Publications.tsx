import { useState } from 'react'
import { Search, Filter, SlidersHorizontal } from 'lucide-react'
import PublicationCard from '../components/PublicationCard'
import { usePublications } from '../hooks'

// Publication data is now loaded from the API using usePublications hook

const publicationTypes = [
  { value: 'article', label: 'Articles' },
  { value: 'case_study', label: 'Case Studies' },
  { value: 'book', label: 'Books' },
  { value: 'book_chapter', label: 'Book Chapters' },
  { value: 'teaching_note', label: 'Teaching Notes' }
]

const accessLevels = [
  { value: 'free', label: 'Free' },
  { value: 'paid', label: 'Paid' },
  { value: 'institutional', label: 'Institutional' }
]

export default function Publications() {
  const [searchQuery, setSearchQuery] = useState('')
  const [selectedTypes, setSelectedTypes] = useState<string[]>([])
  const [selectedAccess, setSelectedAccess] = useState<string[]>([])
  const [sortBy, setSortBy] = useState('newest')
  const [showFilters, setShowFilters] = useState(false)

  // Build API parameters from filters
  const buildApiParams = () => {
    const params: any = {
      limit: 50, // Load more publications
      is_published: true
    }

    if (searchQuery) {
      params.query = searchQuery
    }

    if (selectedTypes.length > 0) {
      params.publication_type = selectedTypes[0] // API expects single type, but we can extend this
    }

    if (selectedAccess.length > 0) {
      params.access_level = selectedAccess[0] // API expects single access level
    }

    // For now, we'll filter client-side for multiple selections
    // In a production app, you'd modify the API to accept arrays

    return params
  }

  // Use real API hook
  const { data: publicationsData, isLoading, error } = usePublications(buildApiParams())
  const allPublications = publicationsData?.publications || []

  // Client-side filtering for complex filters
  const filteredPublications = allPublications.filter(pub => {
    const matchesType = selectedTypes.length === 0 || selectedTypes.includes(pub.publication_type)
    const matchesAccess = selectedAccess.length === 0 || selectedAccess.includes(pub.access_level)

    return matchesType && matchesAccess
  })

  // Sort publications
  const sortedPublications = [...filteredPublications].sort((a, b) => {
    switch (sortBy) {
      case 'newest':
        return new Date(b.publication_date).getTime() - new Date(a.publication_date).getTime()
      case 'oldest':
        return new Date(a.publication_date).getTime() - new Date(b.publication_date).getTime()
      case 'title':
        return a.title.localeCompare(b.title)
      case 'citations-high':
        return (b.citations || 0) - (a.citations || 0)
      case 'citations-low':
        return (a.citations || 0) - (b.citations || 0)
      default:
        return 0
    }
  })

  const toggleType = (type: string) => {
    setSelectedTypes(prev =>
      prev.includes(type)
        ? prev.filter(t => t !== type)
        : [...prev, type]
    )
  }

  const toggleAccess = (access: string) => {
    setSelectedAccess(prev =>
      prev.includes(access)
        ? prev.filter(a => a !== access)
        : [...prev, access]
    )
  }

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      {/* Header */}
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-slate-900 mb-4">Publications</h1>
        <p className="text-lg text-slate-600">
          Discover our comprehensive collection of academic and business publications
        </p>
      </div>

      {/* Search and Filters */}
      <div className="mb-8">
        <div className="flex flex-col lg:flex-row gap-4 mb-6">
          {/* Search */}
          <div className="flex-1 relative">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-slate-400 w-5 h-5" />
            <input
              type="text"
              placeholder="Search publications..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="input pl-10 w-full"
            />
          </div>

          {/* Sort */}
          <select
            value={sortBy}
            onChange={(e) => setSortBy(e.target.value)}
            className="input w-full lg:w-48"
          >
            <option value="newest">Newest First</option>
            <option value="oldest">Oldest First</option>
            <option value="title">Title A-Z</option>
            <option value="citations-high">Most Cited</option>
            <option value="citations-low">Least Cited</option>
          </select>

          {/* Filter Toggle */}
          <button
            onClick={() => setShowFilters(!showFilters)}
            className="btn btn-outline lg:w-auto"
          >
            <SlidersHorizontal className="w-4 h-4 mr-2" />
            Filters
          </button>
        </div>

        {/* Filters */}
        {showFilters && (
          <div className="bg-slate-50 p-6 rounded-lg mb-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {/* Publication Type */}
              <div>
                <h3 className="font-semibold text-slate-900 mb-3">Publication Type</h3>
                <div className="space-y-2">
                  {publicationTypes.map(type => (
                    <label key={type.value} className="flex items-center">
                      <input
                        type="checkbox"
                        checked={selectedTypes.includes(type.value)}
                        onChange={() => toggleType(type.value)}
                        className="rounded border-slate-300 text-slate-600 focus:ring-slate-500"
                      />
                      <span className="ml-2 text-sm text-slate-700">{type.label}</span>
                    </label>
                  ))}
                </div>
              </div>

              {/* Access Level */}
              <div>
                <h3 className="font-semibold text-slate-900 mb-3">Access Level</h3>
                <div className="space-y-2">
                  {accessLevels.map(level => (
                    <label key={level.value} className="flex items-center">
                      <input
                        type="checkbox"
                        checked={selectedAccess.includes(level.value)}
                        onChange={() => toggleAccess(level.value)}
                        className="rounded border-slate-300 text-slate-600 focus:ring-slate-500"
                      />
                      <span className="ml-2 text-sm text-slate-700">{level.label}</span>
                    </label>
                  ))}
                </div>
              </div>
            </div>
          </div>
        )}
      </div>

      {/* Results Summary */}
      <div className="mb-6">
        {isLoading ? (
          <p className="text-slate-600">Loading publications...</p>
        ) : error ? (
          <p className="text-red-600">Error loading publications. Please try again.</p>
        ) : (
          <p className="text-slate-600">
            Showing {sortedPublications.length} publication{sortedPublications.length !== 1 ? 's' : ''}
            {searchQuery && ` for "${searchQuery}"`}
          </p>
        )}
      </div>

      {/* Publications Grid */}
      {isLoading ? (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {[...Array(6)].map((_, i) => (
            <div key={i} className="card animate-pulse">
              <div className="h-48 bg-slate-200 rounded-md mb-4"></div>
              <div className="space-y-3">
                <div className="h-4 bg-slate-200 rounded w-3/4"></div>
                <div className="h-4 bg-slate-200 rounded w-1/2"></div>
                <div className="h-4 bg-slate-200 rounded w-2/3"></div>
              </div>
            </div>
          ))}
        </div>
      ) : sortedPublications.length > 0 ? (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {sortedPublications.map(publication => (
            <PublicationCard key={publication.id} publication={publication} />
          ))}
        </div>
      ) : (
        <div className="text-center py-12">
          <p className="text-slate-600 text-lg mb-4">
            {error ? 'Error loading publications.' : 'No publications found matching your criteria.'}
          </p>
          <button
            onClick={() => {
              setSearchQuery('')
              setSelectedTypes([])
              setSelectedAccess([])
            }}
            className="btn btn-primary"
          >
            Clear Filters
          </button>
        </div>
      )}

      {/* Load More (for pagination) */}
      {sortedPublications.length >= 20 && (
        <div className="text-center mt-12">
          <button className="btn btn-outline">
            Load More Publications
          </button>
        </div>
      )}
    </div>
  )
}