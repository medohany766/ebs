"use client"

import { useEffect, useMemo, useState } from "react"
import Link from "next/link"
import { Mail, Pencil, Search, Star, Users, Plus } from "lucide-react"
import { toast } from "sonner"

import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Badge } from "@/components/ui/badge"
import { Skeleton } from "@/components/ui/skeleton"
import { apiClient } from "@/lib/api"
import { PRIMARY_DARK_BLUE, BEIGE_BACKGROUND, GREEN_ACCENT } from "@/lib/colors"

interface Instructor {
  id: number
  name: string
  title: string
  bio: string
  email: string
  specializations: string[]
  courses_count: number
  rating: number | null
  students_count: number
  image: string | null
}

export default function InstructorsPage() {
  const [instructors, setInstructors] = useState<Instructor[]>([])
  const [isLoading, setIsLoading] = useState(true)
  const [searchQuery, setSearchQuery] = useState("")

  useEffect(() => {
    const fetchInstructors = async () => {
      try {
        setIsLoading(true)
        const data = await apiClient.adminGetInstructors()
        setInstructors(data)
      } catch (error: any) {
        console.error("Error fetching instructors:", error)
        toast.error("Failed to load instructors. Please refresh the page.")
      } finally {
        setIsLoading(false)
      }
    }

    fetchInstructors()
  }, [])

  const filteredInstructors = useMemo(() => {
    if (!searchQuery) return instructors

    const query = searchQuery.toLowerCase()
    return instructors.filter((instructor) => {
      const haystack = [
        instructor.name,
        instructor.title,
        instructor.email,
        instructor.specializations?.join(" "),
      ]
        .join(" ")
        .toLowerCase()

      return haystack.includes(query)
    })
  }, [instructors, searchQuery])

  return (
    <div className="min-h-screen bg-background">
      {/* Header Section */}
      <section className="py-12" style={{ backgroundColor: PRIMARY_DARK_BLUE }}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-4xl md:text-5xl font-bold text-white mb-2">Instructors</h1>
              <p className="text-white/80">Manage your teaching staff</p>
            </div>
            <Link href="/admin/instructors/new">
              <Button size="lg" style={{ backgroundColor: BEIGE_BACKGROUND, color: PRIMARY_DARK_BLUE }} className="hover:bg-white">
                <Plus className="h-5 w-5 mr-2" />
                Add Instructor
              </Button>
            </Link>
          </div>
        </div>
      </section>

      {/* Search Section */}
      <section className="py-8" style={{ backgroundColor: BEIGE_BACKGROUND }}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="relative flex-1">
            <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
            <Input
              placeholder="Search by name, title, email, or specialization..."
              className="pl-9 bg-white"
              value={searchQuery}
              onChange={(event) => setSearchQuery(event.target.value)}
            />
          </div>
        </div>
      </section>

      {/* Content Section */}
      <section className="py-12" style={{ backgroundColor: BEIGE_BACKGROUND }}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Loading state */}
          {isLoading ? (
            <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
              {Array.from({ length: 6 }).map((_, index) => (
                <Card key={index} className="bg-white">
                  <CardContent className="p-6 space-y-4">
                    <div className="flex items-center gap-4">
                      <Skeleton className="h-12 w-12 rounded-full" />
                      <div className="space-y-2">
                        <Skeleton className="h-4 w-32" />
                        <Skeleton className="h-4 w-24" />
                      </div>
                    </div>
                    <Skeleton className="h-16 w-full" />
                    <div className="flex gap-2">
                      <Skeleton className="h-6 w-16" />
                      <Skeleton className="h-6 w-12" />
                    </div>
                    <Skeleton className="h-4 w-40" />
                  </CardContent>
                </Card>
              ))}
            </div>
          ) : (
            <div className="space-y-4">
              {filteredInstructors.length === 0 ? (
                <Card className="bg-white">
                  <CardContent className="py-12 text-center">
                    <p className="text-foreground text-lg">
                      {instructors.length === 0
                        ? "No instructors found. Add your first instructor to get started."
                        : "No instructors match your search. Try a different query."}
                    </p>
                  </CardContent>
                </Card>
              ) : (
                <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
                  {filteredInstructors.map((instructor) => (
                    <Card key={instructor.id} className="bg-white shadow-sm hover:shadow-xl transition-shadow">
                      <CardContent className="p-6">
                        <div className="flex items-start justify-between mb-4">
                          <div className="flex items-center gap-3">
                            <div className="flex h-12 w-12 items-center justify-center rounded-full" style={{ backgroundColor: PRIMARY_DARK_BLUE, color: BEIGE_BACKGROUND }}>
                              <span className="text-lg font-bold">
                                {instructor.name
                                  .split(" ")
                                  .map((part) => part[0])
                                  .join("")
                                  .slice(0, 2)
                                  .toUpperCase()}
                              </span>
                            </div>
                            <div>
                              <h3 className="font-semibold text-foreground">{instructor.name}</h3>
                              <p className="text-sm text-muted-foreground">{instructor.title}</p>
                            </div>
                          </div>
                          <Link href={`/admin/instructors/${instructor.id}/edit`}>
                            <Button variant="ghost" size="icon" style={{ color: GREEN_ACCENT }} onMouseEnter={(e) => e.currentTarget.style.backgroundColor = BEIGE_BACKGROUND} onMouseLeave={(e) => e.currentTarget.style.backgroundColor = ""}>
                              <Pencil className="h-4 w-4" />
                            </Button>
                          </Link>
                        </div>

                        <p className="text-sm text-muted-foreground mb-4 line-clamp-2">{instructor.bio}</p>

                        <div className="flex items-center gap-4 text-sm text-muted-foreground mb-4">
                          <div className="flex items-center gap-1">
                            <Star className="h-4 w-4 fill-yellow-400 text-yellow-400" />
                            <span className="text-foreground">{instructor.rating?.toFixed(1) ?? "–"}</span>
                          </div>
                          <div className="flex items-center gap-1">
                            <Users className="h-4 w-4" style={{ color: GREEN_ACCENT }} />
                            <span className="text-foreground">{instructor.students_count.toLocaleString()}</span>
                          </div>
                        </div>

                        <div className="flex flex-wrap gap-2 mb-4">
                          {instructor.specializations?.slice(0, 2).map((spec) => (
                            <Badge key={spec} variant="secondary" className="capitalize text-foreground" style={{ backgroundColor: BEIGE_BACKGROUND }}>
                              {spec}
                            </Badge>
                          ))}
                          {instructor.specializations && instructor.specializations.length > 2 && (
                            <Badge variant="outline" className="text-xs">
                              +{instructor.specializations.length - 2}
                            </Badge>
                          )}
                        </div>

                        <div className="flex items-center gap-2 text-sm text-muted-foreground">
                          <Mail className="h-4 w-4" style={{ color: GREEN_ACCENT }} />
                          <span className="text-foreground">{instructor.email}</span>
                        </div>
                      </CardContent>
                    </Card>
                  ))}
                </div>
              )}
            </div>
          )}
        </div>
      </section>
    </div>
  )
}
