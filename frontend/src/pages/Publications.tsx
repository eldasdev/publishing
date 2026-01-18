import { useState } from 'react'
import { Search, Filter, SlidersHorizontal } from 'lucide-react'
import PublicationCard from '../components/PublicationCard'

// Mock data - replace with actual API calls
const mockPublications = Array.from({ length: 20 }, (_, i) => ({
  id: i + 1,
  title: `Publication ${i + 1}: ${['Digital Transformation', 'Sustainable Practices', 'Leadership Excellence', 'Innovation Strategies', 'Market Analysis'][i % 5]} in Modern Business`,
  subtitle: `Comprehensive analysis of ${['technology adoption', 'environmental responsibility', 'management techniques', 'creative processes', 'economic trends'][i % 5]} and their impact`,
  abstract: `This publication explores the critical aspects of ${['digital transformation', 'sustainability initiatives', 'leadership development', 'innovation management', 'market dynamics'][i % 5]} in contemporary business environments.`,
  publication_type: ['article', 'case_study', 'book', 'teaching_note'][i % 4],
  access_level: i % 3 === 0 ? 'paid' : 'free',
  publication_date: `2024-${String(Math.floor(i / 2) + 1).padStart(2, '0')}-${String((i % 28) + 1).padStart(2, '0')}`,
  authors: [
    { id: 1, name: `Dr. Author ${i + 1}` },
    ...(i % 3 === 0 ? [{ id: 2, name: `Prof. Co-Author ${i + 1}` }] : [])
  ],
  topics: [
    { id: 1, name: ['Business', 'Technology', 'Healthcare', 'Education', 'Finance'][i % 5] },
    { id: 2, name: ['Strategy', 'Innovation', 'Management', 'Analysis', 'Development'][i % 5] }
  ]
}))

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

  // Filter publications based on current filters
  const filteredPublications = mockPublications.filter(pub => {
    const matchesSearch = !searchQuery ||
      pub.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      pub.abstract?.toLowerCase().includes(searchQuery.toLowerCase())

    const matchesType = selectedTypes.length === 0 || selectedTypes.includes(pub.publication_type)
    const matchesAccess = selectedAccess.length === 0 || selectedAccess.includes(pub.access_level)

    return matchesSearch && matchesType && matchesAccess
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
        <p className="text-slate-600">
          Showing {sortedPublications.length} publication{sortedPublications.length !== 1 ? 's' : ''}
          {searchQuery && ` for "${searchQuery}"`}
        </p>
      </div>

      {/* Publications Grid */}
      {sortedPublications.length > 0 ? (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {sortedPublications.map(publication => (
            <PublicationCard key={publication.id} publication={publication} />
          ))}
        </div>
      ) : (
        <div className="text-center py-12">
          <p className="text-slate-600 text-lg mb-4">No publications found matching your criteria.</p>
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