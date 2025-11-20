"use client"

import { useEffect, useState } from "react"
import Link from "next/link"
import { BookOpen, FileText, Users, GraduationCap, Newspaper, Handshake, MessageSquare, Mail, Target, Building2 } from "lucide-react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { apiClient } from "@/lib/api"
import { PRIMARY_DARK_BLUE, BEIGE_BACKGROUND, GREEN_ACCENT } from "@/lib/colors"

interface DashboardStats {
  total_courses?: number
  total_applications?: number
  pending_applications?: number
  total_instructors?: number
  total_blog_posts?: number
}

export default function AdminDashboard() {
  const [stats, setStats] = useState<DashboardStats | null>(null)
  const [totalConsultations, setTotalConsultations] = useState<number | null>(null)
  const [totalContactRequests, setTotalContactRequests] = useState<number | null>(null)
  const [totalNewsletter, setTotalNewsletter] = useState<number | null>(null)
  const [totalIndustryFocuses, setTotalIndustryFocuses] = useState<number | null>(null)
  const [totalAdvisoryBoard, setTotalAdvisoryBoard] = useState<number | null>(null)
  const [isLoading, setIsLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)

  useEffect(() => {
    const fetchDashboardData = async () => {
      try {
        setIsLoading(true)
        setError(null)

        // Fetch dashboard stats
        try {
          const dashboardStats = await apiClient.adminGetDashboard()
          setStats(dashboardStats)
        } catch (err: any) {
          console.error("Failed to load dashboard stats", err)
          // Continue even if dashboard stats fail
        }

        // Fetch additional stats - handle each independently
        try {
          const consultations = await apiClient.adminGetConsultations()
          setTotalConsultations(consultations.length)
        } catch (err: any) {
          console.error("Failed to load consultations", err)
        }

        try {
          const contactRequests = await apiClient.adminGetContactRequests()
          setTotalContactRequests(contactRequests.length)
        } catch (err: any) {
          console.error("Failed to load contact requests", err)
        }

        try {
          const newsletter = await apiClient.adminGetNewsletterSubscriptions()
          setTotalNewsletter(newsletter.length)
        } catch (err: any) {
          console.error("Failed to load newsletter subscriptions", err)
        }

        try {
          const industryFocuses = await apiClient.adminGetIndustryFocuses()
          setTotalIndustryFocuses(industryFocuses.length)
        } catch (err: any) {
          console.error("Failed to load industry focuses", err)
        }

        try {
          const advisoryBoard = await apiClient.adminGetAdvisoryBoardMembers()
          setTotalAdvisoryBoard(advisoryBoard.length)
        } catch (err: any) {
          console.error("Failed to load advisory board members", err)
        }
      } catch (err: any) {
        console.error("Failed to load dashboard data", err)
        const errorMessage = err?.message || err?.error || "Unable to load dashboard statistics"
        setError(errorMessage)
      } finally {
        setIsLoading(false)
      }
    }

    fetchDashboardData()
  }, [])

  // Note: We don't show error state if at least some data loaded
  // Errors are logged to console and stats will show as 0 or "…" if failed

  const statCards = [
    {
      title: "Total Courses",
      value: isLoading ? "…" : stats?.total_courses ?? 0,
      description: "Across all tracks",
      icon: BookOpen,
      href: "/admin/courses",
    },
    {
      title: "Total Instructors",
      value: isLoading ? "…" : stats?.total_instructors ?? 0,
      description: "Registered instructors",
      icon: Users,
      href: "/admin/instructors",
    },
    {
      title: "Total Blog Posts",
      value: isLoading ? "…" : stats?.total_blog_posts ?? 0,
      description: "Published articles",
      icon: Newspaper,
      href: "/admin/blog",
    },
    {
      title: "Total Applications",
      value: isLoading ? "…" : stats?.total_applications ?? 0,
      description: `${stats?.pending_applications ?? 0} pending`,
      icon: FileText,
      href: "/admin/applications",
    },
    {
      title: "Consultations",
      value: isLoading ? "…" : totalConsultations ?? 0,
      description: "Total consultation requests",
      icon: Handshake,
      href: "/admin/consultations",
    },
    {
      title: "Contact Requests",
      value: isLoading ? "…" : totalContactRequests ?? 0,
      description: "Total contact inquiries",
      icon: MessageSquare,
      href: "/admin/contact-requests",
    },
    {
      title: "Newsletter Subscriptions",
      value: isLoading ? "…" : totalNewsletter ?? 0,
      description: "Active subscribers",
      icon: Mail,
      href: "/admin/newsletter-subscriptions",
    },
    {
      title: "Industry Focuses",
      value: isLoading ? "…" : totalIndustryFocuses ?? 0,
      description: "Industry categories",
      icon: Target,
      href: "/admin/industry-focuses",
    },
    {
      title: "Advisory Board",
      value: isLoading ? "…" : totalAdvisoryBoard ?? 0,
      description: "Advisory board members",
      icon: Building2,
      href: "/admin/advisory-board",
    },
  ]

  return (
    <div className="min-h-screen bg-background">
      {/* Hero Section */}
      <section className="py-12" style={{ backgroundColor: PRIMARY_DARK_BLUE }}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center text-white">
            <h1 className="text-4xl md:text-5xl font-bold mb-4 text-balance">Admin Dashboard</h1>
            <p className="text-xl text-white/80">Manage your business school portal</p>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-12" style={{ backgroundColor: BEIGE_BACKGROUND }}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
            {statCards.map((stat, index) => {
              const Icon = stat.icon
              return (
                <Link key={index} href={stat.href}>
                  <Card className="bg-white shadow-sm hover:shadow-xl transition-all hover:scale-105 cursor-pointer h-full">
                    <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                      <CardTitle className="text-sm font-medium text-foreground">{stat.title}</CardTitle>
                      <Icon className="h-5 w-5" style={{ color: GREEN_ACCENT }} />
                    </CardHeader>
                    <CardContent>
                      <div className="text-3xl font-bold text-foreground mb-1">{stat.value}</div>
                      <p className="text-xs text-muted-foreground">{stat.description}</p>
                    </CardContent>
                  </Card>
                </Link>
              )
            })}
          </div>
        </div>
      </section>

      {/* Quick Actions */}
      <section className="py-12" style={{ backgroundColor: PRIMARY_DARK_BLUE }}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl font-bold text-white mb-6 text-center">Quick Actions</h2>
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
            <Link
              href="/admin/courses/new"
              className="flex flex-col items-center gap-4 rounded-lg border border-white/20 bg-white/10 p-6 hover:bg-white/20 transition-colors text-center"
            >
              <BookOpen className="h-12 w-12 text-white" />
              <div>
                <h3 className="font-semibold text-white mb-1">Add New Course</h3>
                <p className="text-sm text-white/80">Create a new course offering</p>
              </div>
            </Link>
            <Link
              href="/admin/instructors/new"
              className="flex flex-col items-center gap-4 rounded-lg border border-white/20 bg-white/10 p-6 hover:bg-white/20 transition-colors text-center"
            >
              <Users className="h-12 w-12 text-white" />
              <div>
                <h3 className="font-semibold text-white mb-1">Add New Instructor</h3>
                <p className="text-sm text-white/80">Register a new instructor</p>
              </div>
            </Link>
            <Link
              href="/admin/blog/new"
              className="flex flex-col items-center gap-4 rounded-lg border border-white/20 bg-white/10 p-6 hover:bg-white/20 transition-colors text-center"
            >
              <Newspaper className="h-12 w-12 text-white" />
              <div>
                <h3 className="font-semibold text-white mb-1">Add Blog Post</h3>
                <p className="text-sm text-white/80">Create a new article</p>
              </div>
            </Link>
            <Link
              href="/admin/applications"
              className="flex flex-col items-center gap-4 rounded-lg border border-white/20 bg-white/10 p-6 hover:bg-white/20 transition-colors text-center"
            >
              <FileText className="h-12 w-12 text-white" />
              <div>
                <h3 className="font-semibold text-white mb-1">View Applications</h3>
                <p className="text-sm text-white/80">Manage course applications</p>
              </div>
            </Link>
            <Link
              href="/admin/industry-focuses"
              className="flex flex-col items-center gap-4 rounded-lg border border-white/20 bg-white/10 p-6 hover:bg-white/20 transition-colors text-center"
            >
              <Target className="h-12 w-12 text-white" />
              <div>
                <h3 className="font-semibold text-white mb-1">Industry Focuses</h3>
                <p className="text-sm text-white/80">Manage industry focus categories</p>
              </div>
            </Link>
            <Link
              href="/admin/advisory-board"
              className="flex flex-col items-center gap-4 rounded-lg border border-white/20 bg-white/10 p-6 hover:bg-white/20 transition-colors text-center"
            >
              <Building2 className="h-12 w-12 text-white" />
              <div>
                <h3 className="font-semibold text-white mb-1">Advisory Board</h3>
                <p className="text-sm text-white/80">Manage advisory board members</p>
              </div>
            </Link>
          </div>
        </div>
      </section>

      {/* View Site Section */}
      <section className="py-12" style={{ backgroundColor: BEIGE_BACKGROUND }}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <Link href="/">
            <Button size="lg" style={{ backgroundColor: PRIMARY_DARK_BLUE, color: BEIGE_BACKGROUND }} className="hover:bg-[#1a234d]">
              View the Site
            </Button>
          </Link>
        </div>
      </section>
    </div>
  )
}
