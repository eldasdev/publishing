import { Link } from 'react-router-dom'
import { ArrowRight, BookOpen, Users, Award, TrendingUp } from 'lucide-react'
import PublicationCard from '../components/PublicationCard'

// Mock data - replace with actual API calls
const featuredPublications = [
  {
    id: 1,
    title: "Digital Transformation in Healthcare: A Comprehensive Analysis",
    subtitle: "Examining the impact of technology on patient care and organizational efficiency",
    abstract: "This comprehensive study explores how digital technologies are reshaping healthcare delivery, from electronic health records to AI-driven diagnostics.",
    publication_type: "article",
    access_level: "free",
    publication_date: "2024-01-15",
    authors: [{ id: 1, name: "Dr. Sarah Johnson" }, { id: 2, name: "Dr. Michael Chen" }],
    topics: [
      { id: 1, name: "Healthcare" },
      { id: 2, name: "Digital Transformation" },
      { id: 3, name: "Technology" }
    ]
  },
  {
    id: 2,
    title: "Sustainable Business Practices: Case Studies from Fortune 500 Companies",
    subtitle: "Real-world examples of corporate sustainability initiatives",
    publication_type: "case_study",
    access_level: "paid",
    publication_date: "2024-01-10",
    authors: [{ id: 3, name: "Prof. Robert Williams" }],
    topics: [
      { id: 4, name: "Sustainability" },
      { id: 5, name: "Corporate Strategy" }
    ]
  },
  {
    id: 3,
    title: "The Future of Work: Remote Collaboration and Productivity",
    publication_type: "book",
    access_level: "paid",
    publication_date: "2024-01-05",
    authors: [{ id: 4, name: "Dr. Emily Rodriguez" }, { id: 5, name: "Dr. James Thompson" }],
    topics: [
      { id: 6, name: "Remote Work" },
      { id: 7, name: "Productivity" },
      { id: 8, name: "Management" }
    ]
  }
]

const stats = [
  { label: "Publications", value: "2,847", icon: BookOpen },
  { label: "Authors", value: "1,203", icon: Users },
  { label: "Institutions", value: "487", icon: Award },
  { label: "Downloads", value: "156K", icon: TrendingUp }
]

export default function Home() {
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
              <Link to="/register" className="btn btn-outline text-lg px-8 py-3">
                Join Our Community
              </Link>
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

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mb-12">
            {featuredPublications.map(publication => (
              <PublicationCard key={publication.id} publication={publication} showAbstract />
            ))}
          </div>

          <div className="text-center">
            <Link to="/publications" className="btn btn-outline text-lg px-8 py-3">
              View All Publications
              <ArrowRight className="w-5 h-5 ml-2" />
            </Link>
          </div>
        </div>
      </section>

      {/* Categories Section */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-slate-900 mb-4">Explore by Category</h2>
            <p className="text-lg text-slate-600">
              Find publications in your area of interest
            </p>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            {[
              { name: "Business Strategy", count: 342, color: "bg-blue-50 text-blue-700" },
              { name: "Healthcare", count: 198, color: "bg-green-50 text-green-700" },
              { name: "Technology", count: 267, color: "bg-purple-50 text-purple-700" },
              { name: "Education", count: 156, color: "bg-orange-50 text-orange-700" },
              { name: "Finance", count: 234, color: "bg-red-50 text-red-700" },
              { name: "Marketing", count: 189, color: "bg-pink-50 text-pink-700" },
              { name: "Leadership", count: 145, color: "bg-indigo-50 text-indigo-700" },
              { name: "Innovation", count: 98, color: "bg-teal-50 text-teal-700" }
            ].map(category => (
              <Link
                key={category.name}
                to={`/publications?topic=${category.name.toLowerCase().replace(' ', '-')}`}
                className={`p-6 rounded-lg border border-slate-200 hover:border-slate-300 hover:shadow-md transition-all duration-200 ${category.color}`}
              >
                <h3 className="font-semibold text-lg mb-2">{category.name}</h3>
                <p className="text-sm opacity-75">{category.count} publications</p>
              </Link>
            ))}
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
            <Link to="/institutional" className="btn btn-outline border-white text-white hover:bg-white hover:text-slate-900 text-lg px-8 py-3">
              Institutional Access
            </Link>
          </div>
        </div>
      </section>
    </div>
  )
}