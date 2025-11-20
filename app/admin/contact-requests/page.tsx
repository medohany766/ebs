"use client"

import { useEffect, useMemo, useState } from "react"
import { toast } from "sonner"
import { Mail, Phone, Calendar, StickyNote, Eye, Search, Filter } from "lucide-react"

import { apiClient } from "@/lib/api"
import { PRIMARY_DARK_BLUE, BEIGE_BACKGROUND, GREEN_ACCENT } from "@/lib/colors"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Badge } from "@/components/ui/badge"
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from "@/components/ui/dialog"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { Skeleton } from "@/components/ui/skeleton"

type ContactStatus = "new" | "in_progress" | "resolved" | "closed"

interface ContactRequest {
  id: number
  name: string
  email: string
  phone?: string | null
  subject: string
  message: string
  status: ContactStatus
  notes?: string | null
  handled_at?: string | null
  created_at: string
  updated_at: string
}

const statusOptions: { value: ContactStatus; label: string }[] = [
  { value: "new", label: "New" },
  { value: "in_progress", label: "In Progress" },
  { value: "resolved", label: "Resolved" },
  { value: "closed", label: "Closed" },
]

const statusStyles: Record<ContactStatus, string> = {
  new: "bg-primary/10 text-primary",
  in_progress: "bg-blue-500/10 text-blue-600 dark:text-blue-300",
  resolved: "bg-green-500/10 text-green-600 dark:text-green-300",
  closed: "bg-muted text-muted-foreground",
}

export default function AdminContactRequestsPage() {
  const [requests, setRequests] = useState<ContactRequest[]>([])
  const [isLoading, setIsLoading] = useState(true)
  const [searchQuery, setSearchQuery] = useState("")
  const [statusFilter, setStatusFilter] = useState<ContactStatus | "all">("all")
  const [selectedRequest, setSelectedRequest] = useState<ContactRequest | null>(null)
  const [isDetailOpen, setIsDetailOpen] = useState(false)
  const [isUpdating, setIsUpdating] = useState(false)
  const [notesDraft, setNotesDraft] = useState("")

  useEffect(() => {
    const loadRequests = async () => {
      try {
        setIsLoading(true)
        const data = await apiClient.adminGetContactRequests()
        setRequests(data)
      } catch (error: any) {
        console.error("Failed to load contact requests:", error)
        toast.error(error?.message || "Unable to load contact requests.")
      } finally {
        setIsLoading(false)
      }
    }

    loadRequests()
  }, [])

  const filteredRequests = useMemo(() => {
    return requests.filter((request) => {
      const matchesStatus = statusFilter === "all" || request.status === statusFilter
      const query = searchQuery.trim().toLowerCase()
      if (!query) return matchesStatus

      const haystack = [
        request.name,
        request.email,
        request.phone,
        request.subject,
        request.message,
      ]
        .filter(Boolean)
        .join(" ")
        .toLowerCase()

      return matchesStatus && haystack.includes(query)
    })
  }, [requests, statusFilter, searchQuery])

  const stats = useMemo(
    () => ({
      total: requests.length,
      new: requests.filter((r) => r.status === "new").length,
      inProgress: requests.filter((r) => r.status === "in_progress").length,
      resolved: requests.filter((r) => r.status === "resolved").length,
    }),
    [requests],
  )

  useEffect(() => {
    if (selectedRequest) {
      setNotesDraft(selectedRequest.notes ?? "")
    } else {
      setNotesDraft("")
    }
  }, [selectedRequest])

  const openDetails = (request: ContactRequest) => {
    setSelectedRequest(request)
    setIsDetailOpen(true)
  }

  const applyUpdate = (updated: ContactRequest) => {
    setRequests((prev) => prev.map((req) => (req.id === updated.id ? updated : req)))
    setSelectedRequest(updated)
  }

  const handleStatusChange = async (status: ContactStatus) => {
    if (!selectedRequest) return
    if (selectedRequest.status === status) return

    try {
      setIsUpdating(true)
      const payload: { status: ContactStatus; handled_at?: string | null } = { status }

      if (status === "resolved" || status === "closed") {
        payload.handled_at = selectedRequest.handled_at || new Date().toISOString()
      }

      const updated = await apiClient.adminUpdateContactRequest(selectedRequest.id, payload)
      toast.success("Status updated.")
      applyUpdate(updated)
    } catch (error: any) {
      console.error("Failed to update status:", error)
      toast.error(error?.message || "Failed to update status.")
    } finally {
      setIsUpdating(false)
    }
  }

  const handleNotesBlur = async (notes: string) => {
    if (!selectedRequest) return
    if ((selectedRequest.notes || "") === notes) return

    try {
      setIsUpdating(true)
      const updated = await apiClient.adminUpdateContactRequest(selectedRequest.id, {
        status: selectedRequest.status,
        notes,
        handled_at: selectedRequest.handled_at ?? undefined,
      })
      toast.success("Notes saved.")
      applyUpdate(updated)
    } catch (error: any) {
      console.error("Failed to update notes:", error)
      toast.error(error?.message || "Failed to save notes.")
    } finally {
      setIsUpdating(false)
    }
  }

  return (
    <div className="min-h-screen bg-background" style={{ backgroundColor: BEIGE_BACKGROUND }}>
      {/* Hero Section */}
      <section className="py-12" style={{ backgroundColor: PRIMARY_DARK_BLUE }}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center text-white">
            <h1 className="text-4xl md:text-5xl font-bold mb-4 text-balance">Contact Requests</h1>
            <p className="text-xl text-white/80">Manage inbound messages sent through the contact form.</p>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-8" style={{ backgroundColor: BEIGE_BACKGROUND }}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid gap-4 md:grid-cols-4">
            <Card className="bg-white shadow-sm">
              <CardHeader className="pb-2">
                <CardTitle className="text-sm text-muted-foreground">Total Requests</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="text-3xl font-bold text-foreground">{stats.total}</div>
              </CardContent>
            </Card>
            <Card className="bg-white shadow-sm">
              <CardHeader className="pb-2">
                <CardTitle className="text-sm text-muted-foreground">New</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="text-3xl font-bold" style={{ color: PRIMARY_DARK_BLUE }}>{stats.new}</div>
              </CardContent>
            </Card>
            <Card className="bg-white shadow-sm">
              <CardHeader className="pb-2">
                <CardTitle className="text-sm text-muted-foreground">In Progress</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="text-3xl font-bold text-blue-600">{stats.inProgress}</div>
              </CardContent>
            </Card>
            <Card className="bg-white shadow-sm">
              <CardHeader className="pb-2">
                <CardTitle className="text-sm text-muted-foreground">Resolved</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="text-3xl font-bold" style={{ color: GREEN_ACCENT }}>{stats.resolved}</div>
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
                    placeholder="Search by name, email, subject, or message..."
                    className="pl-9 bg-white"
                    value={searchQuery}
                    onChange={(event) => setSearchQuery(event.target.value)}
                  />
                </div>
                <Select value={statusFilter} onValueChange={(value) => setStatusFilter(value as ContactStatus | "all")}>
                  <SelectTrigger className="w-full md:w-[200px] bg-white">
                    <SelectValue placeholder="Filter by status" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="all">
                      <Filter className="mr-2 h-4 w-4" style={{ color: GREEN_ACCENT }} />
                      All Status
                    </SelectItem>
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

      {/* Contact Requests List Section */}
      <section className="py-8" style={{ backgroundColor: BEIGE_BACKGROUND }}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {isLoading ? (
            <div className="grid gap-4 md:grid-cols-2">
              {Array.from({ length: 4 }).map((_, idx) => (
                <Card key={idx} className="bg-white shadow-sm">
                  <CardContent className="p-6 space-y-4">
                    <Skeleton className="h-4 w-1/3" />
                    <Skeleton className="h-6 w-3/4" />
                    <Skeleton className="h-16 w-full" />
                    <div className="flex gap-2">
                      <Skeleton className="h-8 w-24" />
                      <Skeleton className="h-8 w-24" />
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          ) : (
            <Card className="bg-white shadow-sm">
              <CardHeader>
                <CardTitle className="text-foreground">Requests ({filteredRequests.length})</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {filteredRequests.map((request) => (
                    <div
                      key={request.id}
                      className="flex flex-col gap-3 rounded-lg border p-4 md:flex-row md:items-center md:justify-between hover:shadow-md transition-all bg-white"
                    >
                      <div className="space-y-1">
                        <div className="flex items-center gap-3">
                          <h3 className="text-lg font-semibold text-foreground">{request.name}</h3>
                          <Badge className={statusStyles[request.status]}>{request.status.replace("_", " ")}</Badge>
                        </div>
                        <div className="flex flex-wrap items-center gap-4 text-sm text-muted-foreground">
                          <span className="flex items-center gap-1">
                            <Mail className="h-4 w-4" style={{ color: GREEN_ACCENT }} />
                            {request.email}
                          </span>
                          {request.phone && (
                            <span className="flex items-center gap-1">
                              <Phone className="h-4 w-4" style={{ color: GREEN_ACCENT }} />
                              {request.phone}
                            </span>
                          )}
                          <span className="flex items-center gap-1">
                            <Calendar className="h-4 w-4" style={{ color: GREEN_ACCENT }} />
                            {new Date(request.created_at).toLocaleString()}
                          </span>
                        </div>
                        <p className="text-sm font-medium" style={{ color: PRIMARY_DARK_BLUE }}>{request.subject}</p>
                      </div>
                      <Button 
                        variant="outline" 
                        size="sm" 
                        onClick={() => openDetails(request)}
                        style={{ 
                          backgroundColor: BEIGE_BACKGROUND, 
                          color: PRIMARY_DARK_BLUE,
                          borderColor: PRIMARY_DARK_BLUE
                        }}
                        className="hover:bg-[#e6e4c4]"
                      >
                        <Eye className="mr-2 h-4 w-4" style={{ color: GREEN_ACCENT }} />
                        View Details
                      </Button>
                    </div>
                  ))}

                  {filteredRequests.length === 0 && (
                    <div className="rounded-lg border border-dashed py-12 text-center text-muted-foreground bg-white">
                      {requests.length === 0 ? "No contact requests yet." : "No requests match your filters."}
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
          {selectedRequest && (
            <>
              <DialogHeader>
                <DialogTitle className="text-2xl text-foreground">Contact Request Details</DialogTitle>
                <DialogDescription className="text-muted-foreground">Request ID: {selectedRequest.id}</DialogDescription>
              </DialogHeader>

              <div className="space-y-6">
                <div className="grid gap-4 md:grid-cols-2">
                  <div className="space-y-2">
                    <Label className="text-foreground">Status</Label>
                    <Select
                      value={selectedRequest.status}
                      onValueChange={(value) => handleStatusChange(value as ContactStatus)}
                      disabled={isUpdating}
                    >
                      <SelectTrigger className="bg-white">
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
                  </div>
                  <div className="space-y-2">
                    <Label className="text-foreground">Submitted</Label>
                    <div className="rounded-md border px-3 py-2 text-sm text-foreground" style={{ backgroundColor: BEIGE_BACKGROUND }}>
                      {new Date(selectedRequest.created_at).toLocaleString()}
                    </div>
                  </div>
                  {selectedRequest.handled_at && (
                    <div className="space-y-2">
                      <Label className="text-foreground">Handled</Label>
                      <div className="rounded-md border px-3 py-2 text-sm text-foreground" style={{ backgroundColor: BEIGE_BACKGROUND }}>
                        {new Date(selectedRequest.handled_at).toLocaleString()}
                      </div>
                    </div>
                  )}
                </div>

                <div className="grid gap-4 md:grid-cols-2">
                  <div className="space-y-2">
                    <Label className="text-foreground">Name</Label>
                    <div className="rounded-md border px-3 py-2 text-sm text-foreground" style={{ backgroundColor: BEIGE_BACKGROUND }}>{selectedRequest.name}</div>
                  </div>
                  <div className="space-y-2">
                    <Label className="text-foreground">Email</Label>
                    <div className="rounded-md border px-3 py-2 text-sm text-foreground flex items-center gap-2" style={{ backgroundColor: BEIGE_BACKGROUND }}>
                      <Mail className="h-4 w-4" style={{ color: GREEN_ACCENT }} />
                      {selectedRequest.email}
                    </div>
                  </div>
                  {selectedRequest.phone && (
                    <div className="space-y-2">
                      <Label className="text-foreground">Phone</Label>
                      <div className="rounded-md border px-3 py-2 text-sm text-foreground flex items-center gap-2" style={{ backgroundColor: BEIGE_BACKGROUND }}>
                        <Phone className="h-4 w-4" style={{ color: GREEN_ACCENT }} />
                        {selectedRequest.phone}
                      </div>
                    </div>
                  )}
                  <div className="space-y-2 md:col-span-2">
                    <Label className="text-foreground">Subject</Label>
                    <div className="rounded-md border px-3 py-2 text-sm text-foreground" style={{ backgroundColor: BEIGE_BACKGROUND }}>{selectedRequest.subject}</div>
                  </div>
                </div>

                <div className="space-y-2">
                  <Label className="text-foreground">Message</Label>
                  <div className="rounded-md border px-3 py-4 text-sm leading-relaxed whitespace-pre-wrap text-foreground" style={{ backgroundColor: BEIGE_BACKGROUND }}>
                    {selectedRequest.message}
                  </div>
                </div>

                <div className="space-y-2">
                  <Label htmlFor="contact-notes" className="flex items-center gap-2 text-foreground">
                    <StickyNote className="h-4 w-4" style={{ color: GREEN_ACCENT }} />
                    Internal Notes
                  </Label>
                  <Textarea
                    id="contact-notes"
                    placeholder="Add internal notes for your team..."
                    value={notesDraft}
                    onChange={(event) => setNotesDraft(event.target.value)}
                    onBlur={() => handleNotesBlur(notesDraft)}
                    rows={4}
                    className="bg-white"
                  />
                  <p className="text-xs text-muted-foreground">
                    Notes are saved automatically when you click or tab away.
                  </p>
                </div>

                <div className="flex justify-end">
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
              </div>
            </>
          )}
        </DialogContent>
      </Dialog>
    </div>
  )
}

