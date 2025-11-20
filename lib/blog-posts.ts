const API_BASE_URL = process.env.NEXT_PUBLIC_API_URL || "http://localhost:3001/api"

export const blogCategories = [
  "Leadership",
  "Healthcare",
  "Sustainability",
  "Finance",
  "Technology",
  "Strategy",
] as const

export type BlogCategory = (typeof blogCategories)[number]

export interface BlogPost {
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

function normalizeBlogPost(data: any): BlogPost {
  return {
    id: data.id,
    slug: data.slug,
    title: data.title,
    excerpt: data.excerpt,
    content: data.content,
    author: data.author,
    authorRole: data.author_role,
    authorImageUrl: data.author_image_url,
    publishedAt: data.published_at,
    updatedAt: data.updated_at,
    category: data.category,
    tags: Array.isArray(data.tags) ? data.tags : [],
    imageUrl: data.image_url,
    readTime: Number(data.read_time),
    featured: !!data.featured,
  }
}

export async function fetchBlogPosts(params?: {
  category?: string
  featured?: boolean
  search?: string
}): Promise<BlogPost[]> {
  const url = new URL(`${API_BASE_URL}/blog`)
  if (params?.category) url.searchParams.set("category", params.category)
  if (params?.featured) url.searchParams.set("featured", "true")
  if (params?.search) url.searchParams.set("search", params.search)

  const response = await fetch(url.toString(), {
    headers: { Accept: "application/json" },
    next: { revalidate: 60 },
  })

  if (!response.ok) {
    throw new Error(`Failed to fetch blog posts: ${response.status} ${response.statusText}`)
  }

  const data = await response.json()
  return (Array.isArray(data) ? data : []).map(normalizeBlogPost)
}

export async function fetchFeaturedBlogPosts(): Promise<BlogPost[]> {
  return fetchBlogPosts({ featured: true })
}

export async function fetchBlogPostBySlug(slug: string): Promise<BlogPost | null> {
  const response = await fetch(`${API_BASE_URL}/blog/${encodeURIComponent(slug)}`, {
    headers: { Accept: "application/json" },
    cache: "no-store",
  })

  if (response.status === 404) {
    return null
  }

  if (!response.ok) {
    throw new Error(`Failed to fetch blog post: ${response.status} ${response.statusText}`)
  }

  const data = await response.json()
  return normalizeBlogPost(data)
}

export async function fetchRelatedBlogPosts(currentPost: BlogPost, limit = 3): Promise<BlogPost[]> {
  const sameCategory = await fetchBlogPosts({ category: currentPost.category })
  const related = sameCategory.filter(
    (post) =>
      post.slug !== currentPost.slug &&
      (post.category === currentPost.category || post.tags.some((tag) => currentPost.tags.includes(tag))),
  )

  return related.slice(0, limit)
}
