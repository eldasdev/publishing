import { TrendingUp, Award } from 'lucide-react'

interface CitationBadgeProps {
  citations: number
  citationIndex?: number
  showIndex?: boolean
  size?: 'sm' | 'md' | 'lg'
}

export default function CitationBadge({
  citations,
  citationIndex,
  showIndex = false,
  size = 'md'
}: CitationBadgeProps) {
  const getCitationLevel = (citations: number) => {
    if (citations >= 100) return { level: 'high', color: 'text-red-600 bg-red-50 border-red-200' }
    if (citations >= 50) return { level: 'medium', color: 'text-amber-600 bg-amber-50 border-amber-200' }
    if (citations >= 10) return { level: 'low', color: 'text-blue-600 bg-blue-50 border-blue-200' }
    return { level: 'minimal', color: 'text-slate-600 bg-slate-50 border-slate-200' }
  }

  const level = getCitationLevel(citations)
  const sizeClasses = {
    sm: 'px-2 py-1 text-xs',
    md: 'px-3 py-1.5 text-sm',
    lg: 'px-4 py-2 text-base'
  }

  return (
    <div className={`inline-flex items-center space-x-2 rounded-full border ${level.color} ${sizeClasses[size]}`}>
      {citations >= 50 ? (
        <Award className="w-3 h-3" />
      ) : (
        <TrendingUp className="w-3 h-3" />
      )}
      <span className="font-medium">
        {citations} {citations === 1 ? 'citation' : 'citations'}
      </span>
      {showIndex && citationIndex && (
        <span className="text-slate-500">
          (Index: {citationIndex})
        </span>
      )}
    </div>
  )
}