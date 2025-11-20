"use client"

import { useEffect, useMemo, useState } from "react"
import { toast } from "sonner"
import { Mail, Calendar, Search, Filter, Download } from "lucide-react"

import { apiClient } from "@/lib/api"
import { PRIMARY_DARK_BLUE, BEIGE_BACKGROUND, GREEN_ACCENT } from "@/lib/colors"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Badge } from "@/components/ui/badge"
import { Skeleton } from "@/components/ui/skeleton"

interface NewsletterSubscription {
  id: number
  email: string
  subscribed_at: string
  unsubscribed_at?: string | null
  active: boolean
  created_at: string
  updated_at: string
}

export default function AdminNewsletterSubscriptionsPage() {
  const [subscriptions, setSubscriptions] = useState<NewsletterSubscription[]>([])
  const [isLoading, setIsLoading] = useState(true)
  const [searchQuery, setSearchQuery] = useState("")
  const [activeFilter, setActiveFilter] = useState<"all" | "true" | "false">("all")
  const [isExporting, setIsExporting] = useState(false)

  useEffect(() => {
    const loadSubscriptions = async () => {
      try {
        setIsLoading(true)
        const filters: { active?: string; search?: string } = {}
        if (activeFilter !== "all") {
          filters.active = activeFilter
        }
        if (searchQuery.trim()) {
          filters.search = searchQuery.trim()
        }
        const data = await apiClient.adminGetNewsletterSubscriptions(filters)
        setSubscriptions(data)
      } catch (error: any) {
        console.error("Failed to load newsletter subscriptions:", error)
        toast.error(error?.message || "Unable to load newsletter subscriptions.")
      } finally {
        setIsLoading(false)
      }
    }

    loadSubscriptions()
  }, [activeFilter, searchQuery])

  const filteredSubscriptions = useMemo(() => {
    return subscriptions.filter((subscription) => {
      const query = searchQuery.trim().toLowerCase()
      if (!query) return true
      return subscription.email.toLowerCase().includes(query)
    })
  }, [subscriptions, searchQuery])

  const stats = useMemo(
    () => ({
      total: subscriptions.length,
      active: subscriptions.filter((s) => s.active).length,
      inactive: subscriptions.filter((s) => !s.active).length,
    }),
    [subscriptions],
  )

  const handleExport = async () => {
    try {
      setIsExporting(true)
      const filters: { active?: string; search?: string } = {}
      if (activeFilter !== "all") {
        filters.active = activeFilter
      }
      if (searchQuery.trim()) {
        filters.search = searchQuery.trim()
      }
      const blob = await apiClient.adminExportNewsletterSubscriptions(filters)
      
      // Create download link
      const url = window.URL.createObjectURL(blob)
      const a = document.createElement("a")
      a.href = url
      a.download = `newsletter_subscriptions_${new Date().toISOString().split("T")[0]}.csv`
      document.body.appendChild(a)
      a.click()
      window.URL.revokeObjectURL(url)
      document.body.removeChild(a)
      
      toast.success("Newsletter subscriptions exported successfully!")
    } catch (error: any) {
      console.error("Failed to export newsletter subscriptions:", error)
      toast.error(error?.message || "Failed to export newsletter subscriptions.")
    } finally {
      setIsExporting(false)
    }
  }

  return (
    <div className="min-h-screen bg-background" style={{ backgroundColor: BEIGE_BACKGROUND }}>
      {/* Hero Section */}
      <section className="py-12" style={{ backgroundColor: PRIMARY_DARK_BLUE }}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center text-white">
            <h1 className="text-4xl md:text-5xl font-bold mb-4 text-balance">Newsletter Subscriptions</h1>
            <p className="text-xl text-white/80">Manage newsletter email subscriptions.</p>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-8" style={{ backgroundColor: BEIGE_BACKGROUND }}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid gap-4 md:grid-cols-3">
            <Card className="bg-white shadow-sm">
              <CardHeader className="pb-2">
                <CardTitle className="text-sm text-muted-foreground">Total Subscriptions</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="text-3xl font-bold text-foreground">{stats.total}</div>
              </CardContent>
            </Card>
            <Card className="bg-white shadow-sm">
              <CardHeader className="pb-2">
                <CardTitle className="text-sm text-muted-foreground">Active</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="text-3xl font-bold" style={{ color: GREEN_ACCENT }}>{stats.active}</div>
              </CardContent>
            </Card>
            <Card className="bg-white shadow-sm">
              <CardHeader className="pb-2">
                <CardTitle className="text-sm text-muted-foreground">Inactive</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="text-3xl font-bold text-muted-foreground">{stats.inactive}</div>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Filters Section */}
      <section className="py-6" style={{ backgroundColor: BEIGE_BACKGROUND }}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <Card className="bg-white shadow-sm">
            <CardContent className="pt-6">
              <div className="flex flex-col gap-4 md:flex-row">
                <div className="relative flex-1">
                  <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2" style={{ color: GREEN_ACCENT }} />
                  <Input
                    placeholder="Search by email..."
                    className="pl-9 bg-white"
                    value={searchQuery}
                    onChange={(event) => setSearchQuery(event.target.value)}
                  />
                </div>
                <Select
                  value={activeFilter}
                  onValueChange={(value) => setActiveFilter(value as "all" | "true" | "false")}
                >
                  <SelectTrigger className="w-full md:w-[200px] bg-white">
                    <SelectValue placeholder="Filter by status" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="all">
                      <Filter className="mr-2 h-4 w-4" style={{ color: GREEN_ACCENT }} />
                      All Subscriptions
                    </SelectItem>
                    <SelectItem value="true">Active</SelectItem>
                    <SelectItem value="false">Inactive</SelectItem>
                  </SelectContent>
                </Select>
                <Button 
                  onClick={handleExport} 
                  disabled={isExporting || subscriptions.length === 0}
                  style={{ 
                    backgroundColor: PRIMARY_DARK_BLUE, 
                    color: BEIGE_BACKGROUND
                  }}
                  className="hover:bg-[#1a234d] disabled:opacity-50"
                >
                  <Download className="mr-2 h-4 w-4" />
                  {isExporting ? "Exporting..." : "Export CSV"}
                </Button>
              </div>
            </CardContent>
          </Card>
        </div>
      </section>

      {/* Subscriptions List Section */}
      <section className="py-8" style={{ backgroundColor: BEIGE_BACKGROUND }}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {isLoading ? (
            <div className="grid gap-4 md:grid-cols-2">
              {Array.from({ length: 4 }).map((_, idx) => (
                <Card key={idx} className="bg-white shadow-sm">
                  <CardContent className="p-6 space-y-4">
                    <Skeleton className="h-4 w-1/3" />
                    <Skeleton className="h-6 w-3/4" />
                    <Skeleton className="h-4 w-1/2" />
                  </CardContent>
                </Card>
              ))}
            </div>
          ) : (
            <Card className="bg-white shadow-sm">
              <CardHeader>
                <CardTitle className="text-foreground">Subscriptions ({filteredSubscriptions.length})</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {filteredSubscriptions.map((subscription) => (
                    <div
                      key={subscription.id}
                      className="flex flex-col gap-3 rounded-lg border p-4 md:flex-row md:items-center md:justify-between hover:shadow-md transition-all bg-white"
                    >
                      <div className="space-y-1">
                        <div className="flex items-center gap-3">
                          <span className="flex items-center gap-2 text-lg font-semibold text-foreground">
                            <Mail className="h-4 w-4" style={{ color: GREEN_ACCENT }} />
                            {subscription.email}
                          </span>
                          <Badge className={subscription.active ? "bg-green-500/10 text-green-600" : "bg-muted text-muted-foreground"}>
                            {subscription.active ? "Active" : "Inactive"}
                          </Badge>
                        </div>
                        <div className="flex flex-wrap items-center gap-4 text-sm text-muted-foreground">
                          <span className="flex items-center gap-1">
                            <Calendar className="h-4 w-4" style={{ color: GREEN_ACCENT }} />
                            Subscribed: {subscription.subscribed_at ? new Date(subscription.subscribed_at).toLocaleString() : "N/A"}
                          </span>
                          {subscription.unsubscribed_at && (
                            <span className="flex items-center gap-1">
                              <Calendar className="h-4 w-4" style={{ color: GREEN_ACCENT }} />
                              Unsubscribed: {new Date(subscription.unsubscribed_at).toLocaleString()}
                            </span>
                          )}
                        </div>
                      </div>
                    </div>
                  ))}

                  {filteredSubscriptions.length === 0 && (
                    <div className="rounded-lg border border-dashed py-12 text-center text-muted-foreground bg-white">
                      {subscriptions.length === 0 ? "No newsletter subscriptions yet." : "No subscriptions match your filters."}
                    </div>
                  )}
                </div>
              </CardContent>
            </Card>
          )}
        </div>
      </section>
    </div>
  )
}

