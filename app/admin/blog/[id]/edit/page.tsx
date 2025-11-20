"use client"

import type React from "react"

import { useEffect, useState } from "react"
import { useParams, useRouter } from "next/navigation"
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

export default function EditBlogPostPage() {
  const router = useRouter()
  const routeParams = useParams()
  const postId = Number(routeParams?.id)

  const [isLoading, setIsLoading] = useState(true)
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [formData, setFormData] = useState({
    title: "",
    slug: "",
    excerpt: "",
    content: "",
    author: "",
    authorRole: "",
    authorImageUrl: "",
    category: "",
    imageUrl: "",
    readTime: "5",
    featured: false,
  })
  const [tags, setTags] = useState<string[]>([""])
  const [imageFile, setImageFile] = useState<File | null>(null)
  const [authorImageFile, setAuthorImageFile] = useState<File | null>(null)
  const [imagePreview, setImagePreview] = useState<string | null>(null)
  const [authorImagePreview, setAuthorImagePreview] = useState<string | null>(null)

  useEffect(() => {
    if (!Number.isFinite(postId)) {
      toast.error("Invalid blog post identifier.")
      router.push("/admin/blog")
      return
    }

    const loadPost = async () => {
      try {
        setIsLoading(true)
        const data = await apiClient.adminGetBlogPost(postId)
        setFormData({
          title: data.title,
          slug: data.slug,
          excerpt: data.excerpt,
          content: data.content,
          author: data.author,
          authorRole: data.author_role,
          authorImageUrl: data.author_image_url || "",
          category: data.category,
          imageUrl: data.image_url || "",
          readTime: data.read_time?.toString() || "5",
          featured: !!data.featured,
        })
        const tagsFromData = Array.isArray(data.tags) && data.tags.length > 0 ? data.tags : [""]
        setTags(tagsFromData)
      } catch (error: any) {
        console.error("Failed to load blog post:", error)
        toast.error(error?.message || "Unable to load blog post.")
        router.push("/admin/blog")
      } finally {
        setIsLoading(false)
      }
    }

    loadPost()
  }, [postId, router])

  useEffect(() => {
    setImagePreview(formData.imageUrl || null)
    setAuthorImagePreview(formData.authorImageUrl || null)
  }, [formData.imageUrl, formData.authorImageUrl])

  useEffect(() => {
    return () => {
      if (imagePreview && imagePreview.startsWith("blob:")) URL.revokeObjectURL(imagePreview)
      if (authorImagePreview && authorImagePreview.startsWith("blob:")) URL.revokeObjectURL(authorImagePreview)
    }
  }, [imagePreview, authorImagePreview])

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    if (!Number.isFinite(postId) || isSubmitting) return

    try {
      setIsSubmitting(true)
      const payload = {
        title: formData.title,
        slug: formData.slug,
        excerpt: formData.excerpt,
        content: formData.content,
        author: formData.author,
        author_role: formData.authorRole,
        category: formData.category,
        read_time: formData.readTime,
        featured: formData.featured,
        tags: tags.map((tag) => tag.trim()).filter(Boolean),
      }

      const submission = new FormData()
      Object.entries(payload).forEach(([key, value]) => {
        if (value === undefined || value === null) return
        if (key === "tags") {
          ;(value as string[]).forEach((tag) => submission.append("blog_post[tags][]", tag))
          return
        }
        if (key === "featured") {
          submission.append("blog_post[featured]", value ? "true" : "false")
          return
        }
        submission.append(`blog_post[${key}]`, value as string)
      })

      if (imageFile) submission.append("blog_post[image]", imageFile)
      if (authorImageFile) submission.append("blog_post[author_image]", authorImageFile)

      await apiClient.adminUpdateBlogPost(postId, submission)
      toast.success("Blog post updated successfully.")
      router.push("/admin/blog")
    } catch (error: any) {
      console.error("Failed to update blog post:", error)
      toast.error(error?.message || "Failed to update blog post.")
    } finally {
      setIsSubmitting(false)
    }
  }

  const addTag = () => setTags((prev) => [...prev, ""])
  const removeTag = (index: number) => setTags((prev) => prev.filter((_, i) => i !== index))
  const updateTag = (index: number, value: string) => setTags((prev) => prev.map((tag, i) => (i === index ? value : tag)))

  const handleImageChange = (event: React.ChangeEvent<HTMLInputElement>, type: "featured" | "author") => {
    const file = event.target.files?.[0] ?? null
    if (type === "featured") {
      if (imagePreview && imagePreview.startsWith("blob:")) URL.revokeObjectURL(imagePreview)
      setImageFile(file)
      setImagePreview(file ? URL.createObjectURL(file) : formData.imageUrl)
    } else {
      if (authorImagePreview && authorImagePreview.startsWith("blob:")) URL.revokeObjectURL(authorImagePreview)
      setAuthorImageFile(file)
      setAuthorImagePreview(file ? URL.createObjectURL(file) : formData.authorImageUrl)
    }
  }

  if (isLoading) {
    return (
      <div className="min-h-screen bg-background">
        {/* Header Section */}
        <section className="py-12" style={{ backgroundColor: PRIMARY_DARK_BLUE }}>
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex items-center gap-4">
              <div className="h-10 w-10 rounded-lg bg-white/20 animate-pulse" />
              <div className="space-y-2">
                <div className="h-8 w-48 rounded bg-white/20 animate-pulse" />
                <div className="h-4 w-64 rounded bg-white/20 animate-pulse" />
              </div>
            </div>
          </div>
        </section>
        {/* Loading State */}
        <section className="py-12" style={{ backgroundColor: BEIGE_BACKGROUND }}>
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <Card className="bg-white">
              <CardContent className="p-6 space-y-4">
                <div className="h-5 w-40 rounded bg-muted animate-pulse" />
                <div className="h-10 rounded bg-muted animate-pulse" />
                <div className="h-10 rounded bg-muted animate-pulse" />
                <div className="h-32 rounded bg-muted animate-pulse" />
              </CardContent>
            </Card>
          </div>
        </section>
      </div>
    )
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
              <h1 className="text-4xl md:text-5xl font-bold text-white">Edit Blog Post</h1>
              <p className="text-white/80">Update article content and settings</p>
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
                  value={formData.title}
                  onChange={(e) => setFormData({ ...formData, title: e.target.value })}
                  required
                  className="bg-white"
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="slug">URL Slug *</Label>
                <Input
                  id="slug"
                  value={formData.slug}
                  onChange={(e) => setFormData({ ...formData, slug: e.target.value })}
                  required
                  className="bg-white"
                />
                <p className="text-xs text-muted-foreground">Used for the URL path: /blog/{formData.slug || "slug"}</p>
              </div>

              <div className="space-y-2">
                <Label htmlFor="excerpt">Excerpt *</Label>
                <Textarea
                  id="excerpt"
                  rows={2}
                  value={formData.excerpt}
                  onChange={(e) => setFormData({ ...formData, excerpt: e.target.value })}
                  required
                  className="bg-white"
                />
              </div>

              <div className="space-y-2">
                <Label>Content *</Label>
                <RichTextEditor value={formData.content} onChange={(content) => setFormData({ ...formData, content })} />
              </div>

              <div className="space-y-2">
                <Label htmlFor="featuredImage">Featured Image</Label>
                <Input id="featuredImage" type="file" accept="image/*" onChange={(event) => handleImageChange(event, "featured")} />
                {imagePreview && (
                  <img src={imagePreview} alt="Featured preview" className="mt-2 h-32 w-48 rounded-lg object-cover" />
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
                        value={formData.authorRole}
                        onChange={(e) => setFormData({ ...formData, authorRole: e.target.value })}
                        required
                        className="bg-white"
                      />
                    </div>
                  </div>

              <div className="space-y-2">
                <Label htmlFor="authorImage">Author Image</Label>
                <Input id="authorImage" type="file" accept="image/*" onChange={(event) => handleImageChange(event, "author")} />
                {authorImagePreview && (
                  <img src={authorImagePreview} alt="Author preview" className="mt-2 h-24 w-24 rounded-full object-cover" />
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
                  {isSubmitting ? "Updating..." : "Update Post"}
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
