"use client"

import type React from "react"

import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { fetchInstructorById } from "@/lib/instructors"
import { PRIMARY_DARK_BLUE, BEIGE_BACKGROUND, GREEN_ACCENT } from "@/lib/colors"
import { ArrowLeft } from "lucide-react"
import Link from "next/link"
import { useParams, useRouter } from "next/navigation"
import { useEffect, useState } from "react"
import { toast } from "sonner"
import { apiClient } from "@/lib/api"

export default function EditInstructorPage() {
  const params = useParams()
  const router = useRouter()
  const instructorId = params.id as string

  const [formData, setFormData] = useState({
    name: "",
    title: "",
    bio: "",
    email: "",
    specializations: "",
  })

  useEffect(() => {
    const loadInstructor = async () => {
      const numericId = Number(instructorId)
      if (Number.isNaN(numericId)) {
        toast.error("Invalid instructor identifier.")
        return
      }

      try {
        const instructor = await fetchInstructorById(numericId)
        setFormData({
          name: instructor.name,
          title: instructor.title,
          bio: instructor.bio,
          email: instructor.email,
          specializations: instructor.specializations.join(", "),
        })
      } catch (error: any) {
        console.error("Failed to load instructor:", error)
        toast.error(error?.message || "Unable to load instructor data.")
      }
    }

    loadInstructor()
  }, [instructorId])

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    const numericId = Number(instructorId)
    if (Number.isNaN(numericId)) {
      toast.error("Invalid instructor identifier.")
      return
    }

    try {
      const payload = {
        name: formData.name.trim(),
        title: formData.title.trim(),
        bio: formData.bio.trim(),
        email: formData.email.trim(),
        specializations: formData.specializations
          .split(",")
          .map((item) => item.trim())
          .filter(Boolean),
      }

      await apiClient.adminUpdateInstructor(numericId, payload)
      toast.success("Instructor updated successfully.")
      router.push("/admin/instructors")
    } catch (error: any) {
      console.error("Error updating instructor:", error)
      toast.error(error?.message || "Failed to update instructor. Please try again.")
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
              <h1 className="text-4xl md:text-5xl font-bold text-white">Edit Instructor</h1>
              <p className="text-white/80">Update instructor profile</p>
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

              {/* Actions */}
              <div className="flex gap-4 pt-4">
                <Button
                  type="submit"
                  size="lg"
                  style={{ backgroundColor: PRIMARY_DARK_BLUE, color: BEIGE_BACKGROUND }}
                  className="hover:bg-[#1a234d]"
                >
                  Save Changes
                </Button>
                <Link href="/admin/instructors">
                  <Button
                    type="button"
                    variant="outline"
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
