"use client"

import { useEffect, useMemo, useState } from "react"
import Link from "next/link"
import { Pencil, Search, Plus, Trash2, Users } from "lucide-react"
import { toast } from "sonner"

import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Badge } from "@/components/ui/badge"
import { Skeleton } from "@/components/ui/skeleton"
import { apiClient } from "@/lib/api"
import { PRIMARY_DARK_BLUE, BEIGE_BACKGROUND, GREEN_ACCENT } from "@/lib/colors"

interface AdvisoryBoardMember {
  id: number
  name: string
  title: string
  company: string
  image?: string
  bio?: string
}

export default function AdvisoryBoardPage() {
  const [members, setMembers] = useState<AdvisoryBoardMember[]>([])
  const [isLoading, setIsLoading] = useState(true)
  const [searchQuery, setSearchQuery] = useState("")

  useEffect(() => {
    const fetchMembers = async () => {
      try {
        setIsLoading(true)
        const data = await apiClient.adminGetAdvisoryBoardMembers()
        setMembers(data)
      } catch (error: any) {
        console.error("Error fetching advisory board members:", error)
        toast.error("Failed to load advisory board members. Please refresh the page.")
      } finally {
        setIsLoading(false)
      }
    }

    fetchMembers()
  }, [])

  const handleDelete = async (id: number, name: string) => {
    if (!confirm(`Are you sure you want to delete ${name}? This action cannot be undone.`)) {
      return
    }

    try {
      await apiClient.adminDeleteAdvisoryBoardMember(id)
      setMembers(members.filter((member) => member.id !== id))
      toast.success("Advisory board member deleted successfully.")
    } catch (error: any) {
      console.error("Error deleting advisory board member:", error)
      toast.error("Failed to delete advisory board member. Please try again.")
    }
  }

  const filteredMembers = useMemo(() => {
    if (!searchQuery) return members

    const query = searchQuery.toLowerCase()
    return members.filter((member) => {
      const haystack = [
        member.name,
        member.title,
        member.company,
        member.bio,
      ]
        .join(" ")
        .toLowerCase()

      return haystack.includes(query)
    })
  }, [members, searchQuery])

  return (
    <div className="min-h-screen bg-background">
      {/* Header Section */}
      <section className="py-12" style={{ backgroundColor: PRIMARY_DARK_BLUE }}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-4xl md:text-5xl font-bold text-white mb-2">Advisory Board</h1>
              <p className="text-white/80">Manage advisory board members</p>
            </div>
            <Link href="/admin/advisory-board/new">
              <Button size="lg" style={{ backgroundColor: BEIGE_BACKGROUND, color: PRIMARY_DARK_BLUE }} className="hover:bg-white">
                <Plus className="h-5 w-5 mr-2" />
                Add Member
              </Button>
            </Link>
          </div>
        </div>
      </section>

      {/* Search Section */}
      <section className="py-8" style={{ backgroundColor: BEIGE_BACKGROUND }}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="relative flex-1">
            <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2" style={{ color: GREEN_ACCENT }} />
            <Input
              placeholder="Search by name, title, company..."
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
                  </CardContent>
                </Card>
              ))}
            </div>
          ) : (
            <div className="space-y-4">
              {filteredMembers.length === 0 ? (
                <Card className="bg-white">
                  <CardContent className="py-12 text-center">
                    <p className="text-foreground text-lg">
                      {members.length === 0
                        ? "No advisory board members found. Add your first member to get started."
                        : "No members match your search. Try a different query."}
                    </p>
                  </CardContent>
                </Card>
              ) : (
                <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
                  {filteredMembers.map((member) => (
                    <Card key={member.id} className="bg-white shadow-sm hover:shadow-xl transition-shadow">
                      <CardContent className="p-6">
                        <div className="flex items-start justify-between mb-4">
                          <div className="flex items-center gap-3">
                            <div className="flex h-12 w-12 items-center justify-center rounded-full" style={{ backgroundColor: PRIMARY_DARK_BLUE, color: BEIGE_BACKGROUND }}>
                              <span className="text-lg font-bold">
                                {member.image || member.name
                                  .split(" ")
                                  .map((part) => part[0])
                                  .join("")
                                  .slice(0, 2)
                                  .toUpperCase()}
                              </span>
                            </div>
                            <div>
                              <h3 className="font-semibold text-foreground">{member.name}</h3>
                              <p className="text-sm text-muted-foreground">{member.title}</p>
                            </div>
                          </div>
                          <div className="flex gap-2">
                            <Link href={`/admin/advisory-board/${member.id}/edit`}>
                              <Button variant="ghost" size="icon" style={{ color: GREEN_ACCENT }} onMouseEnter={(e) => e.currentTarget.style.backgroundColor = BEIGE_BACKGROUND} onMouseLeave={(e) => e.currentTarget.style.backgroundColor = ""}>
                                <Pencil className="h-4 w-4" />
                              </Button>
                            </Link>
                            <Button
                              variant="ghost"
                              size="icon"
                              onClick={() => handleDelete(member.id, member.name)}
                              style={{ color: "#ef4444" }}
                              onMouseEnter={(e) => e.currentTarget.style.backgroundColor = "#fee2e2"} 
                              onMouseLeave={(e) => e.currentTarget.style.backgroundColor = ""}
                            >
                              <Trash2 className="h-4 w-4" />
                            </Button>
                          </div>
                        </div>

                        {member.bio && (
                          <p className="text-sm text-muted-foreground mb-4 line-clamp-2">{member.bio}</p>
                        )}

                        <div className="flex items-center gap-2 text-sm text-muted-foreground">
                          <Users className="h-4 w-4" style={{ color: GREEN_ACCENT }} />
                          <Badge variant="secondary" className="capitalize text-foreground" style={{ backgroundColor: BEIGE_BACKGROUND }}>
                            {member.company}
                          </Badge>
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

