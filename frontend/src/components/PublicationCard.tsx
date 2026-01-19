import { Link } from 'react-router-dom'
import { Calendar, User, FileText, BookOpen } from 'lucide-react'
import CitationBadge from './CitationBadge'

interface Author {
  id: number
  name: string
}

interface Topic {
  id: number
  name: string
}

interface Publication {
  id: number
  title: string
  subtitle?: string
  abstract?: string
  publication_type: string
  access_level: string
  publication_date: string
  authors: Author[]
  topics: Topic[]
  cover_image_url?: string
  citations?: number
  citation_index?: number
}

interface PublicationCardProps {
  publication: Publication
  showAbstract?: boolean
}

export default function PublicationCard({ publication, showAbstract = false }: PublicationCardProps) {
  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'long',
      day: 'numeric'
    })
  }

  const getTypeIcon = (type: string) => {
    switch (type) {
      case 'article':
        return <FileText className="w-4 h-4" />
      case 'book':
        return <BookOpen className="w-4 h-4" />
      default:
        return <FileText className="w-4 h-4" />
    }
  }


  return (
    <article className="card hover:shadow-md transition-shadow duration-200">
      {publication.cover_image_url && (
        <div className="mb-4">
          <img
            src={publication.cover_image_url}
            alt={publication.title}
            className="w-full h-48 object-cover rounded-md"
          />
        </div>
      )}

      <div className="flex items-start justify-between mb-2">
        <div className="flex items-center space-x-2 text-sm text-slate-500">
          {getTypeIcon(publication.publication_type)}
          <span className="capitalize">{publication.publication_type.replace('_', ' ')}</span>
        </div>
        <span className={`px-2 py-1 text-xs rounded-full ${
          publication.access_level === 'free'
            ? 'bg-green-100 text-green-800'
            : 'bg-amber-100 text-amber-800'
        }`}>
          {publication.access_level}
        </span>
      </div>

      <h3 className="text-lg font-semibold text-slate-900 mb-2 leading-tight">
        <Link
          to={`/publications/${publication.id}`}
          className="hover:text-slate-700 transition-colors"
        >
          {publication.title}
        </Link>
      </h3>

      {publication.subtitle && (
        <p className="text-slate-600 mb-3">{publication.subtitle}</p>
      )}

      {showAbstract && publication.abstract && (
        <p className="text-slate-700 text-sm mb-4 line-clamp-3">
          {publication.abstract}
        </p>
      )}

      <div className="flex items-center text-sm text-slate-500 mb-2">
        <User className="w-4 h-4 mr-1" />
        <span>
          {publication.authors.map(author => author.name).join(', ')}
        </span>
      </div>

      <div className="flex items-center text-sm text-slate-500 mb-3">
        <Calendar className="w-4 h-4 mr-1" />
        <span>{formatDate(publication.publication_date)}</span>
      </div>

      {publication.citations !== undefined && (
        <div className="mb-3">
          <CitationBadge
            citations={publication.citations}
            citationIndex={publication.citation_index}
            showIndex={!!publication.citation_index}
            size="sm"
          />
        </div>
      )}

      {publication.topics.length > 0 && (
        <div className="flex flex-wrap gap-1">
          {publication.topics.slice(0, 3).map(topic => (
            <span
              key={topic.id}
              className="px-2 py-1 bg-slate-100 text-slate-700 text-xs rounded-full"
            >
              {topic.name}
            </span>
          ))}
          {publication.topics.length > 3 && (
            <span className="text-xs text-slate-500">
              +{publication.topics.length - 3} more
            </span>
          )}
        </div>
      )}
    </article>
  )
}