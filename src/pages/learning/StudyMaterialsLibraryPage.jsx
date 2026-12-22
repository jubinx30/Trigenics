import { useMemo, useState } from 'react'
import {
  Bookmark,
  BookOpen,
  Download,
  FileText,
  Film,
  Info,
  Layers,
} from 'lucide-react'
import { useNavigate, useParams } from 'react-router-dom'
import { Badge } from '../../components/common/Badge'
import { Button } from '../../components/common/Button'
import { Card } from '../../components/common/Card'
import { SearchBar } from '../../components/common/SearchBar'
import { PageHeader } from '../../components/layout/PageHeader'
import { cn } from '../../utils/cn'
import { getCourseWithState } from '../../utils/courseStorage'
import { downloadSampleResource } from '../../utils/downloadSampleFile'
import { getCourseProgressSummary } from '../../utils/studyStorage'

const RESOURCE_FILTERS = ['All', 'PDF', 'Document', 'Video', 'Reference']

function getTypeIcon(type) {
  switch (type) {
    case 'PDF':
      return FileText
    case 'Video':
      return Film
    case 'Reference':
      return Layers
    case 'Document':
    default:
      return BookOpen
  }
}

/**
 * Study materials library displaying PDFs, documents, videos, and reference guides.
 */
export function StudyMaterialsLibraryPage() {
  const { courseId } = useParams()
  const navigate = useNavigate()

  const [searchQuery, setSearchQuery] = useState('')
  const [selectedType, setSelectedType] = useState('All')
  const [downloadedIds, setDownloadedIds] = useState(() => new Set())

  const course = useMemo(() => getCourseWithState(courseId), [courseId])
  const summary = useMemo(
    () => getCourseProgressSummary(courseId),
    [courseId],
  )

  const filteredResources = useMemo(() => {
    const query = searchQuery.trim().toLowerCase()
    return summary.resources.filter((res) => {
      const matchesType = selectedType === 'All' || res.type === selectedType
      const matchesQuery =
        !query ||
        res.title.toLowerCase().includes(query) ||
        res.summary.toLowerCase().includes(query)
      return matchesType && matchesQuery
    })
  }, [searchQuery, selectedType, summary.resources])

  const handleOpen = (resource) => {
    if (resource.type === 'Video') {
      navigate(`/learning/${courseId}/resources/${resource.id}`)
    } else {
      navigate(`/learning/${courseId}/reader/${resource.id}`)
    }
  }

  const handleDownload = (resource) => {
    downloadSampleResource(resource)
    setDownloadedIds((prev) => new Set(prev).add(resource.id))
  }

  return (
    <div className="min-h-full">
      <PageHeader
        title="Study Materials"
        subtitle={course ? `${course.title} · Self-paced library` : 'Library'}
        showBack
      />

      <main className="mx-auto max-w-5xl space-y-5 px-4 py-5 sm:px-6 sm:py-7">
        <SearchBar
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
          placeholder="Search PDFs, documents, videos, or guides..."
        />

        <div className="no-scrollbar -mx-4 flex gap-2 overflow-x-auto px-4 pb-1">
          {RESOURCE_FILTERS.map((type) => {
            const active = selectedType === type
            return (
              <button
                key={type}
                type="button"
                onClick={() => setSelectedType(type)}
                className={cn(
                  'shrink-0 rounded-full px-4 py-1.5 text-xs font-semibold transition-colors cursor-pointer',
                  active
                    ? 'bg-primary text-white shadow-xs'
                    : 'bg-white text-secondary border border-[#E2E8F0] hover:text-main',
                )}
              >
                {type}
              </button>
            )
          })}
        </div>

        <div className="space-y-3">
          {filteredResources.map((resource) => {
            const Icon = getTypeIcon(resource.type)
            const isCompleted = summary.completedSet.has(resource.id)
            const isBookmarked = summary.bookmarkedSet.has(resource.id)

            return (
              <Card key={resource.id} className="space-y-3.5">
                <div className="flex items-start justify-between gap-3">
                  <div className="flex items-start gap-3 min-w-0">
                    <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-light-blue text-primary">
                      <Icon className="h-5 w-5" />
                    </div>
                    <div className="min-w-0 space-y-1">
                      <div className="flex flex-wrap items-center gap-2">
                        <Badge variant="primary" size="sm">
                          {resource.type}
                        </Badge>
                        {resource.fileSize && (
                          <span className="text-[11px] font-medium text-secondary">
                            {resource.fileSize}
                          </span>
                        )}
                        {isBookmarked && (
                          <Bookmark className="h-3.5 w-3.5 fill-primary text-primary" />
                        )}
                      </div>
                      <h2 className="text-sm font-bold text-main sm:text-base">
                        {resource.title}
                      </h2>
                      <p className="text-xs leading-relaxed text-secondary">
                        {resource.summary}
                      </p>
                    </div>
                  </div>

                  <Badge
                    variant={isCompleted ? 'success' : 'neutral'}
                    size="sm"
                    dot
                    className="shrink-0"
                  >
                    {isCompleted ? 'Completed' : 'Not Started'}
                  </Badge>
                </div>

                <div className="flex flex-wrap items-center gap-2">
                  <Button
                    variant="primary"
                    size="sm"
                    onClick={() => handleOpen(resource)}
                  >
                    Open
                  </Button>
                  <Button
                    variant="secondary"
                    size="sm"
                    leftIcon={<Download className="h-3.5 w-3.5" />}
                    onClick={() => handleDownload(resource)}
                  >
                    {downloadedIds.has(resource.id) ? 'Downloaded' : 'Download'}
                  </Button>
                  <Button
                    variant="ghost"
                    size="sm"
                    leftIcon={<Info className="h-3.5 w-3.5" />}
                    onClick={() =>
                      navigate(`/learning/${courseId}/resources/${resource.id}`)
                    }
                  >
                    Details
                  </Button>
                </div>
              </Card>
            )
          })}

          {filteredResources.length === 0 && (
            <Card className="py-10 text-center">
              <p className="text-sm font-medium text-secondary">
                No study materials match your current filter.
              </p>
            </Card>
          )}
        </div>
      </main>
    </div>
  )
}
