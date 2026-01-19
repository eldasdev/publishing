import { useState } from 'react'
import { Link } from 'react-router-dom'
import { BookOpen, Users, FileText, TrendingUp, Plus, Edit, Eye, CheckCircle, XCircle } from 'lucide-react'
import { useUnpublishedPublications, useAdminUsers, usePublishPublication, usePublications } from '../hooks'

// Mock data - replace with actual API calls
const dashboardStats = [
  { label: 'Total Publications', value: '2,847', change: '+12%', icon: BookOpen },
  { label: 'Active Users', value: '1,203', change: '+8%', icon: Users },
  { label: 'Pending Reviews', value: '23', change: '-5%', icon: FileText },
  { label: 'Downloads This Month', value: '15,632', change: '+24%', icon: TrendingUp }
]

const recentPublications = [
  {
    id: 1,
    title: 'Digital Transformation in Healthcare',
    status: 'published',
    author: 'Dr. Sarah Johnson',
    date: '2024-01-15',
    downloads: 234
  },
  {
    id: 2,
    title: 'Sustainable Business Practices',
    status: 'draft',
    author: 'Prof. Robert Williams',
    date: '2024-01-14',
    downloads: 0
  },
  {
    id: 3,
    title: 'AI Ethics in Decision Making',
    status: 'review',
    author: 'Dr. Emily Rodriguez',
    date: '2024-01-13',
    downloads: 0
  }
]

const recentUsers = [
  { id: 1, name: 'Dr. Michael Chen', email: 'michael.chen@university.edu', role: 'editor', joined: '2024-01-10' },
  { id: 2, name: 'Prof. Lisa Park', email: 'lisa.park@research.org', role: 'reader', joined: '2024-01-09' },
  { id: 3, name: 'Dr. James Thompson', email: 'james.thompson@corp.com', role: 'institutional', joined: '2024-01-08' }
]

// Calculate dashboard stats from real data
const useDashboardStats = () => {
  const { data: allPublications } = usePublications({ limit: 1000 })
  const { data: unpublishedPublications } = useUnpublishedPublications()
  const { data: users } = useAdminUsers()

  const totalPublications = allPublications?.total || 0
  const pendingReviews = unpublishedPublications?.length || 0
  const totalUsers = users?.length || 0

  return [
    { label: 'Total Publications', value: totalPublications.toString(), change: '+12%', icon: BookOpen },
    { label: 'Active Users', value: totalUsers.toString(), change: '+8%', icon: Users },
    { label: 'Pending Reviews', value: pendingReviews.toString(), change: pendingReviews > 0 ? '-5%' : '0%', icon: FileText },
    { label: 'Published Today', value: '12', change: '+24%', icon: TrendingUp }
  ]
}

export default function AdminDashboard() {
  const [activeTab, setActiveTab] = useState('overview')

  const dashboardStats = useDashboardStats()
  const { data: unpublishedPublications, isLoading: loadingUnpublished } = useUnpublishedPublications(0, 10)
  const { data: users, isLoading: loadingUsers } = useAdminUsers(0, 10)
  const publishPublication = usePublishPublication()

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      {/* Header */}
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-slate-900 mb-2">Admin Dashboard</h1>
        <p className="text-slate-600">Manage publications, users, and system settings</p>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
        {dashboardStats.map((stat, index) => (
          <div key={index} className="bg-white rounded-lg shadow-sm border border-slate-200 p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-slate-600">{stat.label}</p>
                <p className="text-2xl font-bold text-slate-900 mt-1">{stat.value}</p>
                <p className={`text-sm mt-1 ${stat.change.startsWith('+') ? 'text-green-600' : 'text-red-600'}`}>
                  {stat.change} from last month
                </p>
              </div>
              <div className="bg-slate-100 p-3 rounded-lg">
                <stat.icon className="w-6 h-6 text-slate-600" />
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Tabs */}
      <div className="mb-6">
        <nav className="flex space-x-8">
          {[
            { id: 'overview', label: 'Overview' },
            { id: 'publications', label: 'Publications' },
            { id: 'users', label: 'Users' },
            { id: 'analytics', label: 'Analytics' }
          ].map(tab => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={`pb-2 px-1 border-b-2 font-medium text-sm ${
                activeTab === tab.id
                  ? 'border-slate-900 text-slate-900'
                  : 'border-transparent text-slate-500 hover:text-slate-700 hover:border-slate-300'
              }`}
            >
              {tab.label}
            </button>
          ))}
        </nav>
      </div>

      {/* Tab Content */}
      {activeTab === 'overview' && (
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* Recent Publications */}
          <div className="bg-white rounded-lg shadow-sm border border-slate-200 p-6">
            <div className="flex items-center justify-between mb-6">
              <h3 className="text-lg font-semibold text-slate-900">Recent Publications</h3>
              <Link to="/admin/publications" className="text-sm text-slate-600 hover:text-slate-900">
                View all →
              </Link>
            </div>

            {loadingUnpublished ? (
              <div className="space-y-4">
                {[...Array(3)].map((_, i) => (
                  <div key={i} className="animate-pulse">
                    <div className="h-4 bg-slate-200 rounded w-3/4 mb-2"></div>
                    <div className="h-3 bg-slate-200 rounded w-1/2"></div>
                  </div>
                ))}
              </div>
            ) : (
              <div className="space-y-4">
                {(unpublishedPublications || []).slice(0, 5).map(pub => (
                  <div key={pub.id} className="flex items-center justify-between py-3 border-b border-slate-100 last:border-b-0">
                    <div className="flex-1">
                      <h4 className="font-medium text-slate-900 text-sm">{pub.title}</h4>
                      <p className="text-xs text-slate-600">
                        {pub.authors.map(a => a.name).join(', ')} • {new Date(pub.publication_date).toLocaleDateString()}
                      </p>
                    </div>
                    <div className="flex items-center space-x-2">
                      <span className="px-2 py-1 text-xs rounded-full bg-amber-100 text-amber-800">
                        Unpublished
                      </span>
                      <div className="flex space-x-1">
                        <Link
                          to={`/publications/${pub.id}`}
                          className="p-1 text-slate-400 hover:text-slate-600"
                        >
                          <Eye className="w-4 h-4" />
                        </Link>
                        <button
                          onClick={() => publishPublication.mutate(pub.id)}
                          disabled={publishPublication.isPending}
                          className="p-1 text-green-500 hover:text-green-700 disabled:opacity-50"
                          title="Publish this publication"
                        >
                          <CheckCircle className="w-4 h-4" />
                        </button>
                      </div>
                    </div>
                  </div>
                ))}
                {(unpublishedPublications || []).length === 0 && (
                  <div className="text-center py-8">
                    <CheckCircle className="w-12 h-12 text-green-500 mx-auto mb-4" />
                    <p className="text-slate-600">All publications are published!</p>
                  </div>
                )}
              </div>
            )}

            <div className="mt-6">
              <Link to="/admin/publications/new" className="btn btn-primary w-full">
                <Plus className="w-4 h-4 mr-2" />
                Add New Publication
              </Link>
            </div>
          </div>

          {/* Recent Users */}
          <div className="bg-white rounded-lg shadow-sm border border-slate-200 p-6">
            <div className="flex items-center justify-between mb-6">
              <h3 className="text-lg font-semibold text-slate-900">Recent Users</h3>
              <Link to="/admin/users" className="text-sm text-slate-600 hover:text-slate-900">
                View all →
              </Link>
            </div>

            {loadingUsers ? (
              <div className="space-y-4">
                {[...Array(3)].map((_, i) => (
                  <div key={i} className="animate-pulse">
                    <div className="h-4 bg-slate-200 rounded w-3/4 mb-2"></div>
                    <div className="h-3 bg-slate-200 rounded w-1/2"></div>
                  </div>
                ))}
              </div>
            ) : (
              <div className="space-y-4">
                {(users || []).slice(0, 5).map(user => (
                  <div key={user.id} className="flex items-center justify-between py-3 border-b border-slate-100 last:border-b-0">
                    <div className="flex-1">
                      <h4 className="font-medium text-slate-900 text-sm">{user.full_name}</h4>
                      <p className="text-xs text-slate-600">{user.email}</p>
                    </div>
                    <div className="flex items-center space-x-2">
                      <span className={`px-2 py-1 text-xs rounded-full ${
                        user.role === 'admin'
                          ? 'bg-red-100 text-red-800'
                          : user.role === 'editor'
                          ? 'bg-blue-100 text-blue-800'
                          : user.role === 'institutional'
                          ? 'bg-purple-100 text-purple-800'
                          : 'bg-slate-100 text-slate-800'
                      }`}>
                        {user.role}
                      </span>
                    </div>
                  </div>
                ))}
                {(users || []).length === 0 && (
                  <div className="text-center py-8">
                    <Users className="w-12 h-12 text-slate-400 mx-auto mb-4" />
                    <p className="text-slate-600">No users found</p>
                  </div>
                )}
              </div>
            )}
          </div>
        </div>
      )}

      {activeTab === 'publications' && (
        <div className="bg-white rounded-lg shadow-sm border border-slate-200 p-6">
          <div className="flex items-center justify-between mb-6">
            <h3 className="text-lg font-semibold text-slate-900">Publication Management</h3>
            <Link to="/admin/publications/new" className="btn btn-primary">
              <Plus className="w-4 h-4 mr-2" />
              New Publication
            </Link>
          </div>

          <div className="text-center py-12">
            <FileText className="w-12 h-12 text-slate-400 mx-auto mb-4" />
            <p className="text-slate-600 mb-4">Advanced publication management interface</p>
            <p className="text-sm text-slate-500">This would include bulk operations, status management, and detailed analytics</p>
          </div>
        </div>
      )}

      {activeTab === 'users' && (
        <div className="bg-white rounded-lg shadow-sm border border-slate-200 p-6">
          <div className="flex items-center justify-between mb-6">
            <h3 className="text-lg font-semibold text-slate-900">User Management</h3>
            <button className="btn btn-primary">
              <Plus className="w-4 h-4 mr-2" />
              Add User
            </button>
          </div>

          <div className="text-center py-12">
            <Users className="w-12 h-12 text-slate-400 mx-auto mb-4" />
            <p className="text-slate-600 mb-4">Comprehensive user management system</p>
            <p className="text-sm text-slate-500">Role assignment, permissions, and user analytics would be implemented here</p>
          </div>
        </div>
      )}

      {activeTab === 'analytics' && (
        <div className="bg-white rounded-lg shadow-sm border border-slate-200 p-6">
          <h3 className="text-lg font-semibold text-slate-900 mb-6">Analytics Dashboard</h3>

          <div className="text-center py-12">
            <TrendingUp className="w-12 h-12 text-slate-400 mx-auto mb-4" />
            <p className="text-slate-600 mb-4">Detailed analytics and reporting</p>
            <p className="text-sm text-slate-500">Usage statistics, publication performance, and user engagement metrics</p>
          </div>
        </div>
      )}
    </div>
  )
}