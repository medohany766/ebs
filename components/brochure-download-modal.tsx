"use client"

import type React from "react"

import { useState } from "react"
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription } from "@/components/ui/dialog"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { CheckCircle, Download } from "lucide-react"
import { PRIMARY_DARK_BLUE, BEIGE_BACKGROUND, GREEN_ACCENT } from "@/lib/colors"
import { apiClient } from "@/lib/api"
import { toast } from "sonner"

interface BrochureDownloadModalProps {
  isOpen: boolean
  onClose: () => void
  courseName: string
  courseId?: string
  brochureUrl: string
}

export default function BrochureDownloadModal({ 
  isOpen, 
  onClose, 
  courseName, 
  courseId,
  brochureUrl 
}: BrochureDownloadModalProps) {
  const [submitted, setSubmitted] = useState(false)
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [isDownloading, setIsDownloading] = useState(false)
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
  })

  const handleDownload = async () => {
    try {
      setIsDownloading(true)
      
      // Fetch the file as a blob for proper download support
      const response = await fetch(brochureUrl)
      if (!response.ok) {
        throw new Error('Failed to fetch brochure')
      }
      
      const blob = await response.blob()
      const blobUrl = window.URL.createObjectURL(blob)
      
      // Create a temporary anchor element to trigger download
      const link = document.createElement('a')
      link.href = blobUrl
      link.download = `${courseName.replace(/[^a-z0-9]/gi, '_').toLowerCase()}_brochure.pdf`
      
      // Append to body, click, and remove
      document.body.appendChild(link)
      link.click()
      document.body.removeChild(link)
      
      // Clean up the blob URL after a short delay
      setTimeout(() => window.URL.revokeObjectURL(blobUrl), 100)
      
      toast.success("Brochure downloaded successfully!")
    } catch (error) {
      console.error('Error downloading brochure:', error)
      toast.error("Failed to download brochure. Please try again.")
    } finally {
      setIsDownloading(false)
    }
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setIsSubmitting(true)

    try {
      // Validate email format
      const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
      if (!emailRegex.test(formData.email)) {
        toast.error("Please enter a valid email address")
        setIsSubmitting(false)
        return
      }

      await apiClient.createBrochureDownload({
        name: formData.name,
        phone: formData.phone,
        email: formData.email,
        course_id: courseId ? parseInt(courseId) : undefined,
        course_name: courseName,
      })

      setSubmitted(true)
      
      // Trigger download after successful submission
      setTimeout(() => {
        handleDownload()
      }, 500)
    } catch (error: any) {
      console.error("Error submitting download request:", error)
      toast.error(error.message || "Failed to submit information. Please try again.")
    } finally {
      setIsSubmitting(false)
    }
  }

  const handleClose = () => {
    setSubmitted(false)
    setFormData({
      name: "",
      email: "",
      phone: "",
    })
    onClose()
  }

  return (
    <Dialog open={isOpen} onOpenChange={handleClose}>
      <DialogContent className="max-w-lg">
        {!submitted ? (
          <>
            <DialogHeader>
              <DialogTitle className="text-2xl">Download Brochure</DialogTitle>
              <DialogDescription>
                Please provide your information to download the brochure for
                <br />
                <span className="font-semibold text-foreground">{courseName}</span>
              </DialogDescription>
            </DialogHeader>

            <form onSubmit={handleSubmit} className="space-y-4 mt-4">
              <div>
                <Label htmlFor="name">Name *</Label>
                <Input
                  id="name"
                  required
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  placeholder="John Doe"
                />
              </div>

              <div>
                <Label htmlFor="email">Email *</Label>
                <Input
                  id="email"
                  type="email"
                  required
                  value={formData.email}
                  onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                  placeholder="john.doe@example.com"
                />
              </div>

              <div>
                <Label htmlFor="phone">Phone *</Label>
                <Input
                  id="phone"
                  type="tel"
                  required
                  value={formData.phone}
                  onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                  placeholder="+1 (555) 123-4567"
                />
              </div>

              <div className="flex gap-3 pt-4">
                <Button 
                  type="button" 
                  variant="outline" 
                  onClick={handleClose} 
                  className="flex-1 bg-transparent" 
                  disabled={isSubmitting}
                >
                  Cancel
                </Button>
                <Button 
                  type="submit" 
                  className="flex-1" 
                  disabled={isSubmitting}
                  style={{ backgroundColor: PRIMARY_DARK_BLUE, color: BEIGE_BACKGROUND }}
                >
                  {isSubmitting ? "Processing..." : "Download Brochure"}
                </Button>
              </div>
            </form>
          </>
        ) : (
          <div className="text-center py-8">
            <div className="flex justify-center mb-4">
              <div className="w-16 h-16 rounded-full bg-accent/10 flex items-center justify-center">
                <CheckCircle className="text-accent" size={32} style={{ color: GREEN_ACCENT }} />
              </div>
            </div>
            <DialogTitle className="text-2xl mb-2">Download Started!</DialogTitle>
            <DialogDescription className="text-base mb-6">
              Your brochure download should begin shortly.
              <br />
              <span className="font-semibold text-foreground">{courseName}</span>
            </DialogDescription>
            <Button 
              onClick={handleClose} 
              className="w-full"
              style={{ backgroundColor: PRIMARY_DARK_BLUE, color: BEIGE_BACKGROUND }}
            >
              Close
            </Button>
          </div>
        )}
      </DialogContent>
    </Dialog>
  )
}
