"use client"

import { Card } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Clock, Play } from "lucide-react"

const enrolledCourses = [
  {
    id: 1,
    title: "Strategic Leadership Foundations",
    track: "Senior Executive",
    progress: 65,
    dueDate: "Dec 15, 2024",
    lessons: { completed: 8, total: 12 },
    image: "/business-strategy.jpg",
  },
  {
    id: 2,
    title: "Digital Marketing Specialist",
    track: "Micro Credentials",
    progress: 42,
    dueDate: "Jan 10, 2025",
    lessons: { completed: 5, total: 12 },
    image: "/digital-marketing.jpg",
  },
]

export default function EnrolledCourses() {
  return (
    <div className="grid gap-6">
      {enrolledCourses.map((course) => (
        <Card key={course.id} className="overflow-hidden hover:shadow-lg transition-shadow">
          <div className="flex flex-col md:flex-row">
            {/* Course Image */}
            <img
              src={course.image || "/placeholder.svg"}
              alt={course.title}
              className="w-full md:w-48 h-48 object-cover"
            />

            {/* Course Info */}
            <div className="flex-1 p-6 flex flex-col justify-between">
              <div>
                <div className="flex items-start justify-between mb-3">
                  <div>
                    <p className="text-sm text-accent font-medium">{course.track}</p>
                    <h3 className="text-xl font-bold text-foreground">{course.title}</h3>
                  </div>
                </div>

                {/* Progress Bar */}
                <div className="mb-4">
                  <div className="flex items-center justify-between mb-2">
                    <p className="text-sm text-muted-foreground">
                      Progress: {course.lessons.completed}/{course.lessons.total} lessons
                    </p>
                    <p className="text-sm font-medium text-foreground">{course.progress}%</p>
                  </div>
                  <div className="w-full bg-secondary rounded-full h-2">
                    <div
                      className="bg-primary h-2 rounded-full transition-all"
                      style={{ width: `${course.progress}%` }}
                    />
                  </div>
                </div>

                {/* Due Date */}
                <div className="flex items-center gap-2 text-muted-foreground text-sm">
                  <Clock size={16} />
                  <span>Due: {course.dueDate}</span>
                </div>
              </div>

              {/* Action Buttons */}
              <div className="flex gap-3 mt-6">
                <Button className="flex-1 gap-2">
                  <Play size={16} />
                  Continue Learning
                </Button>
                <Button variant="outline" className="flex-1 bg-transparent">
                  View Details
                </Button>
              </div>
            </div>
          </div>
        </Card>
      ))}
    </div>
  )
}
