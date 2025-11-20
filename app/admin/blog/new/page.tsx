"use client"

import type React from "react"

import { useEffect, useState } from "react"
import { useRouter } from "next/navigation"
import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Switch } from "@/components/ui/switch"
import { ArrowLeft, Plus, Trash2 } from "lucide-react"
import { blogCategories } from "@/lib/blog-posts"
import { PRIMARY_DARK_BLUE, BEIGE_BACKGROUND, GREEN_ACCENT } from "@/lib/colors"
import { apiClient } from "@/lib/api"
import { toast } from "sonner"
import { RichTextEditor } from "@/components/rich-text-editor"

const EMPTY_RICH_TEXT = ""

export default function NewBlogPostPage() {
  const router = useRouter()
  const [formData, setFormData] = useState({
    title: "",
    slug: "",
    excerpt: "",
    content: EMPTY_RICH_TEXT,
    author: "",
    authorRole: "",
    authorImageUrl: "",
    category: "",
    imageUrl: "",
    readTime: "5",
    featured: false,
  })
  const [tags, setTags] = useState<string[]>([""])
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [imageFile, setImageFile] = useState<File | null>(null)
  const [authorImageFile, setAuthorImageFile] = useState<File | null>(null)
  const [imagePreview, setImagePreview] = useState<string | null>(null)
  const [authorImagePreview, setAuthorImagePreview] = useState<string | null>(null)

  useEffect(() => {
    return () => {
      if (imagePreview) URL.revokeObjectURL(imagePreview)
      if (authorImagePreview) URL.revokeObjectURL(authorImagePreview)
    }
  }, [imagePreview, authorImagePreview])

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    if (isSubmitting) return

    try {
      setIsSubmitting(true)
      const submission = new FormData()
      submission.append("blog_post[title]", formData.title)
      submission.append("blog_post[slug]", formData.slug)
      submission.append("blog_post[excerpt]", formData.excerpt)
      submission.append("blog_post[content]", formData.content)
      submission.append("blog_post[author]", formData.author)
      submission.append("blog_post[author_role]", formData.authorRole)
      submission.append("blog_post[category]", formData.category)
      submission.append("blog_post[read_time]", formData.readTime || "0")
      submission.append("blog_post[featured]", formData.featured ? "true" : "false")

      tags.map((tag) => tag.trim()).filter(Boolean).forEach((tag) => {
        submission.append("blog_post[tags][]", tag)
      })

      if (imageFile) submission.append("blog_post[image]", imageFile)
      if (authorImageFile) submission.append("blog_post[author_image]", authorImageFile)

      await apiClient.adminCreateBlogPost(submission)
      toast.success("Blog post created successfully.")
      router.push("/admin/blog")
    } catch (error: any) {
      console.error("Failed to create blog post:", error)
      toast.error(error?.message || "Failed to create blog post.")
    } finally {
      setIsSubmitting(false)
    }
  }

  const generateSlug = (title: string) => {
    return title
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, "-")
      .replace(/(^-|-$)/g, "")
  }

  const addTag = () => setTags([...tags, ""])
  const removeTag = (index: number) => setTags(tags.filter((_, i) => i !== index))
  const updateTag = (index: number, value: string) => {
    const updated = [...tags]
    updated[index] = value
    setTags(updated)
  }

  const handleImageChange = (event: React.ChangeEvent<HTMLInputElement>, type: "featured" | "author") => {
    const file = event.target.files?.[0] ?? null
    if (type === "featured") {
      if (imagePreview) URL.revokeObjectURL(imagePreview)
      setImageFile(file)
      setImagePreview(file ? URL.createObjectURL(file) : null)
    } else {
      if (authorImagePreview) URL.revokeObjectURL(authorImagePreview)
      setAuthorImageFile(file)
      setAuthorImagePreview(file ? URL.createObjectURL(file) : null)
    }
  }

  return (
    <div className="min-h-screen bg-background">
      {/* Header Section */}
      <section className="py-12" style={{ backgroundColor: PRIMARY_DARK_BLUE }}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center gap-4">
            <Link href="/admin/blog">
              <Button variant="ghost" size="icon" className="text-white hover:bg-white/10">
                <ArrowLeft className="h-5 w-5" />
              </Button>
            </Link>
            <div>
              <h1 className="text-4xl md:text-5xl font-bold text-white">Create New Blog Post</h1>
              <p className="text-white/80">Write and publish a new article</p>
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
                <Label htmlFor="title">Post Title *</Label>
                <Input
                  id="title"
                  placeholder="The Future of Transformational Leadership"
                  value={formData.title}
                  onChange={(e) => {
                    const title = e.target.value
                    setFormData({
                      ...formData,
                      title,
                      slug: generateSlug(title),
                    })
                  }}
                  required
                  className="bg-white"
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="slug">URL Slug *</Label>
                <Input
                  id="slug"
                  placeholder="future-of-transformational-leadership"
                  value={formData.slug}
                  onChange={(e) => setFormData({ ...formData, slug: e.target.value })}
                  required
                  className="bg-white"
                />
                <p className="text-xs text-muted-foreground">
                  Will be used in the URL: /blog/{formData.slug || "your-post-slug"}
                </p>
              </div>

              <div className="space-y-2">
                <Label htmlFor="excerpt">Excerpt *</Label>
                <Textarea
                  id="excerpt"
                  placeholder="A brief summary of the article (1-2 sentences)..."
                  rows={2}
                  value={formData.excerpt}
                  onChange={(e) => setFormData({ ...formData, excerpt: e.target.value })}
                  required
                  className="bg-white"
                />
              </div>

              <div className="space-y-2">
                <Label>Content *</Label>
                <RichTextEditor
                  value={formData.content}
                  onChange={(content) => setFormData({ ...formData, content })}
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="featuredImage">Featured Image</Label>
                <Input
                  id="featuredImage"
                  type="file"
                  accept="image/*"
                  onChange={(event) => handleImageChange(event, "featured")}
                />
                {imagePreview && (
                  <img
                    src={imagePreview}
                    alt="Featured preview"
                    className="mt-2 h-32 w-48 rounded-lg object-cover"
                  />
                )}
              </div>
            </CardContent>
          </Card>

              {/* Author Information */}
              <Card className="bg-white">
                <CardHeader>
                  <CardTitle>Author Information</CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="grid gap-4 md:grid-cols-2">
                    <div className="space-y-2">
                      <Label htmlFor="author">Author Name *</Label>
                      <Input
                        id="author"
                        placeholder="Dr. Sarah Mitchell"
                        value={formData.author}
                        onChange={(e) => setFormData({ ...formData, author: e.target.value })}
                        required
                        className="bg-white"
                      />
                    </div>

                    <div className="space-y-2">
                      <Label htmlFor="authorRole">Author Role *</Label>
                      <Input
                        id="authorRole"
                        placeholder="Professor of Leadership Studies"
                        value={formData.authorRole}
                        onChange={(e) => setFormData({ ...formData, authorRole: e.target.value })}
                        required
                        className="bg-white"
                      />
                    </div>
                  </div>

              <div className="space-y-2">
                <Label htmlFor="authorImage">Author Image</Label>
                <Input
                  id="authorImage"
                  type="file"
                  accept="image/*"
                  onChange={(event) => handleImageChange(event, "author")}
                />
                {authorImagePreview && (
                  <img
                    src={authorImagePreview}
                    alt="Author preview"
                    className="mt-2 h-24 w-24 rounded-full object-cover"
                  />
                )}
              </div>
            </CardContent>
          </Card>

              {/* Post Details */}
              <Card className="bg-white">
                <CardHeader>
                  <CardTitle>Post Details</CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="grid gap-4 md:grid-cols-2">
                    <div className="space-y-2">
                      <Label htmlFor="category">Category *</Label>
                      <Select
                        value={formData.category}
                        onValueChange={(value) => setFormData({ ...formData, category: value })}
                      >
                        <SelectTrigger className="bg-white">
                          <SelectValue placeholder="Select category" />
                        </SelectTrigger>
                    <SelectContent>
                      {blogCategories.map((category) => (
                        <SelectItem key={category} value={category}>
                          {category}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>

                <div className="space-y-2">
                  <Label htmlFor="readTime">Read Time (minutes) *</Label>
                  <Input
                    id="readTime"
                    type="number"
                    placeholder="5"
                    value={formData.readTime}
                    onChange={(e) => setFormData({ ...formData, readTime: e.target.value })}
                    required
                    className="bg-white"
                  />
                </div>
              </div>

                  <div className="flex items-center justify-between rounded-lg border border-border p-4" style={{ backgroundColor: BEIGE_BACKGROUND }}>
                    <div className="space-y-0.5">
                      <Label htmlFor="featured">Featured Post</Label>
                      <p className="text-sm text-muted-foreground">Display this post in the featured section</p>
                    </div>
                    <Switch
                      id="featured"
                      checked={formData.featured}
                      onCheckedChange={(checked) => setFormData({ ...formData, featured: checked })}
                    />
                  </div>
            </CardContent>
          </Card>

              {/* Tags */}
              <Card className="bg-white">
                <CardHeader>
                  <CardTitle>Tags</CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  {tags.map((tag, index) => (
                    <div key={index} className="flex gap-2">
                      <Input
                        placeholder="e.g., Leadership, Strategy, Innovation"
                        value={tag}
                        onChange={(e) => updateTag(index, e.target.value)}
                        className="bg-white"
                      />
                  <Button
                    type="button"
                    variant="outline"
                    size="icon"
                    onClick={() => removeTag(index)}
                    disabled={tags.length === 1}
                  >
                    <Trash2 className="h-4 w-4" />
                  </Button>
                </div>
              ))}
              <Button type="button" variant="outline" onClick={addTag}>
                <Plus className="mr-2 h-4 w-4" />
                Add Tag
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
                  {isSubmitting ? "Publishing..." : "Publish Post"}
                </Button>
                <Link href="/admin/blog">
                  <Button
                    type="button"
                    variant="outline"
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
