"use client"

import { useState, useEffect } from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription } from "@/components/ui/dialog"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { apiClient } from "@/lib/api"
import { PRIMARY_DARK_BLUE, BEIGE_BACKGROUND, GREEN_ACCENT } from "@/lib/colors"
import { Search, Eye, Mail, Phone, Building, Briefcase, Calendar } from "lucide-react"
import { toast } from "sonner"

interface Application {
  id: number
  course_id?: number
  course_name: string
  first_name: string
  last_name: string
  email: string
  phone: string
  company?: string
  position?: string
  message?: string
  status: "pending" | "contacted" | "enrolled" | "rejected"
  submitted_at: string
  contacted_at?: string
  notes?: string
}

export default function ApplicationsPage() {
  const [applications, setApplications] = useState<Application[]>([])
  const [isLoading, setIsLoading] = useState(true)
  const [searchQuery, setSearchQuery] = useState("")
  const [statusFilter, setStatusFilter] = useState<string>("all")
  const [selectedApplication, setSelectedApplication] = useState<Application | null>(null)
  const [isDetailOpen, setIsDetailOpen] = useState(false)

  useEffect(() => {
    const fetchApplications = async () => {
      try {
        setIsLoading(true)
        const data = await apiClient.adminGetApplications()
        setApplications(data)
      } catch (error: any) {
        console.error("Error fetching applications:", error)
        toast.error("Failed to load applications. Please refresh the page.")
      } finally {
        setIsLoading(false)
      }
    }

    fetchApplications()
  }, [])

  // Filter applications
  const filteredApplications = applications.filter((app) => {
    const matchesSearch =
      app.first_name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      app.last_name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      app.email.toLowerCase().includes(searchQuery.toLowerCase()) ||
      app.course_name.toLowerCase().includes(searchQuery.toLowerCase())

    const matchesStatus = statusFilter === "all" || app.status === statusFilter

    return matchesSearch && matchesStatus
  })

  const getStatusColor = (status: Application["status"]) => {
    switch (status) {
      case "pending":
        return "bg-yellow-500/10 text-yellow-700 dark:text-yellow-400"
      case "contacted":
        return "bg-blue-500/10 text-blue-700 dark:text-blue-400"
      case "enrolled":
        return "bg-green-500/10 text-green-700 dark:text-green-400"
      case "rejected":
        return "bg-red-500/10 text-red-700 dark:text-red-400"
    }
  }

  const handleViewDetails = (app: Application) => {
    setSelectedApplication(app)
    setIsDetailOpen(true)
  }

  const handleStatusUpdate = async (newStatus: Application["status"]) => {
    if (!selectedApplication) return

    try {
      const updated = await apiClient.adminUpdateApplication(selectedApplication.id, {
        status: newStatus,
        notes: selectedApplication.notes,
      })

      // Update local state
      setSelectedApplication(updated)
      setApplications(applications.map((app) => (app.id === updated.id ? updated : app)))
      toast.success("Application status updated successfully!")
    } catch (error: any) {
      console.error("Error updating application:", error)
      toast.error(error.message || "Failed to update application status.")
    }
  }

  const handleNotesUpdate = async () => {
    if (!selectedApplication) return

    try {
      const updated = await apiClient.adminUpdateApplication(selectedApplication.id, {
        status: selectedApplication.status,
        notes: selectedApplication.notes,
      })

      // Update local state
      setSelectedApplication(updated)
      setApplications(applications.map((app) => (app.id === updated.id ? updated : app)))
      toast.success("Notes saved successfully!")
    } catch (error: any) {
      console.error("Error updating notes:", error)
      toast.error(error.message || "Failed to save notes.")
    }
  }

  const stats = {
    total: applications.length,
    pending: applications.filter((app) => app.status === "pending").length,
    contacted: applications.filter((app) => app.status === "contacted").length,
    enrolled: applications.filter((app) => app.status === "enrolled").length,
  }

  return (
    <div className="min-h-screen bg-background">
      {/* Hero Section */}
      <section className="py-12" style={{ backgroundColor: PRIMARY_DARK_BLUE }}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center text-white">
            <h1 className="text-4xl md:text-5xl font-bold mb-4 text-balance">Course Applications</h1>
            <p className="text-xl text-white/80">Manage and track all course application requests</p>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-8" style={{ backgroundColor: BEIGE_BACKGROUND }}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid gap-4 md:grid-cols-4">
            <Card className="bg-white shadow-sm">
              <CardHeader className="pb-2">
                <CardTitle className="text-sm font-medium text-muted-foreground">Total Applications</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="text-3xl font-bold text-foreground">{stats.total}</div>
              </CardContent>
            </Card>
            <Card className="bg-white shadow-sm">
              <CardHeader className="pb-2">
                <CardTitle className="text-sm font-medium text-muted-foreground">Pending</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="text-3xl font-bold text-yellow-600">{stats.pending}</div>
              </CardContent>
            </Card>
            <Card className="bg-white shadow-sm">
              <CardHeader className="pb-2">
                <CardTitle className="text-sm font-medium text-muted-foreground">Contacted</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="text-3xl font-bold text-blue-600">{stats.contacted}</div>
              </CardContent>
            </Card>
            <Card className="bg-white shadow-sm">
              <CardHeader className="pb-2">
                <CardTitle className="text-sm font-medium text-muted-foreground">Enrolled</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="text-3xl font-bold" style={{ color: GREEN_ACCENT }}>{stats.enrolled}</div>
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
                <Select value={statusFilter} onValueChange={setStatusFilter}>
                  <SelectTrigger className="w-full md:w-[200px] bg-white">
                    <SelectValue placeholder="Filter by status" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="all">All Status</SelectItem>
                    <SelectItem value="pending">Pending</SelectItem>
                    <SelectItem value="contacted">Contacted</SelectItem>
                    <SelectItem value="enrolled">Enrolled</SelectItem>
                    <SelectItem value="rejected">Rejected</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </CardContent>
          </Card>
        </div>
      </section>

      {/* Applications List Section */}
      <section className="py-8" style={{ backgroundColor: BEIGE_BACKGROUND }}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Loading State */}
          {isLoading && (
            <Card className="bg-white shadow-sm">
              <CardContent className="py-12">
                <div className="text-center text-muted-foreground">Loading applications...</div>
              </CardContent>
            </Card>
          )}

          {/* Applications List */}
          {!isLoading && (
            <Card className="bg-white shadow-sm">
              <CardHeader>
                <CardTitle className="text-foreground">Applications ({filteredApplications.length})</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {filteredApplications.map((app) => (
                    <div
                      key={app.id}
                      className="flex items-center justify-between p-4 border rounded-lg hover:shadow-md transition-all bg-white"
                    >
                      <div className="flex-1 space-y-1">
                        <div className="flex items-center gap-3">
                          <h3 className="font-semibold text-foreground">
                            {app.first_name} {app.last_name}
                          </h3>
                          <Badge className={getStatusColor(app.status)}>{app.status}</Badge>
                        </div>
                        <p className="text-sm text-muted-foreground">{app.email}</p>
                        <p className="text-sm font-medium" style={{ color: PRIMARY_DARK_BLUE }}>{app.course_name}</p>
                        <p className="text-xs text-muted-foreground">
                          Applied: {new Date(app.submitted_at).toLocaleDateString()}
                        </p>
                      </div>
                      <Button 
                        variant="outline" 
                        size="sm" 
                        onClick={() => handleViewDetails(app)}
                        style={{ 
                          backgroundColor: BEIGE_BACKGROUND, 
                          color: PRIMARY_DARK_BLUE,
                          borderColor: PRIMARY_DARK_BLUE
                        }}
                        className="hover:bg-[#e6e4c4]"
                      >
                        <Eye className="h-4 w-4 mr-2" style={{ color: GREEN_ACCENT }} />
                        View Details
                      </Button>
                    </div>
                  ))}

                  {filteredApplications.length === 0 && (
                    <div className="text-center py-12 text-muted-foreground">
                      {applications.length === 0
                        ? "No applications found. Applications will appear here when submitted."
                        : "No applications found matching your criteria."}
                    </div>
                  )}
                </div>
              </CardContent>
            </Card>
          )}
        </div>
      </section>

      {/* Application Detail Modal */}
      <Dialog open={isDetailOpen} onOpenChange={setIsDetailOpen}>
        <DialogContent className="max-w-2xl max-h-[90vh] overflow-y-auto bg-white">
          {selectedApplication && (
            <>
              <DialogHeader>
                <DialogTitle className="text-2xl text-foreground">Application Details</DialogTitle>
                <DialogDescription className="text-muted-foreground">Application ID: {selectedApplication.id}</DialogDescription>
              </DialogHeader>

              <div className="space-y-6 mt-4">
                {/* Status Update */}
                <div>
                  <Label className="text-foreground">Application Status</Label>
                  <Select
                    value={selectedApplication.status}
                    onValueChange={(value) => handleStatusUpdate(value as Application["status"])}
                  >
                    <SelectTrigger className="bg-white">
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="pending">Pending</SelectItem>
                      <SelectItem value="contacted">Contacted</SelectItem>
                      <SelectItem value="enrolled">Enrolled</SelectItem>
                      <SelectItem value="rejected">Rejected</SelectItem>
                    </SelectContent>
                  </Select>
                </div>

                {/* Applicant Information */}
                <div className="space-y-4">
                  <h3 className="font-semibold text-lg text-foreground">Applicant Information</h3>
                  <div className="grid md:grid-cols-2 gap-4">
                    <div className="space-y-2">
                      <Label className="text-muted-foreground">Full Name</Label>
                      <p className="font-medium text-foreground">
                        {selectedApplication.first_name} {selectedApplication.last_name}
                      </p>
                    </div>
                    <div className="space-y-2">
                      <Label className="text-muted-foreground">Email</Label>
                      <div className="flex items-center gap-2">
                        <Mail className="h-4 w-4" style={{ color: GREEN_ACCENT }} />
                        <p className="font-medium text-foreground">{selectedApplication.email}</p>
                      </div>
                    </div>
                    <div className="space-y-2">
                      <Label className="text-muted-foreground">Phone</Label>
                      <div className="flex items-center gap-2">
                        <Phone className="h-4 w-4" style={{ color: GREEN_ACCENT }} />
                        <p className="font-medium text-foreground">{selectedApplication.phone}</p>
                      </div>
                    </div>
                    {selectedApplication.company && (
                      <div className="space-y-2">
                        <Label className="text-muted-foreground">Company</Label>
                        <div className="flex items-center gap-2">
                          <Building className="h-4 w-4" style={{ color: GREEN_ACCENT }} />
                          <p className="font-medium text-foreground">{selectedApplication.company}</p>
                        </div>
                      </div>
                    )}
                    {selectedApplication.position && (
                      <div className="space-y-2">
                        <Label className="text-muted-foreground">Position</Label>
                        <div className="flex items-center gap-2">
                          <Briefcase className="h-4 w-4" style={{ color: GREEN_ACCENT }} />
                          <p className="font-medium text-foreground">{selectedApplication.position}</p>
                        </div>
                      </div>
                    )}
                  </div>
                </div>

                {/* Course Information */}
                <div className="space-y-2">
                  <Label className="text-muted-foreground">Applied Course</Label>
                  <p className="font-semibold text-lg" style={{ color: PRIMARY_DARK_BLUE }}>{selectedApplication.course_name}</p>
                </div>

                {/* Message */}
                {selectedApplication.message && (
                  <div className="space-y-2">
                    <Label className="text-muted-foreground">Applicant Message</Label>
                    <div className="p-4 rounded-lg" style={{ backgroundColor: BEIGE_BACKGROUND }}>
                      <p className="text-sm text-foreground">{selectedApplication.message}</p>
                    </div>
                  </div>
                )}

                {/* Timeline */}
                <div className="space-y-2">
                  <Label className="text-muted-foreground">Timeline</Label>
                  <div className="space-y-2">
                    <div className="flex items-center gap-2 text-sm">
                      <Calendar className="h-4 w-4" style={{ color: GREEN_ACCENT }} />
                      <span className="text-muted-foreground">Submitted:</span>
                      <span className="font-medium text-foreground">{new Date(selectedApplication.submitted_at).toLocaleString()}</span>
                    </div>
                    {selectedApplication.contacted_at && (
                      <div className="flex items-center gap-2 text-sm">
                        <Calendar className="h-4 w-4" style={{ color: GREEN_ACCENT }} />
                        <span className="text-muted-foreground">Contacted:</span>
                        <span className="font-medium text-foreground">
                          {new Date(selectedApplication.contacted_at).toLocaleString()}
                        </span>
                      </div>
                    )}
                  </div>
                </div>

                {/* Notes */}
                <div className="space-y-2">
                  <Label htmlFor="notes" className="text-foreground">Internal Notes</Label>
                  <Textarea
                    id="notes"
                    placeholder="Add notes about this application..."
                    value={selectedApplication.notes || ""}
                    onChange={(e) => setSelectedApplication({ ...selectedApplication, notes: e.target.value })}
                    onBlur={handleNotesUpdate}
                    rows={4}
                    className="bg-white"
                  />
                  <p className="text-xs text-muted-foreground">Notes are saved automatically when you click away</p>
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
                      borderColor: PRIMARY_DARK_BLUE
                    }}
                  >
                    Close
                  </Button>
                  <Button 
                    className="flex-1"
                    style={{ 
                      backgroundColor: PRIMARY_DARK_BLUE, 
                      color: BEIGE_BACKGROUND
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
