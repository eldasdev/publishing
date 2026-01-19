import { useState } from 'react'
import { Link } from 'react-router-dom'
import { useUser, useLogout } from '../hooks'
import { usePublications, useCreatePublication } from '../hooks'
import PublicationUploadForm from '../components/PublicationUploadForm'
import { BookOpen, Upload, FileText, TrendingUp, User, Settings, LogOut } from 'lucide-react'

export default function Dashboard() {
  const [activeTab, setActiveTab] = useState<'overview' | 'upload' | 'publications' | 'profile'>('overview')
  const { data: user, isLoading: userLoading } = useUser()
  const { data: publicationsData, isLoading: publicationsLoading } = usePublications({
    author_ids: user ? [user.id] : undefined,
    limit: 10
  })
  const logout = useLogout()

  const userPublications = publicationsData?.publications || []

  if (userLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-slate-900"></div>
      </div>
    )
  }

  if (!user) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <h1 className="text-2xl font-bold text-slate-900 mb-4">Access Denied</h1>
          <p className="text-slate-600 mb-4">Please sign in to access your dashboard.</p>
          <Link to="/login" className="btn btn-primary">Sign In</Link>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-slate-50">
      {/* Header */}
      <header className="bg-white border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <div className="flex items-center space-x-4">
              <Link to="/" className="text-xl font-bold text-slate-900">Academic Press</Link>
              <span className="text-slate-500">|</span>
              <span className="text-slate-600">Dashboard</span>
            </div>

            <div className="flex items-center space-x-4">
              <div className="text-sm text-slate-600">
                Welcome, <span className="font-medium text-slate-900">{user.full_name}</span>
              </div>
              <button
                onClick={logout}
                className="flex items-center space-x-2 text-slate-600 hover:text-slate-900"
              >
                <LogOut className="w-4 h-4" />
                <span>Sign Out</span>
              </button>
            </div>
          </div>
        </div>
      </header>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
          {/* Sidebar */}
          <div className="lg:col-span-1">
            <div className="bg-white rounded-lg shadow-sm border border-slate-200 p-6">
              <nav className="space-y-2">
                <button
                  onClick={() => setActiveTab('overview')}
                  className={`w-full flex items-center space-x-3 px-3 py-2 rounded-md text-left ${
                    activeTab === 'overview'
                      ? 'bg-slate-100 text-slate-900'
                      : 'text-slate-600 hover:bg-slate-50 hover:text-slate-900'
                  }`}
                >
                  <TrendingUp className="w-5 h-5" />
                  <span>Overview</span>
                </button>

                <button
                  onClick={() => setActiveTab('upload')}
                  className={`w-full flex items-center space-x-3 px-3 py-2 rounded-md text-left ${
                    activeTab === 'upload'
                      ? 'bg-slate-100 text-slate-900'
                      : 'text-slate-600 hover:bg-slate-50 hover:text-slate-900'
                  }`}
                >
                  <Upload className="w-5 h-5" />
                  <span>Upload Publication</span>
                </button>

                <button
                  onClick={() => setActiveTab('publications')}
                  className={`w-full flex items-center space-x-3 px-3 py-2 rounded-md text-left ${
                    activeTab === 'publications'
                      ? 'bg-slate-100 text-slate-900'
                      : 'text-slate-600 hover:bg-slate-50 hover:text-slate-900'
                  }`}
                >
                  <FileText className="w-5 h-5" />
                  <span>My Publications</span>
                </button>

                <button
                  onClick={() => setActiveTab('profile')}
                  className={`w-full flex items-center space-x-3 px-3 py-2 rounded-md text-left ${
                    activeTab === 'profile'
                      ? 'bg-slate-100 text-slate-900'
                      : 'text-slate-600 hover:bg-slate-50 hover:text-slate-900'
                  }`}
                >
                  <User className="w-5 h-5" />
                  <span>Profile</span>
                </button>
              </nav>
            </div>
          </div>

          {/* Main Content */}
          <div className="lg:col-span-3">
            {activeTab === 'overview' && (
              <div className="space-y-6">
                {/* Welcome Card */}
                <div className="bg-white rounded-lg shadow-sm border border-slate-200 p-6">
                  <h1 className="text-2xl font-bold text-slate-900 mb-2">Welcome to your Dashboard</h1>
                  <p className="text-slate-600 mb-4">
                    Manage your publications, track citations, and contribute to the academic community.
                  </p>
                  <button
                    onClick={() => setActiveTab('upload')}
                    className="btn btn-primary"
                  >
                    <Upload className="w-4 h-4 mr-2" />
                    Upload Your First Publication
                  </button>
                </div>

                {/* Stats Cards */}
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                  <div className="bg-white rounded-lg shadow-sm border border-slate-200 p-6">
                    <div className="flex items-center justify-between">
                      <div>
                        <p className="text-sm font-medium text-slate-600">Publications</p>
                        <p className="text-2xl font-bold text-slate-900">{userPublications.length}</p>
                      </div>
                      <BookOpen className="w-8 h-8 text-slate-400" />
                    </div>
                  </div>

                  <div className="bg-white rounded-lg shadow-sm border border-slate-200 p-6">
                    <div className="flex items-center justify-between">
                      <div>
                        <p className="text-sm font-medium text-slate-600">Total Citations</p>
                        <p className="text-2xl font-bold text-slate-900">
                          {userPublications.reduce((sum, pub) => sum + (pub.citations || 0), 0)}
                        </p>
                      </div>
                      <TrendingUp className="w-8 h-8 text-slate-400" />
                    </div>
                  </div>

                  <div className="bg-white rounded-lg shadow-sm border border-slate-200 p-6">
                    <div className="flex items-center justify-between">
                      <div>
                        <p className="text-sm font-medium text-slate-600">Avg Citation Index</p>
                        <p className="text-2xl font-bold text-slate-900">
                          {userPublications.length > 0
                            ? (userPublications.reduce((sum, pub) => sum + (pub.citation_index || 0), 0) / userPublications.length).toFixed(1)
                            : '0.0'
                          }
                        </p>
                      </div>
                      <FileText className="w-8 h-8 text-slate-400" />
                    </div>
                  </div>
                </div>

                {/* Recent Publications */}
                <div className="bg-white rounded-lg shadow-sm border border-slate-200 p-6">
                  <h2 className="text-lg font-semibold text-slate-900 mb-4">Recent Publications</h2>
                  {userPublications.length > 0 ? (
                    <div className="space-y-4">
                      {userPublications.slice(0, 5).map(publication => (
                        <div key={publication.id} className="flex items-center justify-between py-3 border-b border-slate-100 last:border-b-0">
                          <div className="flex-1">
                            <h3 className="font-medium text-slate-900">
                              <Link to={`/publications/${publication.id}`} className="hover:text-slate-700">
                                {publication.title}
                              </Link>
                            </h3>
                            <p className="text-sm text-slate-600">
                              {new Date(publication.publication_date).toLocaleDateString()}
                              {publication.citations && ` • ${publication.citations} citations`}
                            </p>
                          </div>
                          <div className="text-sm text-slate-500">
                            {publication.publication_type.replace('_', ' ')}
                          </div>
                        </div>
                      ))}
                    </div>
                  ) : (
                    <div className="text-center py-8">
                      <BookOpen className="w-12 h-12 text-slate-400 mx-auto mb-4" />
                      <p className="text-slate-600 mb-4">You haven't published any works yet.</p>
                      <button
                        onClick={() => setActiveTab('upload')}
                        className="btn btn-primary"
                      >
                        Upload Your First Publication
                      </button>
                    </div>
                  )}
                </div>
              </div>
            )}

            {activeTab === 'upload' && (
              <div className="bg-white rounded-lg shadow-sm border border-slate-200 p-6">
                <h2 className="text-xl font-semibold text-slate-900 mb-6">Upload New Publication</h2>
                <PublicationUploadForm onSuccess={() => setActiveTab('publications')} />
              </div>
            )}

            {activeTab === 'publications' && (
              <div className="space-y-6">
                <div className="flex items-center justify-between">
                  <h2 className="text-xl font-semibold text-slate-900">My Publications</h2>
                  <button
                    onClick={() => setActiveTab('upload')}
                    className="btn btn-primary"
                  >
                    <Upload className="w-4 h-4 mr-2" />
                    Upload New
                  </button>
                </div>

                {publicationsLoading ? (
                  <div className="space-y-4">
                    {[...Array(3)].map((_, i) => (
                      <div key={i} className="bg-white rounded-lg shadow-sm border border-slate-200 p-6 animate-pulse">
                        <div className="h-4 bg-slate-200 rounded w-3/4 mb-2"></div>
                        <div className="h-3 bg-slate-200 rounded w-1/2"></div>
                      </div>
                    ))}
                  </div>
                ) : userPublications.length > 0 ? (
                  <div className="space-y-4">
                    {userPublications.map(publication => (
                      <div key={publication.id} className="bg-white rounded-lg shadow-sm border border-slate-200 p-6">
                        <div className="flex items-start justify-between">
                          <div className="flex-1">
                            <h3 className="font-semibold text-slate-900 mb-2">
                              <Link to={`/publications/${publication.id}`} className="hover:text-slate-700">
                                {publication.title}
                              </Link>
                            </h3>
                            <div className="flex items-center space-x-4 text-sm text-slate-600 mb-3">
                              <span>{publication.publication_type.replace('_', ' ')}</span>
                              <span>{new Date(publication.publication_date).toLocaleDateString()}</span>
                              <span className={`px-2 py-1 rounded-full text-xs ${
                                publication.is_published ? 'bg-green-100 text-green-800' : 'bg-amber-100 text-amber-800'
                              }`}>
                                {publication.is_published ? 'Published' : 'Draft'}
                              </span>
                            </div>
                            {publication.citations && (
                              <div className="flex items-center space-x-4 text-sm">
                                <span className="text-slate-600">
                                  {publication.citations} citations
                                </span>
                                {publication.citation_index && (
                                  <span className="text-slate-600">
                                    Index: {publication.citation_index}
                                  </span>
                                )}
                              </div>
                            )}
                          </div>
                          <div className="flex space-x-2 ml-4">
                            <Link
                              to={`/publications/${publication.id}`}
                              className="btn btn-outline btn-sm"
                            >
                              View
                            </Link>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                ) : (
                  <div className="bg-white rounded-lg shadow-sm border border-slate-200 p-12 text-center">
                    <BookOpen className="w-16 h-16 text-slate-400 mx-auto mb-4" />
                    <h3 className="text-lg font-medium text-slate-900 mb-2">No publications yet</h3>
                    <p className="text-slate-600 mb-6">Start sharing your research with the academic community.</p>
                    <button
                      onClick={() => setActiveTab('upload')}
                      className="btn btn-primary"
                    >
                      <Upload className="w-4 h-4 mr-2" />
                      Upload Your First Publication
                    </button>
                  </div>
                )}
              </div>
            )}

            {activeTab === 'profile' && (
              <div className="bg-white rounded-lg shadow-sm border border-slate-200 p-6">
                <h2 className="text-xl font-semibold text-slate-900 mb-6">Profile Settings</h2>
                <div className="space-y-6">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div>
                      <label className="block text-sm font-medium text-slate-700 mb-2">Full Name</label>
                      <input
                        type="text"
                        value={user.full_name}
                        disabled
                        className="input bg-slate-50"
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-slate-700 mb-2">Email</label>
                      <input
                        type="email"
                        value={user.email}
                        disabled
                        className="input bg-slate-50"
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-slate-700 mb-2">Institution</label>
                      <input
                        type="text"
                        value={user.institution || ''}
                        disabled
                        className="input bg-slate-50"
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-slate-700 mb-2">Role</label>
                      <input
                        type="text"
                        value={user.role}
                        disabled
                        className="input bg-slate-50 capitalize"
                      />
                    </div>
                  </div>
                  <div className="pt-4 border-t border-slate-200">
                    <p className="text-sm text-slate-600">
                      Profile editing features will be available in a future update.
                    </p>
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  )
}