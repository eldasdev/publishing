import { Link } from 'react-router-dom'
import { ArrowRight, BookOpen, Users, Award, TrendingUp, Upload } from 'lucide-react'
import PublicationCard from '../components/PublicationCard'
import { usePublications, useAuthors, useCollections, useUser } from '../hooks'

// Stats data - will be replaced with real API data in the future
const stats = [
  { label: "Publications", value: "2,847", icon: BookOpen },
  { label: "Authors", value: "1,203", icon: Users },
  { label: "Total Citations", value: "45.2K", icon: TrendingUp },
  { label: "Avg Citation Index", value: "3.8", icon: Award }
]

export default function Home() {
  // Fetch featured publications, authors, and collections
  const { data: publicationsData, isLoading: publicationsLoading } = usePublications({
    featured: true,
    limit: 3
  })
  const { data: authorsData, isLoading: authorsLoading } = useAuthors(0, 6)
  const { data: collectionsData, isLoading: collectionsLoading } = useCollections(0, 8, true)
  const { data: user } = useUser()

  const featuredPublications = publicationsData?.publications || []
  const mostCitedAuthors = authorsData || []
  const featuredCollections = collectionsData || []
  const isAuthenticated = !!user

  return (
    <div>
      {/* Hero Section */}
      <section className="bg-gradient-to-br from-slate-50 to-slate-100 py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <h1 className="text-4xl md:text-6xl font-bold text-slate-900 mb-6">
              Advancing Knowledge Through
              <span className="text-slate-700"> Scholarly Publishing</span>
            </h1>
            <p className="text-xl text-slate-600 mb-8 max-w-3xl mx-auto">
              Discover cutting-edge research, case studies, and educational materials from leading academics and industry experts.
              Access publications that drive innovation and informed decision-making.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link to="/publications" className="btn btn-primary text-lg px-8 py-3">
                Browse Publications
                <ArrowRight className="w-5 h-5 ml-2" />
              </Link>
              {isAuthenticated ? (
                <Link to="/dashboard" className="btn bg-green-600 text-white hover:bg-green-700 text-lg px-8 py-3">
                  <Upload className="w-5 h-5 mr-2" />
                  Go to Dashboard
                </Link>
              ) : (
                <Link to="/register" className="btn btn-outline text-lg px-8 py-3">
                  Join Our Community
                </Link>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {stats.map((stat, index) => (
              <div key={index} className="text-center">
                <div className="inline-flex items-center justify-center w-12 h-12 bg-slate-100 rounded-lg mb-4">
                  <stat.icon className="w-6 h-6 text-slate-600" />
                </div>
                <div className="text-3xl font-bold text-slate-900 mb-2">{stat.value}</div>
                <div className="text-slate-600">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Featured Publications */}
      <section className="py-16 bg-slate-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-slate-900 mb-4">Featured Publications</h2>
            <p className="text-lg text-slate-600 max-w-2xl mx-auto">
              Explore our most recent and impactful publications across various disciplines and industries.
            </p>
          </div>

          {publicationsLoading ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mb-12">
              {[...Array(3)].map((_, i) => (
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
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mb-12">
              {featuredPublications.map(publication => (
                <PublicationCard key={publication.id} publication={publication} showAbstract />
              ))}
            </div>
          )}

          <div className="text-center">
            <Link to="/publications" className="btn btn-outline text-lg px-8 py-3">
              View All Publications
              <ArrowRight className="w-5 h-5 ml-2" />
            </Link>
          </div>
        </div>
      </section>

      {/* Most Cited Authors Section */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-slate-900 mb-4">Most Cited Authors</h2>
            <p className="text-slate-600">Leading researchers ranked by citation impact</p>
          </div>

          {authorsLoading ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {[...Array(6)].map((_, i) => (
                <div key={i} className="bg-white rounded-lg shadow-sm border border-slate-200 overflow-hidden animate-pulse">
                  <div className="p-6">
                    <div className="flex items-center justify-between mb-3">
                      <div className="w-8 h-8 bg-slate-200 rounded-full"></div>
                      <div className="text-right">
                        <div className="h-4 bg-slate-200 rounded w-16 mb-1"></div>
                        <div className="h-3 bg-slate-200 rounded w-12"></div>
                      </div>
                    </div>
                    <div className="h-4 bg-slate-200 rounded w-3/4 mb-1"></div>
                    <div className="h-3 bg-slate-200 rounded w-1/2 mb-2"></div>
                    <div className="h-3 bg-slate-200 rounded w-1/4"></div>
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {mostCitedAuthors.slice(0, 6).map((author, index) => (
                <div key={author.id} className="bg-white rounded-lg shadow-sm border border-slate-200 overflow-hidden hover:shadow-md transition-shadow">
                  <div className="p-6">
                    <div className="flex items-center justify-between mb-3">
                      <div className="flex items-center space-x-2">
                        <div className={`w-8 h-8 rounded-full flex items-center justify-center text-sm font-bold ${
                          index === 0 ? 'bg-yellow-100 text-yellow-800' :
                          index === 1 ? 'bg-slate-100 text-slate-800' :
                          index === 2 ? 'bg-orange-100 text-orange-800' :
                          'bg-slate-50 text-slate-600'
                        }`}>
                          {index + 1}
                        </div>
                        <Award className={`w-4 h-4 ${
                          index < 3 ? 'text-yellow-600' : 'text-slate-400'
                        }`} />
                      </div>
                      <div className="text-right">
                        <div className="text-lg font-bold text-slate-900">
                          {(author.citations_count || 0).toLocaleString()}
                        </div>
                        <div className="text-xs text-slate-500">citations</div>
                      </div>
                    </div>
                    <h3 className="font-semibold text-slate-900 mb-1">{author.name}</h3>
                    <p className="text-sm text-slate-600 mb-2">{author.institution}</p>
                    <div className="text-xs text-slate-500">
                      H-Index: {author.h_index || 0}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </section>

      {/* Collections Section */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-slate-900 mb-4">Explore Collections</h2>
            <p className="text-lg text-slate-600">
              Discover curated series of publications on specialized topics
            </p>
          </div>

          {collectionsLoading ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              {[...Array(8)].map((_, i) => (
                <div key={i} className="p-6 rounded-lg border border-slate-200 animate-pulse">
                  <div className="h-4 bg-slate-200 rounded w-3/4 mb-2"></div>
                  <div className="h-3 bg-slate-200 rounded w-1/2"></div>
                </div>
              ))}
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              {featuredCollections.slice(0, 8).map(collection => (
                <Link
                  key={collection.id}
                  to={`/collections/${collection.id}`}
                  className="p-6 rounded-lg border border-slate-200 hover:border-slate-300 hover:shadow-md transition-all duration-200 bg-gradient-to-br from-blue-50 to-indigo-50 text-blue-700 hover:from-blue-100 hover:to-indigo-100"
                >
                  <h3 className="font-semibold text-lg mb-2">{collection.title}</h3>
                  <p className="text-sm opacity-75 mb-2 line-clamp-2">{collection.description}</p>
                  <p className="text-xs opacity-60">{collection.publication_count || 0} publications</p>
                </Link>
              ))}
            </div>
          )}

          <div className="text-center mt-8">
            <Link to="/collections" className="btn btn-outline">
              View All Collections
            </Link>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 bg-slate-900 text-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl font-bold mb-4">Ready to Access Premium Content?</h2>
          <p className="text-xl text-slate-300 mb-8">
            Join thousands of professionals and academics who trust our platform for their research and learning needs.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link to="/register" className="btn bg-white text-slate-900 hover:bg-slate-50 text-lg px-8 py-3">
              Get Started Free
            </Link>
            <Link to="/institutional" className="btn bg-white text-slate-900 hover:bg-slate-50 hover:bg-transparent hover:text-white text-lg px-8 py-3">
              Institutional Access
            </Link>
          </div>
        </div>
      </section>
    </div>
  )
}