import { useParams, Link } from 'react-router-dom'
import { Calendar, User, Download, ExternalLink, Share2, Bookmark, FileText, Tag } from 'lucide-react'

// Mock data - replace with actual API call
const mockPublication = {
  id: 1,
  title: "Digital Transformation in Healthcare: A Comprehensive Analysis",
  subtitle: "Examining the impact of technology on patient care and organizational efficiency",
  abstract: "This comprehensive study explores how digital technologies are reshaping healthcare delivery, from electronic health records to AI-driven diagnostics. The research examines implementation strategies, challenges faced by healthcare organizations, and measurable outcomes in patient care quality and operational efficiency.",
  content: `
    <h2>Introduction</h2>
    <p>The healthcare industry stands at the forefront of digital transformation, with technology increasingly becoming a cornerstone of medical practice and healthcare administration. This comprehensive analysis examines the multifaceted impact of digital technologies on healthcare delivery systems worldwide.</p>

    <h2>Electronic Health Records (EHR) Implementation</h2>
    <p>The transition from paper-based to electronic health records represents one of the most significant changes in healthcare documentation. Our study of 150 healthcare facilities reveals that successful EHR implementation can reduce administrative costs by up to 30% while improving patient safety through better medication tracking and allergy documentation.</p>

    <h2>AI-Driven Diagnostics</h2>
    <p>Artificial intelligence applications in medical imaging and diagnostic processes are revolutionizing early disease detection. Machine learning algorithms have demonstrated accuracy rates exceeding 95% in identifying conditions such as diabetic retinopathy and certain cancers, often outperforming human specialists in specific diagnostic tasks.</p>

    <h2>Telemedicine and Remote Care</h2>
    <p>The COVID-19 pandemic accelerated the adoption of telemedicine platforms, with usage increasing by over 3000% in many regions. Our research indicates that telemedicine not only improves access to care in rural and underserved areas but also reduces hospital readmission rates by providing continuous post-discharge monitoring.</p>

    <h2>Implementation Challenges</h2>
    <p>Despite clear benefits, digital transformation in healthcare faces significant hurdles. Data privacy concerns, interoperability issues between different systems, and the need for extensive staff training represent the most common barriers to successful implementation. Our case studies highlight strategies that have proven effective in overcoming these challenges.</p>

    <h2>Future Outlook</h2>
    <p>The future of healthcare will be increasingly digital, with emerging technologies like blockchain for secure health data management and IoT devices for continuous health monitoring playing central roles. Organizations that successfully navigate the current transformation will be better positioned to leverage these future innovations.</p>
  `,
  publication_type: "article",
  access_level: "free",
  doi: "10.1234/abcd.2024.001",
  publication_date: "2024-01-15",
  pages: 24,
  word_count: 8500,
  pdf_url: "/sample-publication.pdf",
  cover_image_url: "/sample-cover.jpg",
  is_published: true,
  featured: true,
  citations: 127,
  citation_index: 4.2,
  authors: [
    { id: 1, name: "Dr. Sarah Johnson", bio: "Healthcare informatics specialist with 15 years of experience", institution: "Harvard Medical School" },
    { id: 2, name: "Dr. Michael Chen", bio: "Digital health researcher and consultant", institution: "Stanford University" }
  ],
  topics: [
    { id: 1, name: "Healthcare" },
    { id: 2, name: "Digital Transformation" },
    { id: 3, name: "Technology" },
    { id: 4, name: "Medical Informatics" }
  ],
  collection: {
    id: 1,
    title: "Digital Health Innovation Series",
    slug: "digital-health-innovation"
  }
}

const relatedPublications = [
  {
    id: 2,
    title: "AI Ethics in Healthcare Decision Making",
    authors: [{ name: "Dr. Emily Rodriguez" }],
    publication_type: "article",
    publication_date: "2024-01-10",
    citations: 89,
    citation_index: 3.8
  },
  {
    id: 3,
    title: "Telemedicine Implementation Strategies",
    authors: [{ name: "Prof. James Thompson" }],
    publication_type: "case_study",
    publication_date: "2024-01-08",
    citations: 67,
    citation_index: 3.5
  },
  {
    id: 4,
    title: "Digital Health Policy and Regulation",
    authors: [{ name: "Dr. Lisa Park" }],
    publication_type: "article",
    publication_date: "2024-01-05",
    citations: 45,
    citation_index: 3.2
  }
]

export default function PublicationDetail() {
  const { id } = useParams()

  // In a real app, you'd fetch the publication data based on the ID
  const publication = mockPublication

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'long',
      day: 'numeric'
    })
  }

  const handleShare = async () => {
    const url = window.location.href
    const title = publication.title

    if (navigator.share) {
      // Use Web Share API if available (mobile)
      try {
        await navigator.share({
          title: title,
          url: url
        })
      } catch (error) {
        console.log('Error sharing:', error)
      }
    } else {
      // Fallback to clipboard
      try {
        await navigator.clipboard.writeText(url)
        alert('Link copied to clipboard!')
      } catch (error) {
        console.log('Error copying to clipboard:', error)
        // Fallback for older browsers
        const textArea = document.createElement('textarea')
        textArea.value = url
        document.body.appendChild(textArea)
        textArea.select()
        document.execCommand('copy')
        document.body.removeChild(textArea)
        alert('Link copied to clipboard!')
      }
    }
  }

  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      {/* Breadcrumb */}
      <nav className="mb-6">
        <ol className="flex items-center space-x-2 text-sm text-slate-600">
          <li><Link to="/" className="hover:text-slate-900">Home</Link></li>
          <li>/</li>
          <li><Link to="/publications" className="hover:text-slate-900">Publications</Link></li>
          <li>/</li>
          <li className="text-slate-900 font-medium">{publication.title.slice(0, 50)}...</li>
        </ol>
      </nav>

      {/* Header */}
      <header className="mb-8">
        <div className="flex items-start justify-between mb-4">
          <div className="flex items-center space-x-2 text-sm text-slate-500 mb-2">
            <FileText className="w-4 h-4" />
            <span className="capitalize">{publication.publication_type.replace('_', ' ')}</span>
            <span className={`px-2 py-1 text-xs rounded-full ${
              publication.access_level === 'free'
                ? 'bg-green-100 text-green-800'
                : 'bg-amber-100 text-amber-800'
            }`}>
              {publication.access_level}
            </span>
          </div>
          <div className="flex items-center space-x-2">
            <button className="p-2 text-slate-600 hover:text-slate-900">
              <Share2 className="w-4 h-4" onClick={handleShare} />
            </button>
            <button className="p-2 text-slate-600 hover:text-slate-900">
              <Bookmark className="w-4 h-4" />
            </button>
          </div>
        </div>

        <h1 className="text-3xl md:text-4xl font-bold text-slate-900 mb-4 leading-tight">
          {publication.title}
        </h1>

        {publication.subtitle && (
          <p className="text-xl text-slate-600 mb-6">{publication.subtitle}</p>
        )}

        {/* Authors */}
        <div className="flex items-center space-x-2 mb-4">
          <User className="w-5 h-5 text-slate-500" />
          <div className="flex flex-wrap gap-2">
            {publication.authors.map((author, index) => (
              <span key={author.id}>
                <Link
                  to={`/authors/${author.id}`}
                  className="text-slate-900 hover:text-slate-700 font-medium"
                >
                  {author.name}
                </Link>
                {index < publication.authors.length - 1 && <span className="text-slate-500">, </span>}
              </span>
            ))}
          </div>
        </div>

        {/* Publication Info */}
        <div className="flex flex-wrap items-center gap-4 text-sm text-slate-600 mb-6">
          <div className="flex items-center space-x-1">
            <Calendar className="w-4 h-4" />
            <span>{formatDate(publication.publication_date)}</span>
          </div>
          {publication.pages && <span>{publication.pages} pages</span>}
          {publication.word_count && <span>{publication.word_count.toLocaleString()} words</span>}
          {publication.doi && <span>DOI: {publication.doi}</span>}
          {publication.citations && (
            <div className="flex items-center space-x-1">
              <TrendingUp className="w-4 h-4" />
              <span>{publication.citations} citations</span>
            </div>
          )}
          {publication.citation_index && (
            <div className="bg-slate-100 text-slate-700 px-2 py-1 rounded text-xs font-medium">
              Citation Index: {publication.citation_index}
            </div>
          )}
        </div>

        {/* Topics */}
        <div className="flex flex-wrap gap-2 mb-6">
          {publication.topics.map(topic => (
            <Link
              key={topic.id}
              to={`/publications?topic=${topic.id}`}
              className="inline-flex items-center space-x-1 px-3 py-1 bg-slate-100 text-slate-700 text-sm rounded-full hover:bg-slate-200 transition-colors"
            >
              <Tag className="w-3 h-3" />
              <span>{topic.name}</span>
            </Link>
          ))}
        </div>

        {/* Collection */}
        {publication.collection && (
          <div className="mb-6">
            <span className="text-sm text-slate-600">Part of: </span>
            <Link
              to={`/collections/${publication.collection.id}`}
              className="text-slate-900 hover:text-slate-700 font-medium"
            >
              {publication.collection.title}
            </Link>
          </div>
        )}
      </header>

      {/* Abstract */}
      <section className="mb-8">
        <h2 className="text-2xl font-bold text-slate-900 mb-4">Abstract</h2>
        <p className="text-slate-700 leading-relaxed">{publication.abstract}</p>
      </section>

      {/* Actions */}
      <div className="flex flex-col sm:flex-row gap-4 mb-8 p-6 bg-slate-50 rounded-lg">
        <div className="flex-1">
          <h3 className="font-semibold text-slate-900 mb-2">Access this publication</h3>
          <p className="text-slate-600 text-sm">
            {publication.access_level === 'free'
              ? 'This publication is available for free download.'
              : 'This publication requires a subscription or purchase.'
            }
          </p>
        </div>
        <div className="flex flex-col sm:flex-row gap-3">
          <button className="btn btn-primary">
            <Download className="w-4 h-4 mr-2" />
            Download PDF
          </button>
          <button className="btn btn-outline">
            <ExternalLink className="w-4 h-4 mr-2" />
            View Online
          </button>
        </div>
      </div>

      {/* Content */}
      <article className="prose prose-slate max-w-none mb-12">
        <div dangerouslySetInnerHTML={{ __html: publication.content }} />
      </article>

      {/* Citation */}
      <section className="mb-12 p-6 bg-slate-50 rounded-lg">
        <h3 className="text-lg font-semibold text-slate-900 mb-3">How to Cite</h3>
        <div className="font-mono text-sm text-slate-700 bg-white p-4 rounded border">
          {publication.authors.map(author => author.name).join(', ')}.
          ({new Date(publication.publication_date).getFullYear()}).
          {publication.title}.
          {publication.doi && ` doi:${publication.doi}`}
        </div>
      </section>

      {/* Related Publications */}
      <section>
        <h3 className="text-2xl font-bold text-slate-900 mb-6">Related Publications</h3>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {relatedPublications.map(pub => (
            <div key={pub.id} className="border border-slate-200 rounded-lg p-4 hover:shadow-md transition-shadow">
              <h4 className="font-semibold text-slate-900 mb-2">
                <Link to={`/publications/${pub.id}`} className="hover:text-slate-700">
                  {pub.title}
                </Link>
              </h4>
              <div className="text-sm text-slate-600 mb-2">
                {pub.authors.map(author => author.name).join(', ')}
              </div>
              <div className="flex items-center justify-between text-xs text-slate-500">
                <span className="capitalize">{pub.publication_type.replace('_', ' ')}</span>
                <span>{formatDate(pub.publication_date)}</span>
              </div>
            </div>
          ))}
        </div>
      </section>
    </div>
  )
}