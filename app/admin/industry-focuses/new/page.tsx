"use client"

import type React from "react"

import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { ArrowLeft } from "lucide-react"
import Link from "next/link"
import { useRouter } from "next/navigation"
import { useState } from "react"
import { toast } from "sonner"
import { apiClient } from "@/lib/api"
import { PRIMARY_DARK_BLUE, BEIGE_BACKGROUND, GREEN_ACCENT } from "@/lib/colors"

const iconOptions = [
  { value: "Heart", label: "Heart" },
  { value: "Building2", label: "Building" },
  { value: "Zap", label: "Energy/Zap" },
  { value: "Rocket", label: "Rocket" },
]

export default function NewIndustryFocusPage() {
  const router = useRouter()
  const [formData, setFormData] = useState({
    key: "",
    name: "",
    description: "",
    icon_name: "",
  })
  const [isSubmitting, setIsSubmitting] = useState(false)

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()

    if (isSubmitting) return

    try {
      setIsSubmitting(true)

      const payload = {
        key: formData.key.trim().toLowerCase().replace(/\s+/g, "-"),
        name: formData.name.trim(),
        description: formData.description.trim() || undefined,
        icon_name: formData.icon_name || undefined,
      }

      await apiClient.adminCreateIndustryFocus(payload)
      toast.success("Industry focus created successfully!")
      router.push("/admin/industry-focuses")
    } catch (error: any) {
      console.error("Error creating industry focus:", error)
      toast.error(error.message || "Failed to create industry focus. Please try again.")
    } finally {
      setIsSubmitting(false)
    }
  }

  return (
    <div className="min-h-screen bg-background" style={{ backgroundColor: BEIGE_BACKGROUND }}>
      {/* Header Section */}
      <section className="py-12" style={{ backgroundColor: PRIMARY_DARK_BLUE }}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center gap-4">
            <Link href="/admin/industry-focuses">
              <Button variant="ghost" size="icon" className="text-white hover:bg-white/10">
                <ArrowLeft className="h-5 w-5" />
              </Button>
            </Link>
            <div>
              <h1 className="text-4xl md:text-5xl font-bold text-white">Add New Industry Focus</h1>
              <p className="text-white/80">Create a new industry focus category</p>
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
                <CardTitle>Industry Focus Information</CardTitle>
              </CardHeader>
              <CardContent className="space-y-6">
                <div className="space-y-2">
                  <Label htmlFor="key">Key *</Label>
                  <Input
                    id="key"
                    placeholder="healthcare"
                    value={formData.key}
                    onChange={(e) => setFormData({ ...formData, key: e.target.value })}
                    required
                    className="bg-white"
                  />
                  <p className="text-xs text-muted-foreground">
                    Unique identifier (lowercase, no spaces, e.g., "healthcare", "financial-services")
                  </p>
                </div>

                <div className="space-y-2">
                  <Label htmlFor="name">Name *</Label>
                  <Input
                    id="name"
                    placeholder="Healthcare"
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    required
                    className="bg-white"
                  />
                  <p className="text-xs text-muted-foreground">Display name for the industry focus</p>
                </div>

                <div className="space-y-2">
                  <Label htmlFor="description">Description</Label>
                  <Textarea
                    id="description"
                    placeholder="Description of this industry focus..."
                    rows={4}
                    value={formData.description}
                    onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                    className="bg-white"
                  />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="icon_name">Icon Name</Label>
                  <div className="flex gap-2">
                    <Select 
                      value={formData.icon_name || undefined} 
                      onValueChange={(value) => setFormData({ ...formData, icon_name: value })}
                    >
                      <SelectTrigger className="bg-white flex-1">
                        <SelectValue placeholder="Select an icon (optional)" />
                      </SelectTrigger>
                      <SelectContent>
                        {iconOptions.map((option) => (
                          <SelectItem key={option.value} value={option.value}>
                            {option.label}
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                    {formData.icon_name && (
                      <Button
                        type="button"
                        variant="outline"
                        size="icon"
                        onClick={() => setFormData({ ...formData, icon_name: "" })}
                        className="bg-white"
                      >
                        ×
                      </Button>
                    )}
                  </div>
                  <p className="text-xs text-muted-foreground">Icon to display for this industry focus (optional)</p>
                </div>

                <div className="flex gap-4 pt-4">
                  <Button
                    type="button"
                    variant="outline"
                    onClick={() => router.push("/admin/industry-focuses")}
                    style={{ backgroundColor: BEIGE_BACKGROUND, color: PRIMARY_DARK_BLUE, borderColor: PRIMARY_DARK_BLUE }}
                  >
                    Cancel
                  </Button>
                  <Button type="submit" disabled={isSubmitting} style={{ backgroundColor: PRIMARY_DARK_BLUE, color: BEIGE_BACKGROUND }}>
                    {isSubmitting ? "Creating..." : "Create Industry Focus"}
                  </Button>
                </div>
              </CardContent>
            </Card>
          </form>
        </div>
      </section>
    </div>
  )
}

