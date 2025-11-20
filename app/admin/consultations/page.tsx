"use client"

import { useEffect, useMemo, useState } from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Input } from "@/components/ui/input"
import { Button } from "@/components/ui/button"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from "@/components/ui/dialog"
import { Label } from "@/components/ui/label"
import { Separator } from "@/components/ui/separator"
import { ScrollArea } from "@/components/ui/scroll-area"
import { apiClient } from "@/lib/api"
import { PRIMARY_DARK_BLUE, BEIGE_BACKGROUND, GREEN_ACCENT } from "@/lib/colors"
import { toast } from "sonner"
import { Search, Eye, Mail, Building, Briefcase, Calendar, Clock, Sparkles, Handshake, Users } from "lucide-react"

type ConsultationStatus = "pending" | "contacted" | "completed" | "cancelled"

interface Consultation {
  id: number
  full_name: string
  work_email: string
  company_name: string | null
  industry: string | null
  company_size: string | null
  interested_in: string[] | null
  additional_comments: string | null
  preferred_time: string | null
  status: ConsultationStatus
  submitted_at: string
  created_at: string
  updated_at: string
}

const statusOptions: { value: ConsultationStatus; label: string }[] = [
  { value: "pending", label: "Pending" },
  { value: "contacted", label: "Contacted" },
  { value: "completed", label: "Completed" },
  { value: "cancelled", label: "Cancelled" },
]

const statusStyles: Record<ConsultationStatus, string> = {
  pending: "bg-yellow-500/10 text-yellow-700 dark:text-yellow-400",
  contacted: "bg-blue-500/10 text-blue-700 dark:text-blue-400",
  completed: "bg-green-500/10 text-green-700 dark:text-green-400",
  cancelled: "bg-red-500/10 text-red-700 dark:text-red-400",
}

export default function ConsultationsPage() {
  const [consultations, setConsultations] = useState<Consultation[]>([])
  const [isLoading, setIsLoading] = useState(true)
  const [searchQuery, setSearchQuery] = useState("")
  const [statusFilter, setStatusFilter] = useState<ConsultationStatus | "all">("all")
  const [selectedConsultation, setSelectedConsultation] = useState<Consultation | null>(null)
  const [isDetailOpen, setIsDetailOpen] = useState(false)
  const [isUpdatingStatus, setIsUpdatingStatus] = useState(false)

  useEffect(() => {
    const fetchConsultations = async () => {
      try {
        setIsLoading(true)
        const data = await apiClient.adminGetConsultations()
        setConsultations(data)
      } catch (error: any) {
        console.error("Error fetching consultations:", error)
        toast.error("Failed to load consultations. Please refresh the page.")
      } finally {
        setIsLoading(false)
      }
    }

    fetchConsultations()
  }, [])

  const filteredConsultations = useMemo(() => {
    return consultations.filter((consultation) => {
      const searchTarget = [
        consultation.full_name,
        consultation.work_email,
        consultation.company_name,
        consultation.industry,
      ]
        .filter(Boolean)
        .join(" ")
        .toLowerCase()

      const matchesSearch = searchTarget.includes(searchQuery.toLowerCase())
      const matchesStatus = statusFilter === "all" || consultation.status === statusFilter
      return matchesSearch && matchesStatus
    })
  }, [consultations, searchQuery, statusFilter])

  const stats = useMemo(
    () => ({
      total: consultations.length,
      pending: consultations.filter((c) => c.status === "pending").length,
      contacted: consultations.filter((c) => c.status === "contacted").length,
      completed: consultations.filter((c) => c.status === "completed").length,
      cancelled: consultations.filter((c) => c.status === "cancelled").length,
    }),
    [consultations],
  )

  const handleViewDetails = (consultation: Consultation) => {
    setSelectedConsultation(consultation)
    setIsDetailOpen(true)
  }

  const handleStatusUpdate = async (status: ConsultationStatus) => {
    if (!selectedConsultation || selectedConsultation.status === status) return

    try {
      setIsUpdatingStatus(true)
      const updated = await apiClient.adminUpdateConsultation(selectedConsultation.id, {
        status,
      })

      setConsultations((prev) => prev.map((c) => (c.id === updated.id ? updated : c)))
      setSelectedConsultation(updated)
      toast.success("Consultation status updated.")
    } catch (error: any) {
      console.error("Error updating consultation:", error)
      toast.error(error.message || "Failed to update status. Please try again.")
    } finally {
      setIsUpdatingStatus(false)
    }
  }

  const renderInterestedIn = (items: string[] | null) => {
    if (!items || items.length === 0) {
      return <p className="text-sm text-muted-foreground">No interests selected</p>
    }

    return (
      <div className="flex flex-wrap gap-2">
        {items.map((item) => (
          <Badge 
            key={item} 
            variant="secondary" 
            className="capitalize"
            style={{ backgroundColor: BEIGE_BACKGROUND, color: PRIMARY_DARK_BLUE }}
          >
            {item.replace(/_/g, " ")}
          </Badge>
        ))}
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-background" style={{ backgroundColor: BEIGE_BACKGROUND }}>
      {/* Hero Section */}
      <section className="py-12" style={{ backgroundColor: PRIMARY_DARK_BLUE }}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center text-white">
            <h1 className="text-4xl md:text-5xl font-bold mb-4 text-balance">Consultation Requests</h1>
            <p className="text-xl text-white/80">
              Review and manage consultation requests submitted from executive track pages.
            </p>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-8" style={{ backgroundColor: BEIGE_BACKGROUND }}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid gap-4 md:grid-cols-5">
            <Card className="bg-white shadow-sm">
              <CardHeader className="pb-2">
                <CardTitle className="text-sm font-medium text-muted-foreground">Total Requests</CardTitle>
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
                <CardTitle className="text-sm font-medium text-muted-foreground">Completed</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="text-3xl font-bold" style={{ color: GREEN_ACCENT }}>{stats.completed}</div>
              </CardContent>
            </Card>
            <Card className="bg-white shadow-sm">
              <CardHeader className="pb-2">
                <CardTitle className="text-sm font-medium text-muted-foreground">Cancelled</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="text-3xl font-bold text-red-600">{stats.cancelled}</div>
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
                    placeholder="Search by name, email, company, or industry..."
                    value={searchQuery}
                    onChange={(event) => setSearchQuery(event.target.value)}
                    className="pl-9 bg-white"
                  />
                </div>
                <Select value={statusFilter} onValueChange={(value) => setStatusFilter(value as ConsultationStatus | "all")}>
                  <SelectTrigger className="w-full md:w-[200px] bg-white">
                    <SelectValue placeholder="Filter by status" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="all">All Status</SelectItem>
                    {statusOptions.map((option) => (
                      <SelectItem key={option.value} value={option.value}>
                        {option.label}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
            </CardContent>
          </Card>
        </div>
      </section>

      {/* Consultations List Section */}
      <section className="pt-8" style={{ backgroundColor: BEIGE_BACKGROUND }}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {isLoading ? (
            <Card className="bg-white shadow-sm">
              <CardContent className="py-12">
                <div className="text-center text-muted-foreground">Loading consultations...</div>
              </CardContent>
            </Card>
          ) : (
            <Card className="bg-white shadow-sm">
              <CardHeader>
                <CardTitle className="text-foreground">Consultations ({filteredConsultations.length})</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {filteredConsultations.map((consultation) => (
                    <div
                      key={consultation.id}
                      className="flex flex-col gap-4 rounded-lg border p-4 transition-all hover:shadow-md bg-white md:flex-row md:items-center md:justify-between"
                    >
                      <div className="flex-1 space-y-2">
                        <div className="flex flex-wrap items-center gap-2">
                          <h3 className="text-lg font-semibold text-foreground">{consultation.full_name}</h3>
                          <Badge className={statusStyles[consultation.status]}>{consultation.status}</Badge>
                          {consultation.company_name && (
                            <Badge variant="outline" className="flex items-center gap-1" style={{ backgroundColor: BEIGE_BACKGROUND, borderColor: PRIMARY_DARK_BLUE, color: PRIMARY_DARK_BLUE }}>
                              <Building className="h-3.5 w-3.5" style={{ color: GREEN_ACCENT }} />
                              {consultation.company_name}
                            </Badge>
                          )}
                        </div>
                        <div className="flex flex-wrap items-center gap-4 text-sm text-muted-foreground">
                          <span className="flex items-center gap-1">
                            <Mail className="h-4 w-4" style={{ color: GREEN_ACCENT }} />
                            {consultation.work_email}
                          </span>
                          {consultation.industry && (
                            <span className="flex items-center gap-1">
                              <Briefcase className="h-4 w-4" style={{ color: GREEN_ACCENT }} />
                              {consultation.industry}
                            </span>
                          )}
                          <span className="flex items-center gap-1">
                            <Calendar className="h-4 w-4" style={{ color: GREEN_ACCENT }} />
                            {new Date(consultation.submitted_at).toLocaleString()}
                          </span>
                        </div>
                        {consultation.interested_in && consultation.interested_in.length > 0 && (
                          <div className="flex flex-wrap items-center gap-2 text-sm">
                            <Sparkles className="h-4 w-4" style={{ color: GREEN_ACCENT }} />
                            {consultation.interested_in.slice(0, 3).map((interest) => (
                              <Badge key={interest} variant="secondary" className="capitalize" style={{ backgroundColor: BEIGE_BACKGROUND, color: PRIMARY_DARK_BLUE }}>
                                {interest.replace(/_/g, " ")}
                              </Badge>
                            ))}
                            {consultation.interested_in.length > 3 && (
                              <span className="text-xs text-muted-foreground">
                                +{consultation.interested_in.length - 3} more
                              </span>
                            )}
                          </div>
                        )}
                      </div>
                      <Button 
                        variant="outline" 
                        size="sm" 
                        onClick={() => handleViewDetails(consultation)}
                        style={{ 
                          backgroundColor: BEIGE_BACKGROUND, 
                          color: PRIMARY_DARK_BLUE,
                          borderColor: PRIMARY_DARK_BLUE
                        }}
                        className="hover:bg-[#e6e4c4]"
                      >
                        <Eye className="mr-2 h-4 w-4" style={{ color: GREEN_ACCENT }} />
                        View details
                      </Button>
                    </div>
                  ))}

                  {filteredConsultations.length === 0 && (
                    <div className="rounded-lg border border-dashed p-12 text-center text-muted-foreground bg-white">
                      {consultations.length === 0
                        ? "No consultation requests yet. Submissions from the corporate track will appear here."
                        : "No consultations match your filters. Try adjusting the search or status."}
                    </div>
                  )}
                </div>
              </CardContent>
            </Card>
          )}
        </div>
      </section>

      <Dialog open={isDetailOpen} onOpenChange={setIsDetailOpen}>
        <DialogContent className="max-w-3xl bg-white">
          {selectedConsultation && (
            <>
              <DialogHeader>
                <DialogTitle className="text-2xl text-foreground">Consultation Details</DialogTitle>
                <DialogDescription className="text-muted-foreground">Request ID: {selectedConsultation.id}</DialogDescription>
              </DialogHeader>
              <ScrollArea className="max-h-[70vh] pr-4">
                <div className="space-y-6 py-2">
                  <section className="space-y-3">
                    <Label className="text-foreground">Status</Label>
                    <Select
                      value={selectedConsultation.status}
                      onValueChange={(value) => handleStatusUpdate(value as ConsultationStatus)}
                      disabled={isUpdatingStatus}
                    >
                      <SelectTrigger className="w-full md:w-60 bg-white">
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        {statusOptions.map((option) => (
                          <SelectItem key={option.value} value={option.value}>
                            {option.label}
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                    {isUpdatingStatus && <p className="text-xs text-muted-foreground">Updating status…</p>}
                  </section>

                  <Separator />

                  <section className="space-y-3">
                    <h3 className="text-lg font-semibold text-foreground">Contact Information</h3>
                    <div className="grid gap-4 md:grid-cols-2">
                      <div className="space-y-1.5">
                        <Label className="text-xs uppercase text-muted-foreground">Full name</Label>
                        <p className="font-medium text-foreground">{selectedConsultation.full_name}</p>
                      </div>
                      <div className="space-y-1.5">
                        <Label className="text-xs uppercase text-muted-foreground">Work email</Label>
                        <p className="flex items-center gap-2 font-medium text-foreground">
                          <Mail className="h-4 w-4" style={{ color: GREEN_ACCENT }} />
                          {selectedConsultation.work_email}
                        </p>
                      </div>
                      {selectedConsultation.company_name && (
                        <div className="space-y-1.5">
                          <Label className="text-xs uppercase text-muted-foreground">Company</Label>
                          <p className="flex items-center gap-2 font-medium text-foreground">
                            <Building className="h-4 w-4" style={{ color: GREEN_ACCENT }} />
                            {selectedConsultation.company_name}
                          </p>
                        </div>
                      )}
                      {selectedConsultation.company_size && (
                        <div className="space-y-1.5">
                          <Label className="text-xs uppercase text-muted-foreground">Company size</Label>
                          <p className="flex items-center gap-2 font-medium text-foreground">
                            <Users className="h-4 w-4" style={{ color: GREEN_ACCENT }} />
                            {selectedConsultation.company_size}
                          </p>
                        </div>
                      )}
                      {selectedConsultation.industry && (
                        <div className="space-y-1.5">
                          <Label className="text-xs uppercase text-muted-foreground">Industry</Label>
                          <p className="flex items-center gap-2 font-medium text-foreground">
                            <Briefcase className="h-4 w-4" style={{ color: GREEN_ACCENT }} />
                            {selectedConsultation.industry}
                          </p>
                        </div>
                      )}
                      {selectedConsultation.preferred_time && (
                        <div className="space-y-1.5">
                          <Label className="text-xs uppercase text-muted-foreground">Preferred time</Label>
                          <p className="flex items-center gap-2 font-medium text-foreground">
                            <Clock className="h-4 w-4" style={{ color: GREEN_ACCENT }} />
                            {selectedConsultation.preferred_time}
                          </p>
                        </div>
                      )}
                    </div>
                  </section>

                  <Separator />

                  <section className="space-y-3">
                    <h3 className="text-lg font-semibold text-foreground">Areas of Interest</h3>
                    {renderInterestedIn(selectedConsultation.interested_in)}
                  </section>

                  {selectedConsultation.additional_comments && (
                    <>
                      <Separator />
                      <section className="space-y-3">
                        <h3 className="text-lg font-semibold text-foreground">Additional Comments</h3>
                        <div className="rounded-lg p-4 text-sm leading-relaxed text-foreground" style={{ backgroundColor: BEIGE_BACKGROUND }}>
                          {selectedConsultation.additional_comments}
                        </div>
                      </section>
                    </>
                  )}

                  <Separator />

                  <section className="space-y-2">
                    <h3 className="text-lg font-semibold text-foreground">Timeline</h3>
                    <div className="space-y-2 text-sm text-muted-foreground">
                      <p className="flex items-center gap-2">
                        <Calendar className="h-4 w-4" style={{ color: GREEN_ACCENT }} />
                        Submitted:{" "}
                        <span className="font-medium text-foreground">
                          {new Date(selectedConsultation.submitted_at).toLocaleString()}
                        </span>
                      </p>
                      <p className="flex items-center gap-2">
                        <Handshake className="h-4 w-4" style={{ color: GREEN_ACCENT }} />
                        Last update:{" "}
                        <span className="font-medium text-foreground">
                          {new Date(selectedConsultation.updated_at).toLocaleString()}
                        </span>
                      </p>
                    </div>
                  </section>
                </div>
              </ScrollArea>
              <div className="flex justify-end gap-3 pt-4">
                <Button 
                  variant="outline" 
                  onClick={() => setIsDetailOpen(false)}
                  style={{ 
                    backgroundColor: BEIGE_BACKGROUND, 
                    color: PRIMARY_DARK_BLUE,
                    borderColor: PRIMARY_DARK_BLUE
                  }}
                >
                  Close
                </Button>
              </div>
            </>
          )}
        </DialogContent>
      </Dialog>
    </div>
  )
}

