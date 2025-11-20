"use client"

import { useEffect, useMemo, useState } from "react"
import Link from "next/link"
import { Building2, Heart, Zap, Rocket, Pencil, Search, Plus, Trash2, BookOpen } from "lucide-react"
import { toast } from "sonner"

import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Badge } from "@/components/ui/badge"
import { Skeleton } from "@/components/ui/skeleton"
import { apiClient } from "@/lib/api"
import { PRIMARY_DARK_BLUE, BEIGE_BACKGROUND, GREEN_ACCENT } from "@/lib/colors"

interface IndustryFocus {
  id: number
  key: string
  name: string
  description: string | null
  icon_name: string | null
  courses_count: number
  created_at: string
  updated_at: string
}

const iconMap: Record<string, any> = {
  healthcare: Heart,
  financial: Building2,
  energy: Zap,
  smes: Rocket,
}

export default function IndustryFocusesPage() {
  const [industryFocuses, setIndustryFocuses] = useState<IndustryFocus[]>([])
  const [isLoading, setIsLoading] = useState(true)
  const [searchQuery, setSearchQuery] = useState("")

  useEffect(() => {
    const fetchIndustryFocuses = async () => {
      try {
        setIsLoading(true)
        const data = await apiClient.adminGetIndustryFocuses()
        setIndustryFocuses(data)
      } catch (error: any) {
        console.error("Error fetching industry focuses:", error)
        toast.error("Failed to load industry focuses. Please refresh the page.")
      } finally {
        setIsLoading(false)
      }
    }

    fetchIndustryFocuses()
  }, [])

  const filteredIndustryFocuses = useMemo(() => {
    if (!searchQuery) return industryFocuses

    const query = searchQuery.toLowerCase()
    return industryFocuses.filter((industryFocus) => {
      const haystack = [
        industryFocus.key,
        industryFocus.name,
        industryFocus.description,
      ]
        .filter(Boolean)
        .join(" ")
        .toLowerCase()

      return haystack.includes(query)
    })
  }, [industryFocuses, searchQuery])

  const handleDelete = async (id: number, name: string) => {
    if (!window.confirm(`Are you sure you want to delete "${name}"? This action cannot be undone.`)) {
      return
    }

    try {
      await apiClient.adminDeleteIndustryFocus(id)
      toast.success("Industry focus deleted successfully!")
      setIndustryFocuses(industryFocuses.filter((if_) => if_.id !== id))
    } catch (error: any) {
      console.error("Error deleting industry focus:", error)
      toast.error(error.message || "Failed to delete industry focus.")
    }
  }

  const stats = {
    total: industryFocuses.length,
    totalCourses: industryFocuses.reduce((sum, if_) => sum + if_.courses_count, 0),
  }

  return (
    <div className="min-h-screen bg-background" style={{ backgroundColor: BEIGE_BACKGROUND }}>
      {/* Hero Section */}
      <section className="py-12" style={{ backgroundColor: PRIMARY_DARK_BLUE }}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-4xl md:text-5xl font-bold text-white mb-2">Industry Focuses</h1>
              <p className="text-white/80">Manage industry focuses and link them to courses</p>
            </div>
            <Link href="/admin/industry-focuses/new">
              <Button size="lg" style={{ backgroundColor: BEIGE_BACKGROUND, color: PRIMARY_DARK_BLUE }} className="hover:bg-white">
                <Plus className="h-5 w-5 mr-2" />
                Add Industry Focus
              </Button>
            </Link>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-8" style={{ backgroundColor: BEIGE_BACKGROUND }}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid gap-4 md:grid-cols-2">
            <Card className="bg-white shadow-sm">
              <CardHeader className="pb-2">
                <CardTitle className="text-sm text-muted-foreground">Total Industry Focuses</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="text-3xl font-bold text-foreground">{stats.total}</div>
              </CardContent>
            </Card>
            <Card className="bg-white shadow-sm">
              <CardHeader className="pb-2">
                <CardTitle className="text-sm text-muted-foreground">Total Course Associations</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="text-3xl font-bold" style={{ color: GREEN_ACCENT }}>{stats.totalCourses}</div>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Search Section */}
      <section className="py-6" style={{ backgroundColor: BEIGE_BACKGROUND }}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <Card className="bg-white shadow-sm">
            <CardContent className="pt-6">
              <div className="relative flex-1">
                <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2" style={{ color: GREEN_ACCENT }} />
                <Input
                  placeholder="Search by key, name, or description..."
                  className="pl-9 bg-white"
                  value={searchQuery}
                  onChange={(event) => setSearchQuery(event.target.value)}
                />
              </div>
            </CardContent>
          </Card>
        </div>
      </section>

      {/* Industry Focuses List Section */}
      <section className="py-8" style={{ backgroundColor: BEIGE_BACKGROUND }}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {isLoading ? (
            <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
              {Array.from({ length: 6 }).map((_, idx) => (
                <Card key={idx} className="bg-white shadow-sm">
                  <CardContent className="p-6 space-y-4">
                    <Skeleton className="h-12 w-12 rounded-full mx-auto" />
                    <Skeleton className="h-4 w-3/4 mx-auto" />
                    <Skeleton className="h-16 w-full" />
                  </CardContent>
                </Card>
              ))}
            </div>
          ) : (
            <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
              {filteredIndustryFocuses.map((industryFocus) => {
                const Icon = iconMap[industryFocus.key] || Building2
                return (
                  <Card key={industryFocus.id} className="bg-white shadow-sm hover:shadow-md transition-all">
                    <CardContent className="p-6 text-center">
                      <div
                        className="w-16 h-16 mx-auto mb-4 rounded-full flex items-center justify-center"
                        style={{ backgroundColor: BEIGE_BACKGROUND }}
                      >
                        <Icon className="w-8 h-8" style={{ color: GREEN_ACCENT }} />
                      </div>
                      <h3 className="text-xl font-semibold mb-2 text-foreground">{industryFocus.name}</h3>
                      <p className="text-sm text-muted-foreground mb-3">{industryFocus.description || "No description"}</p>
                      <div className="flex items-center justify-center gap-2 mb-4">
                        <Badge variant="secondary" style={{ backgroundColor: BEIGE_BACKGROUND, color: PRIMARY_DARK_BLUE }}>
                          Key: {industryFocus.key}
                        </Badge>
                        <Badge variant="secondary" style={{ backgroundColor: BEIGE_BACKGROUND, color: PRIMARY_DARK_BLUE }}>
                          <BookOpen className="h-3 w-3 mr-1" />
                          {industryFocus.courses_count} {industryFocus.courses_count === 1 ? "course" : "courses"}
                        </Badge>
                      </div>
                      <div className="flex gap-2 justify-center">
                        <Link href={`/admin/industry-focuses/${industryFocus.id}/edit`}>
                          <Button
                            variant="outline"
                            size="sm"
                            style={{ backgroundColor: BEIGE_BACKGROUND, color: PRIMARY_DARK_BLUE, borderColor: PRIMARY_DARK_BLUE }}
                            className="hover:bg-[#e6e4c4]"
                          >
                            <Pencil className="h-4 w-4 mr-2" />
                            Edit
                          </Button>
                        </Link>
                        <Button
                          variant="outline"
                          size="sm"
                          onClick={() => handleDelete(industryFocus.id, industryFocus.name)}
                          className="hover:bg-red-50 hover:border-red-300"
                        >
                          <Trash2 className="h-4 w-4 mr-2 text-red-600" />
                          Delete
                        </Button>
                      </div>
                    </CardContent>
                  </Card>
                )
              })}

              {filteredIndustryFocuses.length === 0 && !isLoading && (
                <Card className="bg-white shadow-sm md:col-span-2 lg:col-span-3">
                  <CardContent className="p-12 text-center">
                    <p className="text-muted-foreground">
                      {industryFocuses.length === 0
                        ? "No industry focuses yet. Create your first one!"
                        : "No industry focuses match your search."}
                    </p>
                  </CardContent>
                </Card>
              )}
            </div>
          )}
        </div>
      </section>
    </div>
  )
}

