"use client"

import type React from "react"

import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { ArrowLeft } from "lucide-react"
import Link from "next/link"
import { useRouter } from "next/navigation"
import { useState } from "react"
import { toast } from "sonner"
import { apiClient } from "@/lib/api"
import { PRIMARY_DARK_BLUE, BEIGE_BACKGROUND, GREEN_ACCENT } from "@/lib/colors"

export default function NewInstructorPage() {
  const router = useRouter()
  const [formData, setFormData] = useState({
    name: "",
    title: "",
    bio: "",
    email: "",
    specializations: "",
    coursesCount: "",
    rating: "",
    studentsCount: "",
  })
  const [isSubmitting, setIsSubmitting] = useState(false)

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()

    if (isSubmitting) return

    try {
      setIsSubmitting(true)

      const payload = {
        name: formData.name.trim(),
        title: formData.title.trim(),
        bio: formData.bio.trim(),
        email: formData.email.trim(),
        specializations: formData.specializations
          .split(",")
          .map((item) => item.trim())
          .filter(Boolean),
        courses_count: Number(formData.coursesCount) || 0,
        rating: formData.rating ? Number(formData.rating) : null,
        students_count: Number(formData.studentsCount) || 0,
      }

      await apiClient.adminCreateInstructor(payload)
      toast.success("Instructor created successfully.")
      router.push("/admin/instructors")
    } catch (error: any) {
      console.error("Error creating instructor:", error)
      toast.error(error.message || "Failed to create instructor. Please try again.")
    } finally {
      setIsSubmitting(false)
    }
  }

  return (
    <div className="min-h-screen bg-background">
      {/* Header Section */}
      <section className="py-12" style={{ backgroundColor: PRIMARY_DARK_BLUE }}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center gap-4">
            <Link href="/admin/instructors">
              <Button variant="ghost" size="icon" className="text-white hover:bg-white/10">
                <ArrowLeft className="h-5 w-5" />
              </Button>
            </Link>
            <div>
              <h1 className="text-4xl md:text-5xl font-bold text-white">Add New Instructor</h1>
              <p className="text-white/80">Create a new instructor profile</p>
            </div>
          </div>
        </div>
      </section>

      {/* Form Section */}
      <section className="py-12" style={{ backgroundColor: BEIGE_BACKGROUND }}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <form onSubmit={handleSubmit}>
            <Card className="bg-white">
              <CardHeader>
                <CardTitle>Instructor Information</CardTitle>
              </CardHeader>
              <CardContent className="space-y-6">
            {/* Basic Info */}
            <div className="grid gap-4 md:grid-cols-2">
              <div className="space-y-2">
                <Label htmlFor="name">Full Name *</Label>
                <Input
                  id="name"
                  placeholder="Dr. John Smith"
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  required
                  className="bg-white"
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="email">Email Address *</Label>
                <Input
                  id="email"
                  type="email"
                  placeholder="j.smith@everest.edu"
                  value={formData.email}
                  onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                  required
                  className="bg-white"
                />
              </div>
            </div>

            <div className="space-y-2">
              <Label htmlFor="title">Professional Title *</Label>
              <Input
                id="title"
                placeholder="Professor of Business Strategy"
                value={formData.title}
                onChange={(e) => setFormData({ ...formData, title: e.target.value })}
                required
                className="bg-white"
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="bio">Biography *</Label>
              <Textarea
                id="bio"
                placeholder="Brief professional background and expertise..."
                rows={5}
                value={formData.bio}
                onChange={(e) => setFormData({ ...formData, bio: e.target.value })}
                required
                className="bg-white"
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="specializations">Specializations *</Label>
              <Input
                id="specializations"
                placeholder="Strategy, Leadership, Innovation (comma-separated)"
                value={formData.specializations}
                onChange={(e) => setFormData({ ...formData, specializations: e.target.value })}
                required
                className="bg-white"
              />
              <p className="text-sm text-muted-foreground">Enter specializations separated by commas</p>
            </div>

            <div className="grid gap-4 md:grid-cols-3">
              <div className="space-y-2">
                <Label htmlFor="coursesCount">Courses Count</Label>
                <Input
                  id="coursesCount"
                  type="number"
                  min={0}
                  value={formData.coursesCount}
                  onChange={(e) => setFormData({ ...formData, coursesCount: e.target.value })}
                  placeholder="0"
                  className="bg-white"
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="rating">Rating</Label>
                <Input
                  id="rating"
                  type="number"
                  step="0.1"
                  min="0"
                  max="5"
                  value={formData.rating}
                  onChange={(e) => setFormData({ ...formData, rating: e.target.value })}
                  placeholder="4.8"
                  className="bg-white"
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="studentsCount">Students Count</Label>
                <Input
                  id="studentsCount"
                  type="number"
                  min={0}
                  value={formData.studentsCount}
                  onChange={(e) => setFormData({ ...formData, studentsCount: e.target.value })}
                  placeholder="0"
                  className="bg-white"
                />
              </div>
            </div>

              {/* Actions */}
              <div className="flex gap-4 pt-4">
                <Button
                  type="submit"
                  disabled={isSubmitting}
                  size="lg"
                  style={{ backgroundColor: PRIMARY_DARK_BLUE, color: BEIGE_BACKGROUND }}
                  className="hover:bg-[#1a234d]"
                >
                  {isSubmitting ? "Creating..." : "Create Instructor"}
                </Button>
                <Link href="/admin/instructors">
                  <Button
                    type="button"
                    variant="outline"
                    disabled={isSubmitting}
                    size="lg"
                    style={{
                      backgroundColor: BEIGE_BACKGROUND,
                      color: PRIMARY_DARK_BLUE,
                      borderColor: PRIMARY_DARK_BLUE,
                    }}
                    className="hover:bg-white"
                  >
                    Cancel
                  </Button>
                </Link>
              </div>
            </CardContent>
          </Card>
        </form>
      </div>
    </section>
    </div>
  )
}
