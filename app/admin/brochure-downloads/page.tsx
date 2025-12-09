"use client"

import { useState, useEffect } from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Button } from "@/components/ui/button"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription } from "@/components/ui/dialog"
import { Label } from "@/components/ui/label"
import { apiClient } from "@/lib/api"
import { PRIMARY_DARK_BLUE, BEIGE_BACKGROUND, GREEN_ACCENT } from "@/lib/colors"
import { Search, Eye, Mail, Phone, Calendar, Download, FileDown } from "lucide-react"
import { toast } from "sonner"

interface BrochureDownload {
  id: number
  name: string
  phone: string
  email: string
  course_id?: number
  course_name: string
  downloaded_at: string
  created_at: string
}

export default function BrochureDownloadsPage() {
  const [downloads, setDownloads] = useState<BrochureDownload[]>([])
  const [courses, setCourses] = useState<any[]>([])
  const [isLoading, setIsLoading] = useState(true)
  const [searchQuery, setSearchQuery] = useState("")
  const [courseFilter, setCourseFilter] = useState<string>("all")
  const [selectedDownload, setSelectedDownload] = useState<BrochureDownload | null>(null)
  const [isDetailOpen, setIsDetailOpen] = useState(false)
  const [stats, setStats] = useState<any>(null)

  useEffect(() => {
    const fetchData = async () => {
      try {
        setIsLoading(true)
        const [downloadsData, coursesData, statsData] = await Promise.all([
          apiClient.adminGetBrochureDownloads(),
          apiClient.getCourses(),
          apiClient.adminGetBrochureDownloadStats(),
        ])
        setDownloads(downloadsData)
        setCourses(coursesData)
        setStats(statsData)
      } catch (error: any) {
        console.error("Error fetching data:", error)
        toast.error("Failed to load brochure downloads. Please refresh the page.")
      } finally {
        setIsLoading(false)
      }
    }

    fetchData()
  }, [])

  // Filter downloads
  const filteredDownloads = downloads.filter((download) => {
    const matchesSearch =
      download.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      download.email.toLowerCase().includes(searchQuery.toLowerCase()) ||
      download.course_name.toLowerCase().includes(searchQuery.toLowerCase())

    const matchesCourse = courseFilter === "all" || 
      (courseFilter !== "all" && download.course_id?.toString() === courseFilter)

    return matchesSearch && matchesCourse
  })

  const handleViewDetails = (download: BrochureDownload) => {
    setSelectedDownload(download)
    setIsDetailOpen(true)
  }

  const handleExportCSV = () => {
    if (filteredDownloads.length === 0) {
      toast.error("No data to export")
      return
    }

    // CSV Headers
    const headers = ["ID", "Name", "Email", "Phone", "Course Name", "Course ID", "Downloaded At", "Created At"]
    
    // CSV Rows
    const rows = filteredDownloads.map((download) => [
      download.id.toString(),
      `"${download.name.replace(/"/g, '""')}"`,
      `"${download.email.replace(/"/g, '""')}"`,
      `"${download.phone.replace(/"/g, '""')}"`,
      `"${download.course_name.replace(/"/g, '""')}"`,
      download.course_id?.toString() || "",
      `"${new Date(download.downloaded_at).toLocaleString()}"`,
      `"${new Date(download.created_at).toLocaleString()}"`,
    ])

    // Combine headers and rows
    const csvContent = [
      headers.join(","),
      ...rows.map((row) => row.join(",")),
    ].join("\n")

    // Create BOM for UTF-8 support in Excel
    const BOM = "\uFEFF"
    const blob = new Blob([BOM + csvContent], { type: "text/csv;charset=utf-8;" })
    const link = document.createElement("a")
    const url = URL.createObjectURL(blob)
    
    // Generate filename with current date
    const dateStr = new Date().toISOString().split("T")[0]
    link.setAttribute("href", url)
    link.setAttribute("download", `brochure-downloads-${dateStr}.csv`)
    link.style.visibility = "hidden"
    document.body.appendChild(link)
    link.click()
    document.body.removeChild(link)
    
    toast.success(`Exported ${filteredDownloads.length} download${filteredDownloads.length !== 1 ? "s" : ""} to CSV`)
  }

  return (
    <div className="min-h-screen bg-background">
      {/* Hero Section */}
      <section className="py-12" style={{ backgroundColor: PRIMARY_DARK_BLUE }}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center text-white">
            <h1 className="text-4xl md:text-5xl font-bold mb-4 text-balance">Brochure Downloads</h1>
            <p className="text-xl text-white/80">Track and manage all brochure download requests</p>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      {stats && (
        <section className="py-8" style={{ backgroundColor: BEIGE_BACKGROUND }}>
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid gap-4 md:grid-cols-4">
              <Card className="bg-white shadow-sm">
                <CardHeader className="pb-2">
                  <CardTitle className="text-sm font-medium text-muted-foreground">Total Downloads</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="text-3xl font-bold text-foreground">{stats.total || 0}</div>
                </CardContent>
              </Card>
              <Card className="bg-white shadow-sm">
                <CardHeader className="pb-2">
                  <CardTitle className="text-sm font-medium text-muted-foreground">Today</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="text-3xl font-bold" style={{ color: GREEN_ACCENT }}>{stats.today || 0}</div>
                </CardContent>
              </Card>
              <Card className="bg-white shadow-sm">
                <CardHeader className="pb-2">
                  <CardTitle className="text-sm font-medium text-muted-foreground">This Week</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="text-3xl font-bold text-blue-600">{stats.this_week || 0}</div>
                </CardContent>
              </Card>
              <Card className="bg-white shadow-sm">
                <CardHeader className="pb-2">
                  <CardTitle className="text-sm font-medium text-muted-foreground">This Month</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="text-3xl font-bold text-purple-600">{stats.this_month || 0}</div>
                </CardContent>
              </Card>
            </div>
          </div>
        </section>
      )}

      {/* Filters Section */}
      <section className="py-6" style={{ backgroundColor: BEIGE_BACKGROUND }}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <Card className="bg-white shadow-sm">
            <CardContent className="pt-6">
              <div className="flex flex-col md:flex-row gap-4">
                <div className="relative flex-1">
                  <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4" style={{ color: GREEN_ACCENT }} />
                  <Input
                    placeholder="Search by name, email, or course..."
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    className="pl-9 bg-white"
                  />
                </div>
                <Select value={courseFilter} onValueChange={setCourseFilter}>
                  <SelectTrigger className="w-full md:w-[200px] bg-white">
                    <SelectValue placeholder="Filter by course" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="all">All Courses</SelectItem>
                    {courses.map((course) => (
                      <SelectItem key={course.id} value={course.id.toString()}>
                        {course.title}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
            </CardContent>
          </Card>
        </div>
      </section>

      {/* Downloads List Section */}
      <section className="py-8" style={{ backgroundColor: BEIGE_BACKGROUND }}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Loading State */}
          {isLoading && (
            <Card className="bg-white shadow-sm">
              <CardContent className="py-12">
                <div className="text-center text-muted-foreground">Loading brochure downloads...</div>
              </CardContent>
            </Card>
          )}

          {/* Downloads Table */}
          {!isLoading && (
            <Card className="bg-white shadow-sm">
              <CardHeader>
                <div className="flex items-center justify-between">
                  <CardTitle className="text-foreground">Brochure Downloads ({filteredDownloads.length})</CardTitle>
                  <Button
                    onClick={handleExportCSV}
                    variant="outline"
                    size="sm"
                    disabled={filteredDownloads.length === 0}
                    style={{
                      backgroundColor: BEIGE_BACKGROUND,
                      color: PRIMARY_DARK_BLUE,
                      borderColor: PRIMARY_DARK_BLUE,
                    }}
                    className="hover:bg-[#e6e4c4]"
                  >
                    <FileDown className="h-4 w-4 mr-2" style={{ color: GREEN_ACCENT }} />
                    Export CSV
                  </Button>
                </div>
              </CardHeader>
              <CardContent>
                {filteredDownloads.length === 0 ? (
                  <div className="text-center py-12 text-muted-foreground">
                    {downloads.length === 0
                      ? "No brochure downloads found. Downloads will appear here when users download brochures."
                      : "No downloads found matching your criteria."}
                  </div>
                ) : (
                  <div className="overflow-x-auto">
                    <table className="w-full">
                      <thead>
                        <tr className="border-b border-border">
                          <th className="text-left p-4 font-semibold text-foreground">Name</th>
                          <th className="text-left p-4 font-semibold text-foreground">Email</th>
                          <th className="text-left p-4 font-semibold text-foreground">Phone</th>
                          <th className="text-left p-4 font-semibold text-foreground">Course</th>
                          <th className="text-left p-4 font-semibold text-foreground">Downloaded At</th>
                          <th className="text-right p-4 font-semibold text-foreground">Actions</th>
                        </tr>
                      </thead>
                      <tbody>
                        {filteredDownloads.map((download) => (
                          <tr
                            key={download.id}
                            className="border-b border-border hover:bg-gray-50 transition-colors"
                          >
                            <td className="p-4">
                              <span className="font-medium text-foreground">{download.name}</span>
                            </td>
                            <td className="p-4">
                              <span className="text-muted-foreground">{download.email}</span>
                            </td>
                            <td className="p-4">
                              <span className="text-muted-foreground">{download.phone}</span>
                            </td>
                            <td className="p-4">
                              <span className="font-medium" style={{ color: PRIMARY_DARK_BLUE }}>
                                {download.course_name}
                              </span>
                            </td>
                            <td className="p-4">
                              <span className="text-sm text-muted-foreground">
                                {new Date(download.downloaded_at).toLocaleDateString()}{" "}
                                {new Date(download.downloaded_at).toLocaleTimeString([], {
                                  hour: "2-digit",
                                  minute: "2-digit",
                                })}
                              </span>
                            </td>
                            <td className="p-4">
                              <div className="flex justify-end">
                                <Button
                                  variant="outline"
                                  size="sm"
                                  onClick={() => handleViewDetails(download)}
                                  style={{
                                    backgroundColor: BEIGE_BACKGROUND,
                                    color: PRIMARY_DARK_BLUE,
                                    borderColor: PRIMARY_DARK_BLUE,
                                  }}
                                  className="hover:bg-[#e6e4c4]"
                                >
                                  <Eye className="h-4 w-4 mr-2" style={{ color: GREEN_ACCENT }} />
                                  View Details
                                </Button>
                              </div>
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                )}
              </CardContent>
            </Card>
          )}
        </div>
      </section>

      {/* Download Detail Modal */}
      <Dialog open={isDetailOpen} onOpenChange={setIsDetailOpen}>
        <DialogContent className="max-w-2xl max-h-[90vh] overflow-y-auto bg-white">
          {selectedDownload && (
            <>
              <DialogHeader>
                <DialogTitle className="text-2xl text-foreground">Download Details</DialogTitle>
                <DialogDescription className="text-muted-foreground">Download ID: {selectedDownload.id}</DialogDescription>
              </DialogHeader>

              <div className="space-y-6 mt-4">
                {/* User Information */}
                <div className="space-y-4">
                  <h3 className="font-semibold text-lg text-foreground">User Information</h3>
                  <div className="grid md:grid-cols-2 gap-4">
                    <div className="space-y-2">
                      <Label className="text-muted-foreground">Name</Label>
                      <p className="font-medium text-foreground">{selectedDownload.name}</p>
                    </div>
                    <div className="space-y-2">
                      <Label className="text-muted-foreground">Email</Label>
                      <div className="flex items-center gap-2">
                        <Mail className="h-4 w-4" style={{ color: GREEN_ACCENT }} />
                        <p className="font-medium text-foreground">{selectedDownload.email}</p>
                      </div>
                    </div>
                    <div className="space-y-2">
                      <Label className="text-muted-foreground">Phone</Label>
                      <div className="flex items-center gap-2">
                        <Phone className="h-4 w-4" style={{ color: GREEN_ACCENT }} />
                        <p className="font-medium text-foreground">{selectedDownload.phone}</p>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Course Information */}
                <div className="space-y-2">
                  <Label className="text-muted-foreground">Course</Label>
                  <p className="font-semibold text-lg" style={{ color: PRIMARY_DARK_BLUE }}>{selectedDownload.course_name}</p>
                </div>

                {/* Timeline */}
                <div className="space-y-2">
                  <Label className="text-muted-foreground">Download Information</Label>
                  <div className="space-y-2">
                    <div className="flex items-center gap-2 text-sm">
                      <Download className="h-4 w-4" style={{ color: GREEN_ACCENT }} />
                      <span className="text-muted-foreground">Downloaded at:</span>
                      <span className="font-medium text-foreground">
                        {new Date(selectedDownload.downloaded_at).toLocaleString()}
                      </span>
                    </div>
                    <div className="flex items-center gap-2 text-sm">
                      <Calendar className="h-4 w-4" style={{ color: GREEN_ACCENT }} />
                      <span className="text-muted-foreground">Record created:</span>
                      <span className="font-medium text-foreground">
                        {new Date(selectedDownload.created_at).toLocaleString()}
                      </span>
                    </div>
                  </div>
                </div>

                {/* Actions */}
                <div className="flex gap-3 pt-4">
                  <Button
                    variant="outline"
                    className="flex-1"
                    onClick={() => setIsDetailOpen(false)}
                    style={{
                      backgroundColor: BEIGE_BACKGROUND,
                      color: PRIMARY_DARK_BLUE,
                      borderColor: PRIMARY_DARK_BLUE,
                    }}
                  >
                    Close
                  </Button>
                  <Button
                    className="flex-1"
                    onClick={() => {
                      window.location.href = `mailto:${selectedDownload.email}?subject=Re: ${selectedDownload.course_name} Brochure`
                    }}
                    style={{
                      backgroundColor: PRIMARY_DARK_BLUE,
                      color: BEIGE_BACKGROUND,
                    }}
                  >
                    <Mail className="h-4 w-4 mr-2" />
                    Send Email
                  </Button>
                </div>
              </div>
            </>
          )}
        </DialogContent>
      </Dialog>
    </div>
  )
}
