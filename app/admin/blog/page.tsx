"use client"

import { useEffect, useMemo, useState } from "react"
import Link from "next/link"
import Image from "next/image"
import { toast } from "sonner"
import { Plus, Search, Edit, Trash2, Eye } from "lucide-react"

import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Badge } from "@/components/ui/badge"
import { Skeleton } from "@/components/ui/skeleton"
import { blogCategories, type BlogCategory } from "@/lib/blog-posts"
import { PRIMARY_DARK_BLUE, BEIGE_BACKGROUND, GREEN_ACCENT } from "@/lib/colors"
import { apiClient } from "@/lib/api"

interface AdminBlogPost {
  id: number
  slug: string
  title: string
  excerpt: string
  content: string
  author: string
  authorRole: string
  authorImageUrl: string | null
  publishedAt: string
  updatedAt: string
  category: BlogCategory | string
  tags: string[]
  imageUrl: string | null
  readTime: number
  featured: boolean
}

function normalizeAdminPost(post: any): AdminBlogPost {
  return {
    id: post.id,
    slug: post.slug,
    title: post.title,
    excerpt: post.excerpt,
    content: post.content,
    author: post.author,
    authorRole: post.author_role,
    authorImageUrl: post.author_image_url,
    publishedAt: post.published_at,
    updatedAt: post.updated_at,
    category: post.category,
    tags: Array.isArray(post.tags) ? post.tags : [],
    imageUrl: post.image_url,
    readTime: Number(post.read_time),
    featured: !!post.featured,
  }
}

export default function AdminBlogPage() {
  const [posts, setPosts] = useState<AdminBlogPost[]>([])
  const [isLoading, setIsLoading] = useState(true)
  const [searchQuery, setSearchQuery] = useState("")
  const [selectedCategory, setSelectedCategory] = useState<BlogCategory | "all">("all")
  const [deletingId, setDeletingId] = useState<number | null>(null)

  useEffect(() => {
    const loadPosts = async () => {
      try {
        setIsLoading(true)
        const data = await apiClient.adminGetBlogPosts()
        setPosts(data.map(normalizeAdminPost))
      } catch (error: any) {
        console.error("Failed to load blog posts:", error)
        toast.error(error?.message || "Unable to load blog posts.")
      } finally {
        setIsLoading(false)
      }
    }

    loadPosts()
  }, [])

  const filteredPosts = useMemo(() => {
    const query = searchQuery.trim().toLowerCase()
    return posts.filter((post) => {
      const matchesSearch =
        !query ||
        post.title.toLowerCase().includes(query) ||
        post.author.toLowerCase().includes(query) ||
        post.tags.some((tag) => tag.toLowerCase().includes(query))
      const matchesCategory = selectedCategory === "all" || post.category === selectedCategory
      return matchesSearch && matchesCategory
    })
  }, [posts, searchQuery, selectedCategory])

  const stats = useMemo(() => {
    const now = new Date()
    const totalThisMonth = posts.filter((post) => {
      const published = new Date(post.publishedAt)
      return published.getMonth() === now.getMonth() && published.getFullYear() === now.getFullYear()
    }).length

    return {
      total: posts.length,
      featured: posts.filter((post) => post.featured).length,
      thisMonth: totalThisMonth,
      categories: blogCategories.length,
    }
  }, [posts])

  const handleDelete = async (id: number) => {
    try {
      setDeletingId(id)
      await apiClient.adminDeleteBlogPost(id)
      setPosts((prev) => prev.filter((post) => post.id !== id))
      toast.success("Blog post deleted.")
    } catch (error: any) {
      console.error("Failed to delete blog post:", error)
      toast.error(error?.message || "Failed to delete blog post.")
    } finally {
      setDeletingId(null)
    }
  }

  return (
    <div className="min-h-screen bg-background">
      {/* Header Section */}
      <section className="py-12" style={{ backgroundColor: PRIMARY_DARK_BLUE }}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-4xl md:text-5xl font-bold text-white mb-2">Blog Posts</h1>
              <p className="text-white/80">Manage blog articles and content</p>
            </div>
            <Link href="/admin/blog/new">
              <Button size="lg" style={{ backgroundColor: BEIGE_BACKGROUND, color: PRIMARY_DARK_BLUE }} className="hover:bg-white">
                <Plus className="mr-2 h-5 w-5" />
                New Post
              </Button>
            </Link>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-12" style={{ backgroundColor: BEIGE_BACKGROUND }}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
            <Card className="bg-white">
              <CardHeader className="pb-2">
                <CardDescription>Total Posts</CardDescription>
                <CardTitle className="text-3xl text-foreground">{stats.total}</CardTitle>
              </CardHeader>
            </Card>
            <Card className="bg-white">
              <CardHeader className="pb-2">
                <CardDescription>Featured</CardDescription>
                <CardTitle className="text-3xl text-foreground">{stats.featured}</CardTitle>
              </CardHeader>
            </Card>
            <Card className="bg-white">
              <CardHeader className="pb-2">
                <CardDescription>This Month</CardDescription>
                <CardTitle className="text-3xl text-foreground">{stats.thisMonth}</CardTitle>
              </CardHeader>
            </Card>
            <Card className="bg-white">
              <CardHeader className="pb-2">
                <CardDescription>Categories</CardDescription>
                <CardTitle className="text-3xl text-foreground">{stats.categories}</CardTitle>
              </CardHeader>
            </Card>
          </div>
        </div>
      </section>

      {/* Filters Section */}
      <section className="py-8" style={{ backgroundColor: BEIGE_BACKGROUND }}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <Card className="bg-white">
            <CardContent className="pt-6">
              <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
                <div className="relative flex-1 max-w-sm">
                  <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
                  <Input
                    placeholder="Search posts..."
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    className="pl-10 bg-white"
                  />
                </div>
                <div className="flex gap-2 overflow-x-auto">
                  <Button
                    variant={selectedCategory === "all" ? "default" : "outline"}
                    size="sm"
                    onClick={() => setSelectedCategory("all")}
                    style={
                      selectedCategory === "all"
                        ? { backgroundColor: PRIMARY_DARK_BLUE, color: BEIGE_BACKGROUND }
                        : { backgroundColor: BEIGE_BACKGROUND, color: PRIMARY_DARK_BLUE, borderColor: PRIMARY_DARK_BLUE }
                    }
                    className={selectedCategory === "all" ? "hover:bg-[#1a234d]" : "hover:bg-white"}
                  >
                    All
                  </Button>
                  {blogCategories.map((cat) => (
                    <Button
                      key={cat}
                      variant={selectedCategory === cat ? "default" : "outline"}
                      size="sm"
                      onClick={() => setSelectedCategory(cat)}
                      style={
                        selectedCategory === cat
                          ? { backgroundColor: PRIMARY_DARK_BLUE, color: BEIGE_BACKGROUND }
                          : { backgroundColor: BEIGE_BACKGROUND, color: PRIMARY_DARK_BLUE, borderColor: PRIMARY_DARK_BLUE }
                      }
                      className={selectedCategory === cat ? "hover:bg-[#1a234d]" : "hover:bg-white"}
                    >
                      {cat}
                    </Button>
                  ))}
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      </section>

      {/* Posts List Section */}
      <section className="py-12" style={{ backgroundColor: BEIGE_BACKGROUND }}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="space-y-4">
            {isLoading ? (
              Array.from({ length: 3 }).map((_, idx) => (
                <Card key={idx} className="bg-white">
                  <CardContent className="p-6">
                    <div className="flex gap-6">
                      <Skeleton className="h-32 w-48 rounded-lg" />
                      <div className="flex-1 space-y-3">
                        <Skeleton className="h-6 w-1/2 rounded" />
                        <Skeleton className="h-4 w-3/4 rounded" />
                        <Skeleton className="h-4 w-1/3 rounded" />
                        <div className="flex gap-2">
                          <Skeleton className="h-8 w-20 rounded" />
                          <Skeleton className="h-8 w-20 rounded" />
                          <Skeleton className="h-8 w-20 rounded" />
                        </div>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              ))
            ) : filteredPosts.length === 0 ? (
              <Card className="bg-white">
                <CardContent className="py-12 text-center">
                  <p className="text-foreground text-lg">No blog posts found.</p>
                </CardContent>
              </Card>
            ) : (
              filteredPosts.map((post) => (
                <Card key={post.id} className="bg-white shadow-sm hover:shadow-xl transition-shadow">
                  <CardContent className="p-6">
                    <div className="flex flex-col gap-6 md:flex-row">
                      <div className="relative h-32 w-full overflow-hidden rounded-lg md:w-48">
                        <Image
                          src={post.imageUrl || "/placeholder.svg"}
                          alt={post.title}
                          fill
                          className="object-cover"
                        />
                      </div>
                      <div className="flex-1 space-y-3">
                        <div className="flex flex-col gap-2 md:flex-row md:items-start md:justify-between">
                          <div className="space-y-1">
                            <div className="flex items-center gap-2">
                              <h3 className="text-xl font-semibold text-foreground">{post.title}</h3>
                              {post.featured && (
                                <Badge variant="secondary" className="text-foreground" style={{ backgroundColor: BEIGE_BACKGROUND }}>
                                  Featured
                                </Badge>
                              )}
                            </div>
                            <p className="text-sm text-muted-foreground line-clamp-2">{post.excerpt}</p>
                          </div>
                        </div>
                        <div className="flex flex-wrap items-center gap-4 text-sm text-muted-foreground">
                          <Badge className="text-foreground" style={{ backgroundColor: BEIGE_BACKGROUND }}>{post.category}</Badge>
                          <span className="text-foreground">{post.author}</span>
                          <span className="text-foreground">{new Date(post.publishedAt).toLocaleDateString()}</span>
                          <span className="text-foreground">{post.readTime} min read</span>
                        </div>
                        <div className="flex gap-2">
                          <Link href={`/blog/${post.slug}`} target="_blank">
                            <Button
                              variant="outline"
                              size="sm"
                              style={{ backgroundColor: BEIGE_BACKGROUND, color: PRIMARY_DARK_BLUE, borderColor: PRIMARY_DARK_BLUE }}
                              className="hover:bg-white"
                            >
                              <Eye className="mr-2 h-4 w-4" style={{ color: GREEN_ACCENT }} />
                              View
                            </Button>
                          </Link>
                          <Link href={`/admin/blog/${post.id}/edit`}>
                            <Button
                              variant="outline"
                              size="sm"
                              style={{ backgroundColor: BEIGE_BACKGROUND, color: PRIMARY_DARK_BLUE, borderColor: PRIMARY_DARK_BLUE }}
                              className="hover:bg-white"
                            >
                              <Edit className="mr-2 h-4 w-4" style={{ color: GREEN_ACCENT }} />
                              Edit
                            </Button>
                          </Link>
                          <Button
                            variant="outline"
                            size="sm"
                            onClick={() => handleDelete(post.id)}
                            disabled={deletingId === post.id}
                            style={{ backgroundColor: BEIGE_BACKGROUND, color: PRIMARY_DARK_BLUE, borderColor: PRIMARY_DARK_BLUE }}
                            className="hover:bg-red-50"
                          >
                            <Trash2 className="mr-2 h-4 w-4 text-destructive" />
                            {deletingId === post.id ? "Deleting..." : "Delete"}
                          </Button>
                        </div>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              ))
            )}
          </div>
        </div>
      </section>
    </div>
  )
}
