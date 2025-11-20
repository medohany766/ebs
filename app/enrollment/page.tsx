"use client"

import { useState } from "react"
import { Card } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import Link from "next/link"
import { ArrowLeft, CheckCircle } from "lucide-react"

export default function EnrollmentPage() {
  const [step, setStep] = useState(1)
  const [formData, setFormData] = useState({
    fullName: "",
    email: "",
    phone: "",
    company: "",
    position: "",
    track: "executive",
    experience: "intermediate",
  })

  const handleInputChange = (e) => {
    const { name, value } = e.target
    setFormData((prev) => ({ ...prev, [name]: value }))
  }

  const handleNext = () => {
    if (step < 3) setStep(step + 1)
  }

  const handleSubmit = () => {
    console.log("Form submitted:", formData)
    setStep(4)
  }

  return (
    <div className="min-h-screen bg-background">
      <div className="max-w-2xl mx-auto px-4 py-12">
        {/* Back Link */}
        <Link href="/" className="flex items-center gap-2 text-muted-foreground hover:text-foreground mb-8 transition">
          <ArrowLeft size={20} />
          Back to Home
        </Link>

        {/* Form Container */}
        {step < 4 ? (
          <Card className="p-8 md:p-12">
            {/* Progress Indicator */}
            <div className="mb-8">
              <div className="flex items-center justify-between mb-4">
                <h1 className="text-3xl font-bold text-foreground">Enroll Now</h1>
                <span className="text-sm font-medium text-muted-foreground">Step {step} of 3</span>
              </div>
              <div className="flex gap-2">
                {[1, 2, 3].map((s) => (
                  <div
                    key={s}
                    className={`h-2 flex-1 rounded-full transition-colors ${s <= step ? "bg-primary" : "bg-secondary"}`}
                  />
                ))}
              </div>
            </div>

            {/* Step 1: Personal Information */}
            {step === 1 && (
              <div>
                <h2 className="text-xl font-bold text-foreground mb-6">Personal Information</h2>
                <div className="space-y-4">
                  <div>
                    <label className="block text-sm font-medium text-foreground mb-2">Full Name</label>
                    <input
                      type="text"
                      name="fullName"
                      value={formData.fullName}
                      onChange={handleInputChange}
                      placeholder="Enter your full name"
                      className="w-full px-4 py-2 rounded-lg border border-border bg-input text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-foreground mb-2">Email Address</label>
                    <input
                      type="email"
                      name="email"
                      value={formData.email}
                      onChange={handleInputChange}
                      placeholder="your@email.com"
                      className="w-full px-4 py-2 rounded-lg border border-border bg-input text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-foreground mb-2">Phone Number</label>
                    <input
                      type="tel"
                      name="phone"
                      value={formData.phone}
                      onChange={handleInputChange}
                      placeholder="(555) 123-4567"
                      className="w-full px-4 py-2 rounded-lg border border-border bg-input text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary"
                    />
                  </div>
                </div>
              </div>
            )}

            {/* Step 2: Professional Background */}
            {step === 2 && (
              <div>
                <h2 className="text-xl font-bold text-foreground mb-6">Professional Background</h2>
                <div className="space-y-4">
                  <div>
                    <label className="block text-sm font-medium text-foreground mb-2">Company Name</label>
                    <input
                      type="text"
                      name="company"
                      value={formData.company}
                      onChange={handleInputChange}
                      placeholder="Your organization"
                      className="w-full px-4 py-2 rounded-lg border border-border bg-input text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-foreground mb-2">Current Position</label>
                    <input
                      type="text"
                      name="position"
                      value={formData.position}
                      onChange={handleInputChange}
                      placeholder="e.g., Manager, Director"
                      className="w-full px-4 py-2 rounded-lg border border-border bg-input text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-foreground mb-2">
                      Professional Experience Level
                    </label>
                    <select
                      name="experience"
                      value={formData.experience}
                      onChange={handleInputChange}
                      className="w-full px-4 py-2 rounded-lg border border-border bg-input text-foreground focus:outline-none focus:ring-2 focus:ring-primary"
                    >
                      <option value="entry">Entry Level (0-2 years)</option>
                      <option value="intermediate">Intermediate (3-7 years)</option>
                      <option value="senior">Senior (8-15 years)</option>
                      <option value="executive">Executive (15+ years)</option>
                    </select>
                  </div>
                </div>
              </div>
            )}

            {/* Step 3: Program Selection */}
            {step === 3 && (
              <div>
                <h2 className="text-xl font-bold text-foreground mb-6">Choose Your Program</h2>
                <div className="space-y-4">
                  <label className="block">
                    <input
                      type="radio"
                      name="track"
                      value="executive"
                      checked={formData.track === "executive"}
                      onChange={handleInputChange}
                      className="mr-3"
                    />
                    <span className="font-medium text-foreground cursor-pointer">Senior Executive Program</span>
                    <p className="text-sm text-muted-foreground ml-6">12-week intensive leadership development</p>
                  </label>

                  <label className="block">
                    <input
                      type="radio"
                      name="track"
                      value="credentials"
                      checked={formData.track === "credentials"}
                      onChange={handleInputChange}
                      className="mr-3"
                    />
                    <span className="font-medium text-foreground cursor-pointer">Micro Credentials</span>
                    <p className="text-sm text-muted-foreground ml-6">Stackable certifications in specialized areas</p>
                  </label>

                  <label className="block">
                    <input
                      type="radio"
                      name="track"
                      value="corporate"
                      checked={formData.track === "corporate"}
                      onChange={handleInputChange}
                      className="mr-3"
                    />
                    <span className="font-medium text-foreground cursor-pointer">Corporate Development</span>
                    <p className="text-sm text-muted-foreground ml-6">Strategic development for organizations</p>
                  </label>

                  <div className="mt-6 p-4 bg-secondary rounded-lg border border-border">
                    <p className="text-sm text-muted-foreground">
                      <strong>Note:</strong> You'll receive more details about specific courses and modules after
                      enrollment.
                    </p>
                  </div>
                </div>
              </div>
            )}

            {/* Form Actions */}
            <div className="flex gap-4 mt-8">
              {step > 1 && (
                <Button variant="outline" onClick={() => setStep(step - 1)}>
                  Back
                </Button>
              )}
              {step < 3 ? (
                <Button onClick={handleNext} className="flex-1">
                  Next
                </Button>
              ) : (
                <Button onClick={handleSubmit} className="flex-1">
                  Complete Enrollment
                </Button>
              )}
            </div>
          </Card>
        ) : (
          /* Success State */
          <Card className="p-8 md:p-12 text-center">
            <div className="flex justify-center mb-6">
              <div className="w-16 h-16 rounded-full bg-accent/10 flex items-center justify-center">
                <CheckCircle className="text-accent" size={32} />
              </div>
            </div>
            <h2 className="text-3xl font-bold text-foreground mb-4">Enrollment Complete!</h2>
            <p className="text-lg text-muted-foreground mb-2">Welcome to your learning journey, {formData.fullName}!</p>
            <p className="text-muted-foreground mb-8">
              A confirmation email has been sent to {formData.email}. You'll receive login credentials and program
              details within the next 24 hours.
            </p>

            <div className="bg-secondary rounded-lg p-6 mb-8 text-left">
              <h3 className="font-bold text-foreground mb-3">Your Enrollment Summary</h3>
              <div className="space-y-2 text-sm text-muted-foreground">
                <p>
                  <strong>Name:</strong> {formData.fullName}
                </p>
                <p>
                  <strong>Email:</strong> {formData.email}
                </p>
                <p>
                  <strong>Program:</strong> {formData.track.charAt(0).toUpperCase() + formData.track.slice(1)}
                </p>
                <p>
                  <strong>Experience Level:</strong>{" "}
                  {formData.experience.charAt(0).toUpperCase() + formData.experience.slice(1)}
                </p>
              </div>
            </div>

            <Link href="/dashboard">
              <Button size="lg" className="w-full">
                Go to Dashboard
              </Button>
            </Link>
          </Card>
        )}
      </div>
    </div>
  )
}
