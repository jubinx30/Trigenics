import { useMemo, useState } from 'react'
import { ArrowRight, BookOpen, Play } from 'lucide-react'
import { useNavigate } from 'react-router-dom'
import { AnatomyIllustration } from '../../components/common/AnatomyIllustration'
import { Badge } from '../../components/common/Badge'
import { Button } from '../../components/common/Button'
import { Card } from '../../components/common/Card'
import { ProgressBar } from '../../components/common/ProgressBar'
import { SearchBar } from '../../components/common/SearchBar'
import { PageHeader } from '../../components/layout/PageHeader'
import { SectionHeader } from '../../components/layout/SectionHeader'
import { COURSE_CATEGORIES } from '../../data/courses'
import { cn } from '../../utils/cn'
import { getCoursesWithState } from '../../utils/courseStorage'

/**
 * Learning module catalogue displaying enrolled courses and all five official courses.
 */
export function ExploreCoursesPage() {
  const navigate = useNavigate()
  const [searchQuery, setSearchQuery] = useState('')
  const [selectedCategory, setSelectedCategory] = useState('All')

  const courses = useMemo(() => getCoursesWithState(), [])

  const enrolledCourses = useMemo(
    () => courses.filter((course) => course.enrolled),
    [courses],
  )

  const filteredCourses = useMemo(() => {
    const query = searchQuery.trim().toLowerCase()
    return courses.filter((course) => {
      const matchesCategory =
        selectedCategory === 'All' || course.category === selectedCategory
      const matchesQuery =
        !query ||
        course.title.toLowerCase().includes(query) ||
        course.shortDescription.toLowerCase().includes(query)
      return matchesCategory && matchesQuery
    })
  }, [courses, searchQuery, selectedCategory])

  return (
    <div className="min-h-full">
      <PageHeader
        showBrand
        title="Explore Courses"
      />

      <main className="mx-auto max-w-5xl space-y-6 px-4 py-5 sm:px-6 sm:py-7">
        {/* Search & Category Filters */}
        <section className="space-y-3">
          <SearchBar
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search distance-learning courses..."
          />

          <div className="no-scrollbar -mx-4 flex gap-2 overflow-x-auto px-4 pb-1">
            {COURSE_CATEGORIES.map((category) => {
              const active = selectedCategory === category
              return (
                <button
                  key={category}
                  type="button"
                  onClick={() => setSelectedCategory(category)}
                  className={cn(
                    'shrink-0 rounded-full px-4 py-1.5 text-xs font-semibold transition-colors cursor-pointer',
                    active
                      ? 'bg-primary text-white shadow-xs'
                      : 'bg-white text-secondary border border-[#E2E8F0] hover:text-main',
                  )}
                >
                  {category}
                </button>
              )
            })}
          </div>
        </section>

        {/* My Courses */}
        {enrolledCourses.length > 0 && (
          <section className="space-y-3">
            <SectionHeader
              title="My Courses"
              subtitle="Study your sent materials at your own pace"
            />
            <div className="grid grid-cols-2 gap-3 sm:gap-4">
              {enrolledCourses.map((course) => (
                <Card
                  key={course.id}
                  padding="none"
                  className="flex flex-col overflow-hidden"
                >
                  <div className="h-24 w-full">
                    <AnatomyIllustration
                      region={course.id}
                      className="h-full w-full"
                    />
                  </div>

                  <div className="flex flex-1 flex-col justify-between gap-2.5 p-3">
                    <div className="min-w-0">
                      <h3 className="truncate text-xs font-bold text-main sm:text-sm">
                        {course.title}
                      </h3>
                      <p className="text-[11px] text-secondary">
                        Distance Learning
                      </p>
                    </div>

                    <div className="space-y-2.5">
                      <ProgressBar
                        value={course.progress}
                        label="Progress"
                        showValue
                        size="sm"
                      />

                      <Button
                        variant="primary"
                        size="sm"
                        fullWidth
                        leftIcon={<Play className="h-3 w-3 fill-current sm:h-3.5 sm:w-3.5" />}
                        className="px-2 text-[11px] sm:px-3.5 sm:text-xs"
                        onClick={() => navigate(`/learning/${course.slug}/study`)}
                      >
                        Continue Learning
                      </Button>
                    </div>
                  </div>
                </Card>
              ))}
            </div>
          </section>
        )}

        {/* Course Catalogue */}
        <section className="space-y-3">
          <SectionHeader
            title="Distance-Learning Catalogue"
            subtitle="Five official Trigenics® Academy programs"
          />

          <div className="grid grid-cols-2 gap-3 sm:gap-4">
            {filteredCourses.map((course) => (
              <Card
                key={course.id}
                hoverable
                padding="none"
                onClick={() => navigate(`/learning/${course.slug}`)}
                className="flex flex-col overflow-hidden"
              >
                <div className="relative h-28 w-full sm:h-36">
                  <AnatomyIllustration
                    region={course.id}
                    className="h-full w-full"
                  />
                  <div className="absolute top-2.5 left-2.5 sm:top-3 sm:left-3">
                    <Badge
                      variant={course.enrolled ? 'teal' : 'neutral'}
                      size="sm"
                      dot
                      className="bg-white/95"
                    >
                      {course.status}
                    </Badge>
                  </div>
                </div>

                <div className="flex flex-1 flex-col justify-between gap-3 p-3 sm:gap-4 sm:p-4">
                  <div className="space-y-1">
                    <div className="flex items-center gap-1 text-[10px] font-semibold text-primary sm:gap-1.5 sm:text-[11px]">
                      <BookOpen className="h-3 w-3 sm:h-3.5 sm:w-3.5" />
                      <span>Distance Learning</span>
                    </div>
                    <h3 className="text-sm font-bold text-main line-clamp-2">
                      {course.title}
                    </h3>
                    {typeof course.price === 'number' && (
                      <p className="text-xs font-extrabold text-navy tabular-nums">
                        ${course.price.toLocaleString(undefined, {
                          minimumFractionDigits: 2,
                          maximumFractionDigits: 2,
                        })}
                      </p>
                    )}
                  </div>

                  <Button
                    variant="secondary"
                    size="sm"
                    fullWidth
                    rightIcon={<ArrowRight className="h-3 w-3 sm:h-3.5 sm:w-3.5" />}
                    className="px-2 text-[11px] sm:px-3.5 sm:text-xs"
                    onClick={(e) => {
                      e.stopPropagation()
                      navigate(`/learning/${course.slug}`)
                    }}
                  >
                    View Details
                  </Button>
                </div>
              </Card>
            ))}
          </div>

          {filteredCourses.length === 0 && (
            <Card className="py-10 text-center">
              <p className="text-sm font-medium text-secondary">
                No courses match &ldquo;{searchQuery}&rdquo;.
              </p>
            </Card>
          )}
        </section>
      </main>
    </div>
  )
}
