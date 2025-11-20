"use client"

import type React from "react"

import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Textarea } from "@/components/ui/textarea"
import { apiClient } from "@/lib/api"
import { PRIMARY_DARK_BLUE, BEIGE_BACKGROUND, GREEN_ACCENT } from "@/lib/colors"
import { ArrowLeft, Plus, Trash2 } from "lucide-react"
import Link from "next/link"
import { useRouter } from "next/navigation"
import { useState, useEffect } from "react"
import { toast } from "sonner"

export default function NewCoursePage() {
  const router = useRouter()
  const [formData, setFormData] = useState({
    title: "",
    description: "",
    fullDescription: "",
    instructor: "",
    instructorBio: "",
    instructorImage: "",
    track: "",
    seniority: "",
    segment: "",
    duration: "",
    price: "",
  })
  const [imageFile, setImageFile] = useState<File | null>(null)
  const [brochureFile, setBrochureFile] = useState<File | null>(null)
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [instructors, setInstructors] = useState<Array<{ id: number; name: string; bio: string }>>([])
  const [isLoadingInstructors, setIsLoadingInstructors] = useState(true)
  const [industryFocuses, setIndustryFocuses] = useState<Array<{ id: number; key: string; name: string }>>([])
  const [selectedIndustryFocusIds, setSelectedIndustryFocusIds] = useState<number[]>([])
  const [isLoadingIndustryFocuses, setIsLoadingIndustryFocuses] = useState(true)

  useEffect(() => {
    const fetchInstructors = async () => {
      try {
        const data = await apiClient.adminGetInstructors()
        setInstructors(data)
      } catch (error: any) {
        console.error("Error fetching instructors:", error)
        toast.error("Failed to load instructors. Please refresh the page.")
      } finally {
        setIsLoadingInstructors(false)
      }
    }

    fetchInstructors()
  }, [])

  useEffect(() => {
    const fetchIndustryFocuses = async () => {
      try {
        const data = await apiClient.adminGetIndustryFocuses()
        setIndustryFocuses(data)
      } catch (error: any) {
        console.error("Error fetching industry focuses:", error)
        toast.error("Failed to load industry focuses. Please refresh the page.")
      } finally {
        setIsLoadingIndustryFocuses(false)
      }
    }

    fetchIndustryFocuses()
  }, [])

  const [prerequisites, setPrerequisites] = useState<string[]>([""])
  const [learningOutcomes, setLearningOutcomes] = useState<string[]>([""])
  const [modules, setModules] = useState<
    Array<{
      number: number
      title: string
      duration: string
      topics: Array<{ name: string; description: string }>
    }>
  >([{ number: 1, title: "", duration: "", topics: [{ name: "", description: "" }] }])
  const [resources, setResources] = useState<Array<{ type: string; name: string; description: string }>>([
    { type: "pdf", name: "", description: "" },
  ])

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setIsSubmitting(true)

    try {
      const modulesPayload = modules
        .filter((m) => m.title && m.duration)
        .map((m, index) => ({
          number: index + 1,
          title: m.title,
          duration: m.duration,
          topics: m.topics
            .filter((t) => t.name && t.description)
            .map((t) => ({
              name: t.name,
              description: t.description,
            })),
        }))

      const resourcesPayload = resources
        .filter((r) => r.name && r.description)
        .map((r) => ({
          type: r.type,
          name: r.name,
          description: r.description,
        }))

      const payload = new FormData()
      payload.append("course[title]", formData.title)
      payload.append("course[description]", formData.description)
      payload.append("course[full_description]", formData.fullDescription)
      payload.append("course[instructor_name]", formData.instructor)
      payload.append("course[track]", formData.track)
      payload.append("course[seniority]", formData.seniority)
      payload.append("course[segment]", formData.segment)
      payload.append("course[duration]", formData.duration)
      payload.append("course[price]", (parseFloat(formData.price) || 0).toString())

      if (imageFile) {
        payload.append("course[image]", imageFile)
      }

      if (brochureFile) {
        payload.append("course[brochure]", brochureFile)
      }

      if (modulesPayload.length > 0) {
        payload.append("course[modules]", JSON.stringify(modulesPayload))
      }

      if (resourcesPayload.length > 0) {
        payload.append("course[resources]", JSON.stringify(resourcesPayload))
      }

      if (selectedIndustryFocusIds.length > 0) {
        payload.append("course[industry_focus_ids]", JSON.stringify(selectedIndustryFocusIds))
      }

      // Filter out empty prerequisites and learning outcomes, then send as JSON array
      const filteredPrerequisites = prerequisites.filter((p) => p.trim())
      const filteredLearningOutcomes = learningOutcomes.filter((lo) => lo.trim())

      if (filteredPrerequisites.length > 0) {
        payload.append("course[prerequisites]", JSON.stringify(filteredPrerequisites))
      }

      if (filteredLearningOutcomes.length > 0) {
        payload.append("course[learning_outcomes]", JSON.stringify(filteredLearningOutcomes))
      }

      if (!formData.instructor) {
        toast.error("Please select an instructor")
        setIsSubmitting(false)
        return
      }

      await apiClient.adminCreateCourse(payload)
      toast.success("Course created successfully!")
      router.push("/admin/courses")
    } catch (error: any) {
      console.error("Error creating course:", error)
      toast.error(error.message || "Failed to create course. Please try again.")
    } finally {
      setIsSubmitting(false)
    }
  }

  const addPrerequisite = () => setPrerequisites([...prerequisites, ""])
  const removePrerequisite = (index: number) => setPrerequisites(prerequisites.filter((_, i) => i !== index))
  const updatePrerequisite = (index: number, value: string) => {
    const updated = [...prerequisites]
    updated[index] = value
    setPrerequisites(updated)
  }

  const addLearningOutcome = () => setLearningOutcomes([...learningOutcomes, ""])
  const removeLearningOutcome = (index: number) => setLearningOutcomes(learningOutcomes.filter((_, i) => i !== index))
  const updateLearningOutcome = (index: number, value: string) => {
    const updated = [...learningOutcomes]
    updated[index] = value
    setLearningOutcomes(updated)
  }

  const addModule = () =>
    setModules([
      ...modules,
      { number: modules.length + 1, title: "", duration: "", topics: [{ name: "", description: "" }] },
    ])
  const removeModule = (index: number) => setModules(modules.filter((_, i) => i !== index))
  const updateModule = (index: number, field: string, value: string) => {
    const updated = [...modules]
    updated[index] = { ...updated[index], [field]: value }
    setModules(updated)
  }

  const addTopic = (moduleIndex: number) => {
    const updated = [...modules]
    updated[moduleIndex].topics.push({ name: "", description: "" })
    setModules(updated)
  }
  const removeTopic = (moduleIndex: number, topicIndex: number) => {
    const updated = [...modules]
    updated[moduleIndex].topics = updated[moduleIndex].topics.filter((_, i) => i !== topicIndex)
    setModules(updated)
  }
  const updateTopic = (moduleIndex: number, topicIndex: number, field: string, value: string) => {
    const updated = [...modules]
    updated[moduleIndex].topics[topicIndex] = { ...updated[moduleIndex].topics[topicIndex], [field]: value }
    setModules(updated)
  }

  const addResource = () => setResources([...resources, { type: "pdf", name: "", description: "" }])
  const removeResource = (index: number) => setResources(resources.filter((_, i) => i !== index))
  const updateResource = (index: number, field: string, value: string) => {
    const updated = [...resources]
    updated[index] = { ...updated[index], [field]: value }
    setResources(updated)
  }

  return (
    <div className="min-h-screen bg-background">
      {/* Header Section */}
      <section className="py-12" style={{ backgroundColor: PRIMARY_DARK_BLUE }}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center gap-4">
            <Link href="/admin/courses">
              <Button variant="ghost" size="icon" className="text-white hover:bg-white/10">
                <ArrowLeft className="h-5 w-5" />
              </Button>
            </Link>
            <div>
              <h1 className="text-4xl md:text-5xl font-bold text-white">Add New Course</h1>
              <p className="text-white/80">Create a new course offering with complete details</p>
            </div>
          </div>
        </div>
      </section>

      {/* Form Section */}
      <section className="py-12" style={{ backgroundColor: BEIGE_BACKGROUND }}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <form onSubmit={handleSubmit}>
            <div className="space-y-6">
              {/* Basic Information */}
              <Card className="bg-white">
                <CardHeader>
                  <CardTitle>Basic Information</CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
              <div className="space-y-2">
                <Label htmlFor="title">Course Title *</Label>
                <Input
                  id="title"
                  placeholder="Strategic Leadership Foundations"
                  value={formData.title}
                  onChange={(e) => setFormData({ ...formData, title: e.target.value })}
                  required
                  className="bg-white"
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="description">Short Description *</Label>
                <Textarea
                  id="description"
                  placeholder="Brief course description (1-2 sentences)..."
                  rows={2}
                  value={formData.description}
                  onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                  required
                  className="bg-white"
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="fullDescription">Full Description *</Label>
                <Textarea
                  id="fullDescription"
                  placeholder="Comprehensive course description with details about what students will learn..."
                  rows={4}
                  value={formData.fullDescription}
                  onChange={(e) => setFormData({ ...formData, fullDescription: e.target.value })}
                  required
                  className="bg-white"
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="image">Course Image</Label>
                <Input
                  id="image"
                  type="file"
                  accept="image/*"
                  onChange={(e) => {
                    const file = e.target.files?.[0] || null
                    setImageFile(file)
                  }}
                />
                <p className="text-xs text-muted-foreground">
                  Upload a high-resolution image (recommended 1200x675). This image will appear across the site for this course.
                </p>
                {imageFile && <p className="text-xs text-foreground">Selected: {imageFile.name}</p>}
              </div>

              <div className="space-y-2">
                <Label htmlFor="brochure">Course Brochure (PDF or Image)</Label>
                <Input
                  id="brochure"
                  type="file"
                  accept="application/pdf,image/*"
                  onChange={(e) => {
                    const file = e.target.files?.[0] || null
                    setBrochureFile(file)
                  }}
                />
                <p className="text-xs text-muted-foreground">
                  Upload a PDF or image file for the course brochure. This will be available for download on the course details page.
                </p>
                {brochureFile && <p className="text-xs text-foreground">Selected: {brochureFile.name}</p>}
              </div>

              <div className="grid gap-4 md:grid-cols-2">
                <div className="space-y-2">
                  <Label htmlFor="duration">Duration *</Label>
                  <Input
                    id="duration"
                    placeholder="8 weeks"
                    value={formData.duration}
                    onChange={(e) => setFormData({ ...formData, duration: e.target.value })}
                    required
                    className="bg-white"
                  />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="price">Price (USD) *</Label>
                  <Input
                    id="price"
                    type="number"
                    placeholder="1299"
                    value={formData.price}
                    onChange={(e) => setFormData({ ...formData, price: e.target.value })}
                    required
                    className="bg-white"
                  />
                </div>
              </div>
            </CardContent>
          </Card>

              <Card className="bg-white">
                <CardHeader>
                  <CardTitle>Instructor Details</CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="space-y-2">
                    <Label htmlFor="instructor">Instructor *</Label>
                    <Select
                      value={formData.instructor}
                      onValueChange={(value) => {
                        const selectedInstructor = instructors.find((inst) => inst.name === value)
                        setFormData({
                          ...formData,
                          instructor: value,
                          instructorBio: selectedInstructor?.bio || "",
                          instructorImage: selectedInstructor?.name
                            .split(" ")
                            .map((n) => n[0])
                            .join("") || "",
                        })
                      }}
                      disabled={isLoadingInstructors}
                      required
                    >
                      <SelectTrigger className="bg-white">
                        <SelectValue placeholder={isLoadingInstructors ? "Loading instructors..." : "Select instructor"} />
                      </SelectTrigger>
                  <SelectContent>
                    {instructors.length === 0 && !isLoadingInstructors ? (
                      <SelectItem value="" disabled>
                        No instructors available. Please create an instructor first.
                      </SelectItem>
                    ) : (
                      instructors.map((instructor) => (
                        <SelectItem key={instructor.id} value={instructor.name}>
                          {instructor.name}
                        </SelectItem>
                      ))
                    )}
                  </SelectContent>
                </Select>
                {instructors.length === 0 && !isLoadingInstructors && (
                  <p className="text-sm text-muted-foreground">
                    <Link href="/admin/instructors/new" className="text-primary hover:underline">
                      Create an instructor first
                    </Link>
                  </p>
                )}
              </div>

              {formData.instructor && (
                <>
                  <div className="space-y-2">
                    <Label htmlFor="instructorBio">Instructor Bio</Label>
                    <Textarea
                      id="instructorBio"
                      placeholder="Brief bio about the instructor's background and expertise..."
                      rows={3}
                      value={formData.instructorBio}
                      onChange={(e) => setFormData({ ...formData, instructorBio: e.target.value })}
                      className="bg-white"
                    />
                    <p className="text-xs text-muted-foreground">
                      Bio is auto-filled from the selected instructor. You can edit it if needed.
                    </p>
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="instructorImage">Instructor Initials</Label>
                    <Input
                      id="instructorImage"
                      placeholder="MC (auto-filled from name)"
                      value={formData.instructorImage}
                      onChange={(e) => setFormData({ ...formData, instructorImage: e.target.value })}
                      className="bg-white"
                    />
                  </div>
                </>
              )}
            </CardContent>
          </Card>

              {/* Course Details */}
              <Card className="bg-white">
                <CardHeader>
                  <CardTitle>Course Details</CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="grid gap-4 md:grid-cols-2">
                    <div className="space-y-2">
                      <Label htmlFor="track">Track *</Label>
                      <Select value={formData.track} onValueChange={(value) => setFormData({ ...formData, track: value })}>
                        <SelectTrigger className="bg-white">
                          <SelectValue placeholder="Select track" />
                        </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="executive">Senior Executive</SelectItem>
                      <SelectItem value="credentials">Micro Credentials</SelectItem>
                      <SelectItem value="corporate">Corporate Development</SelectItem>
                    </SelectContent>
                  </Select>
                </div>

                <div className="space-y-2">
                  <Label htmlFor="seniority">Experience Level *</Label>
                  <Select
                    value={formData.seniority}
                    onValueChange={(value) => setFormData({ ...formData, seniority: value })}
                  >
                    <SelectTrigger className="bg-white">
                      <SelectValue placeholder="Select level" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="entry">Entry Level</SelectItem>
                      <SelectItem value="intermediate">Intermediate</SelectItem>
                      <SelectItem value="senior">Senior</SelectItem>
                      <SelectItem value="executive">Executive</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              </div>

              <div className="space-y-2">
                <Label htmlFor="segment">Segment *</Label>
                <Select
                  value={formData.segment}
                  onValueChange={(value) => setFormData({ ...formData, segment: value })}
                >
                  <SelectTrigger className="bg-white">
                    <SelectValue placeholder="Select segment" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="transformation-leadership">Transformation Leadership</SelectItem>
                    <SelectItem value="healthcare-excellence">Healthcare and Medical Excellence</SelectItem>
                    <SelectItem value="sustainability-transition">Sustainability Transition</SelectItem>
                    <SelectItem value="financial-risk">Financial Risk Management</SelectItem>
                  </SelectContent>
                </Select>
              </div>

            </CardContent>
          </Card>

              {/* Industry Focuses */}
              <Card className="bg-white">
                <CardHeader>
                  <CardTitle>Industry Focuses</CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  {isLoadingIndustryFocuses ? (
                    <p className="text-sm text-muted-foreground">Loading industry focuses...</p>
                  ) : industryFocuses.length === 0 ? (
                    <div className="space-y-2">
                      <p className="text-sm text-muted-foreground">No industry focuses available.</p>
                      <Link href="/admin/industry-focuses/new" className="text-sm text-primary hover:underline">
                        Create an industry focus first
                      </Link>
                    </div>
                  ) : (
                    <div className="space-y-3">
                      <p className="text-sm text-muted-foreground">Select one or more industry focuses for this course:</p>
                      <div className="grid gap-3 md:grid-cols-2">
                        {industryFocuses.map((industryFocus) => (
                          <div key={industryFocus.id} className="flex items-center space-x-2">
                            <input
                              type="checkbox"
                              id={`industry-focus-${industryFocus.id}`}
                              checked={selectedIndustryFocusIds.includes(industryFocus.id)}
                              onChange={(e) => {
                                if (e.target.checked) {
                                  setSelectedIndustryFocusIds([...selectedIndustryFocusIds, industryFocus.id])
                                } else {
                                  setSelectedIndustryFocusIds(selectedIndustryFocusIds.filter((id) => id !== industryFocus.id))
                                }
                              }}
                              className="h-4 w-4 rounded border-gray-300"
                              style={{ color: GREEN_ACCENT, "--focus-ring": GREEN_ACCENT } as React.CSSProperties & { "--focus-ring": string }}
                            />
                            <Label
                              htmlFor={`industry-focus-${industryFocus.id}`}
                              className="text-sm font-medium leading-none peer-disabled:cursor-not-allowed peer-disabled:opacity-70 cursor-pointer"
                            >
                              {industryFocus.name}
                            </Label>
                          </div>
                        ))}
                      </div>
                      {selectedIndustryFocusIds.length > 0 && (
                        <p className="text-xs text-muted-foreground">
                          {selectedIndustryFocusIds.length} industry focus{selectedIndustryFocusIds.length !== 1 ? "es" : ""} selected
                        </p>
                      )}
                    </div>
                  )}
                </CardContent>
              </Card>

              <Card className="bg-white">
                <CardHeader>
                  <CardTitle>Prerequisites</CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  {prerequisites.map((prereq, index) => (
                    <div key={index} className="flex gap-2">
                      <Input
                        placeholder="e.g., 5+ years of management experience"
                        value={prereq}
                        onChange={(e) => updatePrerequisite(index, e.target.value)}
                        className="bg-white"
                      />
                  <Button
                    type="button"
                    variant="outline"
                    size="icon"
                    onClick={() => removePrerequisite(index)}
                    disabled={prerequisites.length === 1}
                  >
                    <Trash2 className="h-4 w-4" />
                  </Button>
                </div>
              ))}
              <Button type="button" variant="outline" onClick={addPrerequisite}>
                <Plus className="mr-2 h-4 w-4" />
                Add Prerequisite
              </Button>
            </CardContent>
          </Card>

              <Card className="bg-white">
                <CardHeader>
                  <CardTitle>What You'll Learn</CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  {learningOutcomes.map((outcome, index) => (
                    <div key={index} className="flex gap-2">
                      <Input
                        placeholder="e.g., Develop and execute strategic business plans"
                        value={outcome}
                        onChange={(e) => updateLearningOutcome(index, e.target.value)}
                        className="bg-white"
                      />
                  <Button
                    type="button"
                    variant="outline"
                    size="icon"
                    onClick={() => removeLearningOutcome(index)}
                    disabled={learningOutcomes.length === 1}
                  >
                    <Trash2 className="h-4 w-4" />
                  </Button>
                </div>
              ))}
              <Button type="button" variant="outline" onClick={addLearningOutcome}>
                <Plus className="mr-2 h-4 w-4" />
                Add Learning Outcome
              </Button>
            </CardContent>
          </Card>

              <Card className="bg-white">
                <CardHeader>
                  <CardTitle>Course Curriculum</CardTitle>
                </CardHeader>
                <CardContent className="space-y-6">
                  {modules.map((module, moduleIndex) => (
                    <div key={moduleIndex} className="space-y-4 rounded-lg border p-4" style={{ backgroundColor: BEIGE_BACKGROUND }}>
                      <div className="flex items-center justify-between">
                        <h4 className="font-semibold">Module {module.number}</h4>
                        <Button
                          type="button"
                          variant="ghost"
                          size="icon"
                          onClick={() => removeModule(moduleIndex)}
                          disabled={modules.length === 1}
                        >
                          <Trash2 className="h-4 w-4" />
                        </Button>
                      </div>

                      <div className="grid gap-4 md:grid-cols-2">
                        <div className="space-y-2">
                          <Label>Module Title</Label>
                          <Input
                            placeholder="e.g., Strategic Leadership Foundations"
                            value={module.title}
                            onChange={(e) => updateModule(moduleIndex, "title", e.target.value)}
                            className="bg-white"
                          />
                        </div>
                        <div className="space-y-2">
                          <Label>Duration</Label>
                          <Input
                            placeholder="e.g., 3 weeks"
                            value={module.duration}
                            onChange={(e) => updateModule(moduleIndex, "duration", e.target.value)}
                            className="bg-white"
                          />
                        </div>
                      </div>

                      <div className="space-y-2">
                        <Label>Topics</Label>
                        {module.topics.map((topic, topicIndex) => (
                          <div key={topicIndex} className="space-y-2 rounded border p-3 bg-white">
                            <div className="flex gap-2">
                              <Input
                                placeholder="Topic name"
                                value={topic.name}
                                onChange={(e) => updateTopic(moduleIndex, topicIndex, "name", e.target.value)}
                                className="bg-white"
                              />
                          <Button
                            type="button"
                            variant="ghost"
                            size="icon"
                            onClick={() => removeTopic(moduleIndex, topicIndex)}
                            disabled={module.topics.length === 1}
                          >
                            <Trash2 className="h-4 w-4" />
                          </Button>
                        </div>
                            <Input
                              placeholder="Topic description"
                              value={topic.description}
                              onChange={(e) => updateTopic(moduleIndex, topicIndex, "description", e.target.value)}
                              className="bg-white"
                            />
                      </div>
                    ))}
                    <Button type="button" variant="outline" size="sm" onClick={() => addTopic(moduleIndex)}>
                      <Plus className="mr-2 h-4 w-4" />
                      Add Topic
                    </Button>
                  </div>
                </div>
              ))}
              <Button type="button" variant="outline" onClick={addModule}>
                <Plus className="mr-2 h-4 w-4" />
                Add Module
              </Button>
            </CardContent>
          </Card>

              <Card className="bg-white">
                <CardHeader>
                  <CardTitle>Course Resources</CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  {resources.map((resource, index) => (
                    <div key={index} className="space-y-2 rounded border p-3" style={{ backgroundColor: BEIGE_BACKGROUND }}>
                      <div className="flex gap-2">
                        <Select value={resource.type} onValueChange={(value) => updateResource(index, "type", value)}>
                          <SelectTrigger className="w-[150px] bg-white">
                            <SelectValue />
                          </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="pdf">PDF</SelectItem>
                        <SelectItem value="video">Video</SelectItem>
                        <SelectItem value="tool">Tool</SelectItem>
                        <SelectItem value="template">Template</SelectItem>
                      </SelectContent>
                    </Select>
                    <Input
                      placeholder="Resource name"
                      value={resource.name}
                      onChange={(e) => updateResource(index, "name", e.target.value)}
                      className="bg-white"
                    />
                    <Button
                      type="button"
                      variant="outline"
                      size="icon"
                      onClick={() => removeResource(index)}
                      disabled={resources.length === 1}
                    >
                      <Trash2 className="h-4 w-4" />
                    </Button>
                  </div>
                  <Input
                    placeholder="Resource description"
                    value={resource.description}
                    onChange={(e) => updateResource(index, "description", e.target.value)}
                    className="bg-white"
                  />
                </div>
              ))}
              <Button type="button" variant="outline" onClick={addResource}>
                <Plus className="mr-2 h-4 w-4" />
                Add Resource
              </Button>
            </CardContent>
          </Card>

              {/* Actions */}
              <div className="flex gap-4 pt-4">
                <Button
                  type="submit"
                  disabled={isSubmitting}
                  size="lg"
                  style={{ backgroundColor: PRIMARY_DARK_BLUE, color: BEIGE_BACKGROUND }}
                  className="hover:bg-[#1a234d]"
                >
                  {isSubmitting ? "Creating..." : "Create Course"}
                </Button>
                <Link href="/admin/courses">
                  <Button
                    type="button"
                    variant="outline"
                    disabled={isSubmitting}
                    size="lg"
                    style={{
                      backgroundColor: BEIGE_BACKGROUND,
                      color: PRIMARY_DARK_BLUE,
                      borderColor: PRIMARY_DARK_BLUE,
                    }}
                    className="hover:bg-white"
                  >
                    Cancel
                  </Button>
                </Link>
              </div>
            </div>
          </form>
        </div>
      </section>
    </div>
  )
}
