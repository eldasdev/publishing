import { useState } from 'react'
import { useCreatePublication, useAuthors, useCollections } from '../hooks'
import { Upload, X, FileText, BookOpen, GraduationCap, Users, Tag } from 'lucide-react'

interface PublicationUploadFormProps {
  onSuccess?: () => void
}

export default function PublicationUploadForm({ onSuccess }: PublicationUploadFormProps) {
  const [formData, setFormData] = useState({
    title: '',
    subtitle: '',
    abstract: '',
    content: '',
    publication_type: 'article' as 'article' | 'case_study' | 'book' | 'book_chapter' | 'teaching_note',
    access_level: 'free' as 'free' | 'paid' | 'institutional',
    doi: '',
    isbn: '',
    publication_date: new Date().toISOString().split('T')[0],
    pages: '',
    word_count: '',
    pdf_url: '',
    cover_image_url: '',
    collection_id: '',
    author_ids: [] as number[],
    topic_ids: [] as number[],
    is_published: false,
    featured: false
  })

  const [selectedTopics, setSelectedTopics] = useState<string[]>([])
  const [errors, setErrors] = useState<Record<string, string>>({})

  const createPublication = useCreatePublication()
  const { data: authorsData } = useAuthors(0, 100)
  const { data: collectionsData } = useCollections(0, 100)

  const authors = authorsData || []
  const collections = collectionsData || []

  // Mock topics for now - in real app, this would come from API
  const availableTopics = [
    { id: 1, name: 'Healthcare' },
    { id: 2, name: 'Digital Transformation' },
    { id: 3, name: 'Artificial Intelligence' },
    { id: 4, name: 'Sustainability' },
    { id: 5, name: 'Business Strategy' },
    { id: 6, name: 'Telemedicine' },
    { id: 7, name: 'Ethics' },
    { id: 8, name: 'Innovation' },
    { id: 9, name: 'Education' },
    { id: 10, name: 'Finance' }
  ]

  const publicationTypes = [
    { value: 'article', label: 'Article', icon: FileText },
    { value: 'case_study', label: 'Case Study', icon: BookOpen },
    { value: 'book', label: 'Book', icon: BookOpen },
    { value: 'book_chapter', label: 'Book Chapter', icon: FileText },
    { value: 'teaching_note', label: 'Teaching Note', icon: GraduationCap }
  ]

  const accessLevels = [
    { value: 'free', label: 'Free Access', description: 'Available to all users' },
    { value: 'paid', label: 'Paid Access', description: 'Requires subscription or purchase' },
    { value: 'institutional', label: 'Institutional Access', description: 'Requires institutional license' }
  ]

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value } = e.target
    setFormData(prev => ({ ...prev, [name]: value }))

    // Clear error for this field
    if (errors[name]) {
      setErrors(prev => ({ ...prev, [name]: '' }))
    }
  }

  const handleCheckboxChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, checked } = e.target
    setFormData(prev => ({ ...prev, [name]: checked }))
  }

  const handleTopicToggle = (topicId: number) => {
    setFormData(prev => ({
      ...prev,
      topic_ids: prev.topic_ids.includes(topicId)
        ? prev.topic_ids.filter(id => id !== topicId)
        : [...prev.topic_ids, topicId]
    }))
  }

  const handleAuthorToggle = (authorId: number) => {
    setFormData(prev => ({
      ...prev,
      author_ids: prev.author_ids.includes(authorId)
        ? prev.author_ids.filter(id => id !== authorId)
        : [...prev.author_ids, authorId]
    }))
  }

  const validateForm = () => {
    const newErrors: Record<string, string> = {}

    if (!formData.title.trim()) {
      newErrors.title = 'Title is required'
    }

    if (!formData.abstract.trim()) {
      newErrors.abstract = 'Abstract is required'
    }

    if (!formData.publication_date) {
      newErrors.publication_date = 'Publication date is required'
    }

    if (formData.author_ids.length === 0) {
      newErrors.authors = 'At least one author must be selected'
    }

    if (formData.topic_ids.length === 0) {
      newErrors.topics = 'At least one topic must be selected'
    }

    setErrors(newErrors)
    return Object.keys(newErrors).length === 0
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()

    if (!validateForm()) {
      return
    }

    try {
      const publicationData = {
        ...formData,
        pages: formData.pages ? parseInt(formData.pages) : undefined,
        word_count: formData.word_count ? parseInt(formData.word_count) : undefined,
        collection_id: formData.collection_id ? parseInt(formData.collection_id) : undefined,
        doi: formData.doi || undefined,
        isbn: formData.isbn || undefined,
        pdf_url: formData.pdf_url || undefined,
        cover_image_url: formData.cover_image_url || undefined
      }

      await createPublication.mutateAsync(publicationData)

      // Reset form
      setFormData({
        title: '',
        subtitle: '',
        abstract: '',
        content: '',
        publication_type: 'article',
        access_level: 'free',
        doi: '',
        isbn: '',
        publication_date: new Date().toISOString().split('T')[0],
        pages: '',
        word_count: '',
        pdf_url: '',
        cover_image_url: '',
        collection_id: '',
        author_ids: [],
        topic_ids: [],
        is_published: false,
        featured: false
      })

      setSelectedTopics([])
      setErrors({})

      if (onSuccess) {
        onSuccess()
      }

      alert('Publication uploaded successfully!')
    } catch (error) {
      console.error('Upload failed:', error)
      alert('Failed to upload publication. Please try again.')
    }
  }

  const selectedType = publicationTypes.find(type => type.value === formData.publication_type)

  return (
    <form onSubmit={handleSubmit} className="space-y-6">
      {/* Basic Information */}
      <div className="space-y-4">
        <h3 className="text-lg font-semibold text-slate-900">Basic Information</h3>

        <div>
          <label className="block text-sm font-medium text-slate-700 mb-2">
            Publication Type *
          </label>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
            {publicationTypes.map(type => (
              <label
                key={type.value}
                className={`flex items-center space-x-3 p-3 border rounded-lg cursor-pointer hover:bg-slate-50 ${
                  formData.publication_type === type.value
                    ? 'border-slate-900 bg-slate-50'
                    : 'border-slate-300'
                }`}
              >
                <input
                  type="radio"
                  name="publication_type"
                  value={type.value}
                  checked={formData.publication_type === type.value}
                  onChange={handleInputChange}
                  className="text-slate-900 focus:ring-slate-500"
                />
                <type.icon className="w-5 h-5 text-slate-600" />
                <span className="text-sm font-medium">{type.label}</span>
              </label>
            ))}
          </div>
        </div>

        <div>
          <label htmlFor="title" className="block text-sm font-medium text-slate-700 mb-2">
            Title *
          </label>
          <input
            type="text"
            id="title"
            name="title"
            value={formData.title}
            onChange={handleInputChange}
            className={`input ${errors.title ? 'border-red-300' : ''}`}
            placeholder="Enter publication title"
            required
          />
          {errors.title && <p className="mt-1 text-sm text-red-600">{errors.title}</p>}
        </div>

        <div>
          <label htmlFor="subtitle" className="block text-sm font-medium text-slate-700 mb-2">
            Subtitle
          </label>
          <input
            type="text"
            id="subtitle"
            name="subtitle"
            value={formData.subtitle}
            onChange={handleInputChange}
            className="input"
            placeholder="Enter publication subtitle (optional)"
          />
        </div>

        <div>
          <label htmlFor="abstract" className="block text-sm font-medium text-slate-700 mb-2">
            Abstract *
          </label>
          <textarea
            id="abstract"
            name="abstract"
            value={formData.abstract}
            onChange={handleInputChange}
            rows={4}
            className={`input ${errors.abstract ? 'border-red-300' : ''}`}
            placeholder="Provide a detailed abstract of your publication"
            required
          />
          {errors.abstract && <p className="mt-1 text-sm text-red-600">{errors.abstract}</p>}
        </div>

        <div>
          <label htmlFor="content" className="block text-sm font-medium text-slate-700 mb-2">
            Full Content
          </label>
          <textarea
            id="content"
            name="content"
            value={formData.content}
            onChange={handleInputChange}
            rows={8}
            className="input"
            placeholder="Enter the full publication content (optional - can be uploaded as PDF instead)"
          />
        </div>
      </div>

      {/* Publication Details */}
      <div className="space-y-4">
        <h3 className="text-lg font-semibold text-slate-900">Publication Details</h3>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div>
            <label htmlFor="publication_date" className="block text-sm font-medium text-slate-700 mb-2">
              Publication Date *
            </label>
            <input
              type="date"
              id="publication_date"
              name="publication_date"
              value={formData.publication_date}
              onChange={handleInputChange}
              className={`input ${errors.publication_date ? 'border-red-300' : ''}`}
              required
            />
            {errors.publication_date && <p className="mt-1 text-sm text-red-600">{errors.publication_date}</p>}
          </div>

          <div>
            <label htmlFor="access_level" className="block text-sm font-medium text-slate-700 mb-2">
              Access Level *
            </label>
            <select
              id="access_level"
              name="access_level"
              value={formData.access_level}
              onChange={handleInputChange}
              className="input"
            >
              {accessLevels.map(level => (
                <option key={level.value} value={level.value}>
                  {level.label}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label htmlFor="pages" className="block text-sm font-medium text-slate-700 mb-2">
              Number of Pages
            </label>
            <input
              type="number"
              id="pages"
              name="pages"
              value={formData.pages}
              onChange={handleInputChange}
              className="input"
              placeholder="e.g., 25"
              min="1"
            />
          </div>

          <div>
            <label htmlFor="word_count" className="block text-sm font-medium text-slate-700 mb-2">
              Word Count
            </label>
            <input
              type="number"
              id="word_count"
              name="word_count"
              value={formData.word_count}
              onChange={handleInputChange}
              className="input"
              placeholder="e.g., 8500"
              min="1"
            />
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div>
            <label htmlFor="doi" className="block text-sm font-medium text-slate-700 mb-2">
              DOI
            </label>
            <input
              type="text"
              id="doi"
              name="doi"
              value={formData.doi}
              onChange={handleInputChange}
              className="input"
              placeholder="e.g., 10.1234/abcd.2024.001"
            />
          </div>

          <div>
            <label htmlFor="isbn" className="block text-sm font-medium text-slate-700 mb-2">
              ISBN
            </label>
            <input
              type="text"
              id="isbn"
              name="isbn"
              value={formData.isbn}
              onChange={handleInputChange}
              className="input"
              placeholder="e.g., 978-0-123456-78-9"
            />
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div>
            <label htmlFor="pdf_url" className="block text-sm font-medium text-slate-700 mb-2">
              PDF URL
            </label>
            <input
              type="url"
              id="pdf_url"
              name="pdf_url"
              value={formData.pdf_url}
              onChange={handleInputChange}
              className="input"
              placeholder="https://example.com/publication.pdf"
            />
          </div>

          <div>
            <label htmlFor="cover_image_url" className="block text-sm font-medium text-slate-700 mb-2">
              Cover Image URL
            </label>
            <input
              type="url"
              id="cover_image_url"
              name="cover_image_url"
              value={formData.cover_image_url}
              onChange={handleInputChange}
              className="input"
              placeholder="https://example.com/cover.jpg"
            />
          </div>
        </div>
      </div>

      {/* Authors */}
      <div className="space-y-4">
        <h3 className="text-lg font-semibold text-slate-900">Authors *</h3>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
          {authors.map(author => (
            <label
              key={author.id}
              className={`flex items-center space-x-3 p-3 border rounded-lg cursor-pointer hover:bg-slate-50 ${
                formData.author_ids.includes(author.id)
                  ? 'border-slate-900 bg-slate-50'
                  : 'border-slate-300'
              }`}
            >
              <input
                type="checkbox"
                checked={formData.author_ids.includes(author.id)}
                onChange={() => handleAuthorToggle(author.id)}
                className="text-slate-900 focus:ring-slate-500"
              />
              <div className="flex-1">
                <div className="font-medium text-slate-900">{author.name}</div>
                <div className="text-sm text-slate-600">{author.institution}</div>
              </div>
            </label>
          ))}
        </div>
        {errors.authors && <p className="text-sm text-red-600">{errors.authors}</p>}
      </div>

      {/* Topics */}
      <div className="space-y-4">
        <h3 className="text-lg font-semibold text-slate-900">Topics *</h3>
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-3">
          {availableTopics.map(topic => (
            <label
              key={topic.id}
              className={`flex items-center space-x-2 p-3 border rounded-lg cursor-pointer hover:bg-slate-50 ${
                formData.topic_ids.includes(topic.id)
                  ? 'border-slate-900 bg-slate-50'
                  : 'border-slate-300'
              }`}
            >
              <input
                type="checkbox"
                checked={formData.topic_ids.includes(topic.id)}
                onChange={() => handleTopicToggle(topic.id)}
                className="text-slate-900 focus:ring-slate-500"
              />
              <Tag className="w-4 h-4 text-slate-600" />
              <span className="text-sm font-medium">{topic.name}</span>
            </label>
          ))}
        </div>
        {errors.topics && <p className="text-sm text-red-600">{errors.topics}</p>}
      </div>

      {/* Collection */}
      <div className="space-y-4">
        <h3 className="text-lg font-semibold text-slate-900">Collection (Optional)</h3>
        <select
          id="collection_id"
          name="collection_id"
          value={formData.collection_id}
          onChange={handleInputChange}
          className="input max-w-md"
        >
          <option value="">Select a collection (optional)</option>
          {collections.map(collection => (
            <option key={collection.id} value={collection.id}>
              {collection.title}
            </option>
          ))}
        </select>
      </div>

      {/* Publishing Options */}
      <div className="space-y-4">
        <h3 className="text-lg font-semibold text-slate-900">Publishing Options</h3>

        <div className="space-y-3">
          <label className="flex items-center space-x-3">
            <input
              type="checkbox"
              name="is_published"
              checked={formData.is_published}
              onChange={handleCheckboxChange}
              className="text-slate-900 focus:ring-slate-500"
            />
            <div>
              <div className="font-medium text-slate-900">Publish immediately</div>
              <div className="text-sm text-slate-600">Make this publication visible to all users</div>
            </div>
          </label>

          <label className="flex items-center space-x-3">
            <input
              type="checkbox"
              name="featured"
              checked={formData.featured}
              onChange={handleCheckboxChange}
              className="text-slate-900 focus:ring-slate-500"
            />
            <div>
              <div className="font-medium text-slate-900">Feature this publication</div>
              <div className="text-sm text-slate-600">Highlight this publication on the homepage</div>
            </div>
          </label>
        </div>
      </div>

      {/* Submit Button */}
      <div className="pt-6 border-t border-slate-200">
        <button
          type="submit"
          disabled={createPublication.isPending}
          className="btn btn-primary w-full disabled:opacity-50 disabled:cursor-not-allowed"
        >
          {createPublication.isPending ? (
            <>
              <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-white mr-2"></div>
              Uploading Publication...
            </>
          ) : (
            <>
              <Upload className="w-4 h-4 mr-2" />
              Upload Publication
            </>
          )}
        </button>
      </div>
    </form>
  )
}