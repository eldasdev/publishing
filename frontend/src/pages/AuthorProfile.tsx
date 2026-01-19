import { useParams, Link } from 'react-router-dom'
import { Mail, Globe, MapPin, Calendar, BookOpen, Award } from 'lucide-react'
import PublicationCard from '../components/PublicationCard'

// Mock data - replace with actual API call
const mockAuthor = {
  id: 1,
  name: "Dr. Sarah Johnson",
  bio: "Dr. Sarah Johnson is a leading expert in healthcare informatics and digital transformation, with over 15 years of experience in both academic research and industry consulting. Her work focuses on the intersection of technology and healthcare delivery, exploring how digital innovations can improve patient outcomes and organizational efficiency. She holds a Ph.D. in Health Informatics from Harvard University and has published extensively on topics ranging from electronic health records implementation to AI-driven diagnostic systems.",
  institution: "Harvard Medical School",
  email: "sarah.johnson@harvard.edu",
  website: "https://www.sarahjohnson-research.com",
  orcid: "0000-0001-2345-6789",
  profile_image_url: "/author-profile.jpg",
  created_at: "2018-03-15",
  updated_at: "2024-01-15",
  publications_count: 47,
  citations_count: 1250,
  h_index: 18
}

const authorPublications = Array.from({ length: 6 }, (_, i) => ({
  id: i + 1,
  title: `Publication ${i + 1}: ${['Digital Health Implementation', 'AI in Diagnostics', 'Telemedicine Strategies', 'EHR Optimization', 'Patient Data Analytics', 'Healthcare Innovation'][i]} - A Comprehensive Study`,
  subtitle: `Exploring ${['implementation challenges', 'diagnostic accuracy', 'remote care delivery', 'system efficiency', 'data-driven insights', 'technological advancements'][i]} in modern healthcare`,
  abstract: `This research examines the critical aspects of ${['digital transformation', 'artificial intelligence', 'telemedicine adoption', 'electronic records', 'health analytics', 'medical innovation'][i]} and their impact on healthcare delivery.`,
  publication_type: ['article', 'case_study', 'book_chapter'][i % 3],
  access_level: i % 2 === 0 ? 'free' : 'paid',
  publication_date: `2024-${String(Math.floor(i / 2) + 1).padStart(2, '0')}-${String((i % 28) + 1).padStart(2, '0')}`,
  authors: [
    { id: 1, name: "Dr. Sarah Johnson" },
    ...(i % 3 === 0 ? [{ id: 2, name: `Co-author ${i + 1}` }] : [])
  ],
  topics: [
    { id: 1, name: "Healthcare" },
    { id: 2, name: ['Digital Health', 'AI', 'Telemedicine', 'EHR', 'Analytics', 'Innovation'][i] }
  ]
}))

export default function AuthorProfile() {
  const { id } = useParams()

  // In a real app, you'd fetch the author data based on the ID
  const author = mockAuthor

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'long'
    })
  }

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      {/* Author Header */}
      <div className="bg-white rounded-lg shadow-sm border border-slate-200 p-8 mb-8">
        <div className="flex flex-col md:flex-row gap-8">
          {/* Profile Image */}
          <div className="flex-shrink-0">
            {author.profile_image_url ? (
              <img
                src={author.profile_image_url}
                alt={author.name}
                className="w-32 h-32 rounded-full object-cover border-4 border-slate-100"
              />
            ) : (
              <div className="w-32 h-32 rounded-full bg-slate-200 flex items-center justify-center">
                <span className="text-4xl font-bold text-slate-600">
                  {author.name.split(' ').map(n => n[0]).join('')}
                </span>
              </div>
            )}
          </div>

          {/* Author Info */}
          <div className="flex-1">
            <h1 className="text-3xl font-bold text-slate-900 mb-2">{author.name}</h1>
            <p className="text-lg text-slate-600 mb-4">{author.institution}</p>

            {/* Stats */}
            <div className="flex flex-wrap gap-6 mb-6">
              <div className="text-center">
                <div className="text-2xl font-bold text-slate-900">{author.publications_count}</div>
                <div className="text-sm text-slate-600">Publications</div>
              </div>
              <div className="text-center">
                <div className="text-2xl font-bold text-slate-900">{author.citations_count.toLocaleString()}</div>
                <div className="text-sm text-slate-600">Total Citations</div>
              </div>
              <div className="text-center">
                <div className="text-2xl font-bold text-slate-900">{author.h_index}</div>
                <div className="text-sm text-slate-600">H-Index</div>
              </div>
              <div className="text-center">
                <div className="text-2xl font-bold text-slate-900">
                  {(author.citations_count / author.publications_count).toFixed(1)}
                </div>
                <div className="text-sm text-slate-600">Avg Citations</div>
              </div>
            </div>

            {/* Contact Info */}
            <div className="flex flex-wrap gap-4">
              {author.email && (
                <a
                  href={`mailto:${author.email}`}
                  className="inline-flex items-center space-x-2 text-slate-600 hover:text-slate-900"
                >
                  <Mail className="w-4 h-4" />
                  <span>{author.email}</span>
                </a>
              )}
              {author.website && (
                <a
                  href={author.website}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center space-x-2 text-slate-600 hover:text-slate-900"
                >
                  <Globe className="w-4 h-4" />
                  <span>Website</span>
                </a>
              )}
              {author.orcid && (
                <a
                  href={`https://orcid.org/${author.orcid}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center space-x-2 text-slate-600 hover:text-slate-900"
                >
                  <Award className="w-4 h-4" />
                  <span>ORCID: {author.orcid}</span>
                </a>
              )}
            </div>
          </div>
        </div>

        {/* Bio */}
        <div className="mt-8 pt-8 border-t border-slate-200">
          <h2 className="text-xl font-semibold text-slate-900 mb-4">Biography</h2>
          <p className="text-slate-700 leading-relaxed">{author.bio}</p>
        </div>
      </div>

      {/* Publications Section */}
      <div>
        <div className="flex items-center justify-between mb-6">
          <h2 className="text-2xl font-bold text-slate-900">Publications by {author.name.split(' ')[0]}</h2>
          <Link
            to={`/publications?author=${author.id}`}
            className="text-slate-600 hover:text-slate-900 font-medium"
          >
            View all publications →
          </Link>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {authorPublications.map(publication => (
            <PublicationCard key={publication.id} publication={publication} />
          ))}
        </div>

        {/* Load More */}
        <div className="text-center mt-8">
          <Link
            to={`/publications?author=${author.id}`}
            className="btn btn-outline"
          >
            View All {author.publications_count} Publications
          </Link>
        </div>
      </div>

      {/* Additional Info */}
      <div className="mt-12 grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="bg-white rounded-lg shadow-sm border border-slate-200 p-6">
          <h3 className="font-semibold text-slate-900 mb-2">Research Interests</h3>
          <ul className="space-y-1 text-sm text-slate-600">
            <li>• Healthcare Informatics</li>
            <li>• Digital Health Implementation</li>
            <li>• AI in Medical Diagnostics</li>
            <li>• Telemedicine Systems</li>
            <li>• Patient Data Analytics</li>
          </ul>
        </div>

        <div className="bg-white rounded-lg shadow-sm border border-slate-200 p-6">
          <h3 className="font-semibold text-slate-900 mb-2">Affiliations</h3>
          <ul className="space-y-1 text-sm text-slate-600">
            <li>• Harvard Medical School</li>
            <li>• American Medical Informatics Association</li>
            <li>• Healthcare Information Systems Society</li>
          </ul>
        </div>

        <div className="bg-white rounded-lg shadow-sm border border-slate-200 p-6">
          <h3 className="font-semibold text-slate-900 mb-2">Member Since</h3>
          <div className="flex items-center space-x-2 text-sm text-slate-600">
            <Calendar className="w-4 h-4" />
            <span>{formatDate(author.created_at)}</span>
          </div>
        </div>
      </div>
    </div>
  )
}