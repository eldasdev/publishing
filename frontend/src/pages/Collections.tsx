import { Link, useParams } from 'react-router-dom'
import { BookOpen, Calendar } from 'lucide-react'
import PublicationCard from '../components/PublicationCard'

// Mock data - replace with actual API calls
const mockCollections = [
  {
    id: 1,
    title: "Digital Health Innovation Series",
    description: "A comprehensive collection exploring the intersection of healthcare and digital technologies, from electronic health records to AI-driven diagnostics.",
    slug: "digital-health-innovation",
    cover_image_url: "/collection-1.jpg",
    is_active: true,
    featured: true,
    publication_count: 12,
    total_pages: 450,
    created_at: "2023-06-15",
    publications: [] // Would be populated with publication data
  },
  {
    id: 2,
    title: "Business Strategy in the Digital Age",
    description: "Case studies and research on strategic decision-making in technology-driven markets and digital transformation initiatives.",
    slug: "business-strategy-digital-age",
    cover_image_url: "/collection-2.jpg",
    is_active: true,
    featured: false,
    publication_count: 8,
    total_pages: 320,
    created_at: "2023-08-20",
    publications: []
  },
  {
    id: 3,
    title: "Sustainable Business Practices",
    description: "Research and case studies on corporate sustainability, environmental responsibility, and ethical business practices.",
    slug: "sustainable-business-practices",
    cover_image_url: "/collection-3.jpg",
    is_active: true,
    featured: true,
    publication_count: 15,
    total_pages: 580,
    created_at: "2023-04-10",
    publications: []
  }
]

// Mock publications for a specific collection
const collectionPublications = Array.from({ length: 6 }, (_, i) => ({
  id: i + 1,
  title: `Digital Health Publication ${i + 1}: ${['Implementation Strategies', 'Patient Outcomes', 'Technology Adoption', 'Cost Analysis', 'Regulatory Compliance', 'Future Trends'][i]}`,
  subtitle: `Exploring ${['deployment methods', 'clinical results', 'adoption barriers', 'economic impact', 'compliance frameworks', 'emerging technologies'][i]} in healthcare digitalization`,
  abstract: `This publication examines the critical aspects of ${['digital health implementation', 'patient care outcomes', 'technology integration', 'healthcare economics', 'regulatory landscapes', 'innovation pathways'][i]} and their implications for modern healthcare systems.`,
  publication_type: ['article', 'case_study', 'book_chapter'][i % 3],
  access_level: i % 2 === 0 ? 'free' : 'paid',
  publication_date: `2024-${String(Math.floor(i / 2) + 1).padStart(2, '0')}-${String((i % 28) + 1).padStart(2, '0')}`,
  authors: [
    { id: 1, name: `Dr. Author ${i + 1}` },
    ...(i % 3 === 0 ? [{ id: 2, name: `Prof. Co-Author ${i + 1}` }] : [])
  ],
  topics: [
    { id: 1, name: "Healthcare" },
    { id: 2, name: ['Digital Health', 'Patient Care', 'Technology', 'Economics', 'Regulation', 'Innovation'][i] }
  ]
}))

export default function Collections() {
  const { id } = useParams()

  // If we have a collection ID, show the specific collection
  if (id) {
    const collection = mockCollections.find(c => c.id === parseInt(id))
    if (!collection) {
      return <div className="text-center py-12">Collection not found</div>
    }

    return (
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Collection Header */}
        <div className="bg-white rounded-lg shadow-sm border border-slate-200 p-8 mb-8">
          <div className="flex flex-col md:flex-row gap-8">
            {collection.cover_image_url && (
              <div className="flex-shrink-0">
                <img
                  src={collection.cover_image_url}
                  alt={collection.title}
                  className="w-48 h-32 object-cover rounded-lg"
                />
              </div>
            )}

            <div className="flex-1">
              <h1 className="text-3xl font-bold text-slate-900 mb-4">{collection.title}</h1>
              <p className="text-slate-700 mb-6 leading-relaxed">{collection.description}</p>

              <div className="flex flex-wrap gap-6 text-sm text-slate-600">
                <div className="flex items-center space-x-2">
                  <BookOpen className="w-4 h-4" />
                  <span>{collection.publication_count} publications</span>
                </div>
                <div className="flex items-center space-x-2">
                  <Calendar className="w-4 h-4" />
                  <span>{collection.total_pages} total pages</span>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Publications in Collection */}
        <div>
          <h2 className="text-2xl font-bold text-slate-900 mb-6">Publications in this Collection</h2>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {collectionPublications.map(publication => (
              <PublicationCard key={publication.id} publication={publication} />
            ))}
          </div>
        </div>
      </div>
    )
  }

  // Show all collections
  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      {/* Header */}
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-slate-900 mb-4">Collections</h1>
        <p className="text-lg text-slate-600">
          Curated series of publications on specialized topics and themes
        </p>
      </div>

      {/* Collections Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {mockCollections.map(collection => (
          <div key={collection.id} className="bg-white rounded-lg shadow-sm border border-slate-200 overflow-hidden hover:shadow-md transition-shadow">
            {collection.cover_image_url && (
              <div className="aspect-video">
                <img
                  src={collection.cover_image_url}
                  alt={collection.title}
                  className="w-full h-full object-cover"
                />
              </div>
            )}

            <div className="p-6">
              <div className="flex items-start justify-between mb-2">
                <h3 className="text-xl font-semibold text-slate-900">
                  <Link to={`/collections/${collection.id}`} className="hover:text-slate-700">
                    {collection.title}
                  </Link>
                </h3>
                {collection.featured && (
                  <span className="px-2 py-1 bg-slate-100 text-slate-700 text-xs rounded-full">
                    Featured
                  </span>
                )}
              </div>

              <p className="text-slate-600 text-sm mb-4 line-clamp-3">
                {collection.description}
              </p>

              <div className="flex items-center justify-between text-sm text-slate-500">
                <div className="flex items-center space-x-4">
                  <span>{collection.publication_count} publications</span>
                  <span>{collection.total_pages} pages</span>
                </div>
              </div>

              <Link
                to={`/collections/${collection.id}`}
                className="mt-4 inline-flex items-center text-sm font-medium text-slate-900 hover:text-slate-700"
              >
                View Collection →
              </Link>
            </div>
          </div>
        ))}
      </div>

      {/* Featured Collections Section */}
      <div className="mt-16">
        <h2 className="text-2xl font-bold text-slate-900 mb-6">Featured Collections</h2>
        <div className="bg-slate-50 rounded-lg p-8">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {mockCollections.filter(c => c.featured).map(collection => (
              <div key={collection.id} className="bg-white rounded-lg p-6 shadow-sm">
                <h3 className="font-semibold text-slate-900 mb-2">
                  <Link to={`/collections/${collection.id}`} className="hover:text-slate-700">
                    {collection.title}
                  </Link>
                </h3>
                <p className="text-slate-600 text-sm mb-3 line-clamp-2">
                  {collection.description}
                </p>
                <div className="text-xs text-slate-500">
                  {collection.publication_count} publications • {collection.total_pages} pages
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}