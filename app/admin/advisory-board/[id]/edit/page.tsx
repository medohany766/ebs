"use client"

import type React from "react"

import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { ArrowLeft } from "lucide-react"
import Link from "next/link"
import { useRouter, useParams } from "next/navigation"
import { useState, useEffect } from "react"
import { toast } from "sonner"
import { apiClient } from "@/lib/api"
import { PRIMARY_DARK_BLUE, BEIGE_BACKGROUND, GREEN_ACCENT } from "@/lib/colors"
import { Skeleton } from "@/components/ui/skeleton"

export default function EditAdvisoryBoardMemberPage() {
  const router = useRouter()
  const params = useParams()
  const id = Number(params.id)

  const [formData, setFormData] = useState({
    name: "",
    title: "",
    company: "",
    image: "",
    bio: "",
  })
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [isLoading, setIsLoading] = useState(true)

  useEffect(() => {
    const fetchMember = async () => {
      try {
        setIsLoading(true)
        const member = await apiClient.adminGetAdvisoryBoardMember(id)
        setFormData({
          name: member.name || "",
          title: member.title || "",
          company: member.company || "",
          image: member.image || "",
          bio: member.bio || "",
        })
      } catch (error: any) {
        console.error("Error fetching advisory board member:", error)
        toast.error("Failed to load advisory board member. Please try again.")
        router.push("/admin/advisory-board")
      } finally {
        setIsLoading(false)
      }
    }

    if (id) {
      fetchMember()
    }
  }, [id, router])

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()

    if (isSubmitting) return

    try {
      setIsSubmitting(true)

      const payload = {
        name: formData.name.trim(),
        title: formData.title.trim(),
        company: formData.company.trim(),
        image: formData.image.trim() || undefined,
        bio: formData.bio.trim() || undefined,
      }

      await apiClient.adminUpdateAdvisoryBoardMember(id, payload)
      toast.success("Advisory board member updated successfully.")
      router.push("/admin/advisory-board")
    } catch (error: any) {
      console.error("Error updating advisory board member:", error)
      toast.error(error.message || "Failed to update advisory board member. Please try again.")
    } finally {
      setIsSubmitting(false)
    }
  }

  if (isLoading) {
    return (
      <div className="min-h-screen bg-background">
        <section className="py-12" style={{ backgroundColor: PRIMARY_DARK_BLUE }}>
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <Skeleton className="h-12 w-64 bg-white/20" />
          </div>
        </section>
        <section className="py-12" style={{ backgroundColor: BEIGE_BACKGROUND }}>
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <Card className="bg-white">
              <CardContent className="p-6 space-y-6">
                <Skeleton className="h-10 w-full" />
                <Skeleton className="h-10 w-full" />
                <Skeleton className="h-32 w-full" />
              </CardContent>
            </Card>
          </div>
        </section>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-background">
      {/* Header Section */}
      <section className="py-12" style={{ backgroundColor: PRIMARY_DARK_BLUE }}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center gap-4">
            <Link href="/admin/advisory-board">
              <Button variant="ghost" size="icon" className="text-white hover:bg-white/10">
                <ArrowLeft className="h-5 w-5" />
              </Button>
            </Link>
            <div>
              <h1 className="text-4xl md:text-5xl font-bold text-white">Edit Advisory Board Member</h1>
              <p className="text-white/80">Update advisory board member profile</p>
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
                <CardTitle>Member Information</CardTitle>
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
                    <Label htmlFor="title">Title *</Label>
                    <Input
                      id="title"
                      placeholder="Board Member"
                      value={formData.title}
                      onChange={(e) => setFormData({ ...formData, title: e.target.value })}
                      required
                      className="bg-white"
                    />
                  </div>
                </div>

                <div className="space-y-2">
                  <Label htmlFor="company">Company *</Label>
                  <Input
                    id="company"
                    placeholder="Global Enterprises Inc."
                    value={formData.company}
                    onChange={(e) => setFormData({ ...formData, company: e.target.value })}
                    required
                    className="bg-white"
                  />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="image">Image (Initials)</Label>
                  <Input
                    id="image"
                    placeholder="JS (leave empty to auto-generate from name)"
                    value={formData.image}
                    onChange={(e) => setFormData({ ...formData, image: e.target.value })}
                    className="bg-white"
                  />
                  <p className="text-sm text-muted-foreground">Enter initials (e.g., "JS") or leave empty to auto-generate from name</p>
                </div>

                <div className="space-y-2">
                  <Label htmlFor="bio">Biography (Optional)</Label>
                  <Textarea
                    id="bio"
                    placeholder="Brief professional background and expertise..."
                    rows={5}
                    value={formData.bio}
                    onChange={(e) => setFormData({ ...formData, bio: e.target.value })}
                    className="bg-white"
                  />
                </div>

                {/* Actions */}
                <div className="flex gap-4 pt-4">
                  <Button
                    type="submit"
                    disabled={isSubmitting}
                    size="lg"
                    style={{ backgroundColor: PRIMARY_DARK_BLUE, color: BEIGE_BACKGROUND }}
                    className="hover:opacity-90"
                  >
                    {isSubmitting ? "Saving..." : "Save Changes"}
                  </Button>
                  <Link href="/admin/advisory-board">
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

