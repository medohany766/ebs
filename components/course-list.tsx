"use client"

import { useState } from "react"
import { Card } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Clock, DollarSign } from "lucide-react"
import { courseDatabase, filterCourses, type Track, type Seniority } from "@/lib/courses"
import { PRIMARY_DARK_BLUE, BEIGE_BACKGROUND, GREEN_ACCENT } from "@/lib/colors"
import CourseFilter from "@/components/course-filter"
import ApplyModal from "@/components/apply-modal"

interface CourseListProps {
  track?: Track
}

export default function CourseList({ track }: CourseListProps) {
  const [selectedSeniority, setSelectedSeniority] = useState<Seniority | undefined>(undefined)
  const [isApplyModalOpen, setIsApplyModalOpen] = useState(false)
  const [selectedCourse, setSelectedCourse] = useState<{ id: string; title: string } | null>(null)

  const filteredCourses = filterCourses(courseDatabase, track, selectedSeniority)

  const handleApplyClick = (courseId: string, courseTitle: string) => {
    setSelectedCourse({ id: courseId, title: courseTitle })
    setIsApplyModalOpen(true)
  }

  return (
    <div>
      <CourseFilter
        onTrackChange={() => {}}
        onSeniorityChange={setSelectedSeniority}
        selectedSeniority={selectedSeniority}
      />

      {filteredCourses.length > 0 ? (
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredCourses.map((course) => (
            <Card key={course.id} className="p-6 flex flex-col hover:shadow-lg transition-shadow">
              <div className="mb-4">
                <span className="inline-block text-xs font-medium bg-primary/10 text-primary px-2 py-1 rounded mb-2">
                  {course.seniority}
                </span>
                <h3 className="font-bold text-foreground mb-2">{course.title}</h3>
                <p className="text-sm text-muted-foreground">{course.instructor}</p>
              </div>

              <div className="space-y-2 mb-6 text-sm text-muted-foreground">
                <div className="flex items-center gap-2">
                  <Clock size={16} />
                  <span>{course.duration}</span>
                </div>
                <div className="flex items-center gap-2">
                  <DollarSign size={16} />
                  <span>${course.price.toLocaleString()}</span>
                </div>
              </div>

              <Button className="w-full mt-auto" onClick={() => handleApplyClick(course.id, course.title)}>
                Apply Now
              </Button>
            </Card>
          ))}
        </div>
      ) : (
        <Card className="p-12 text-center">
          <p className="text-muted-foreground">
            No courses found matching your filters. Try adjusting your experience level selection.
          </p>
        </Card>
      )}

      <p className="text-sm text-muted-foreground mt-4">
        Showing {filteredCourses.length} of {courseDatabase.filter((c) => !track || c.track === track).length} courses
      </p>

      {selectedCourse && (
        <ApplyModal
          isOpen={isApplyModalOpen}
          onClose={() => {
            setIsApplyModalOpen(false)
            setSelectedCourse(null)
          }}
          courseName={selectedCourse.title}
          courseId={selectedCourse.id}
        />
      )}
    </div>
  )
}
