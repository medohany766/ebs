"use client"

import { useState, useEffect } from "react"
import Image from "next/image"
import Link from "next/link"
import { Clock, Calendar } from "lucide-react"
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
  type CarouselApi,
} from "@/components/ui/carousel"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { apiClient } from "@/lib/api"
import { PRIMARY_DARK_BLUE, BEIGE_BACKGROUND, GREEN_ACCENT } from "@/lib/colors"
import type { BlogPost } from "@/lib/blog-posts"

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

export default function BlogCarousel() {
  const [posts, setPosts] = useState<BlogPost[]>([])
  const [isLoading, setIsLoading] = useState(true)
  const [api, setApi] = useState<CarouselApi>()

  useEffect(() => {
    const loadPosts = async () => {
      try {
        setIsLoading(true)
        const featuredData = await apiClient.getBlogPosts({ featured: true })
        const normalizedFeatured = featuredData.map(normalizeBlogPost)
        if (normalizedFeatured.length > 0) {
          setPosts(normalizedFeatured)
        } else {
          const allData = await apiClient.getBlogPosts()
          setPosts(allData.map(normalizeBlogPost))
        }
      } catch (error) {
        console.error("Error fetching blog posts:", error)
        setPosts([])
      } finally {
        setIsLoading(false)
      }
    }

    loadPosts()
  }, [])

  useEffect(() => {
    if (!api || posts.length === 0) return
    
    // Wait for DOM to update and images to load before recalculating
    const timer = setTimeout(() => {
      // Embla should automatically detect slides, but we can trigger a recalculation
      // by accessing the API methods which forces it to recalculate
      try {
        // Check if we can scroll - this forces Embla to recalculate
        const canScroll = api.canScrollNext()
        console.log('Carousel can scroll next:', canScroll, 'Total posts:', posts.length)
      } catch (error) {
        console.error('Error checking carousel scroll state:', error)
      }
    }, 500)
    
    return () => clearTimeout(timer)
  }, [api, posts])

  if (isLoading) {
    return (
      <section className="py-16 md:py-24 px-4 sm:px-6 lg:px-8" style={{ backgroundColor: PRIMARY_DARK_BLUE }}>
        <div className="max-w-7xl mx-auto">
          <div className="text-center text-white mb-12">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">Latest Insights</h2>
            <p className="text-lg text-white/80">Loading blog posts...</p>
          </div>
        </div>
      </section>
    )
  }

  if (posts.length === 0) {
    return null
  }

  return (
    <section className="py-16 md:py-24 px-4 sm:px-6 lg:px-8" style={{ backgroundColor: PRIMARY_DARK_BLUE }}>
      <div className="max-w-7xl mx-auto">
        <div className="text-center text-white mb-12">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">Latest Insights</h2>
          <p className="text-lg text-white/80">Stay informed with the latest trends and insights from industry experts</p>
        </div>

        <div className="relative">
          <Carousel
            key={`carousel-${posts.length}`}
            setApi={setApi}
            opts={{
              align: "start",
              loop: false,
            }}
            className="w-full"
          >
            <CarouselContent className="-ml-2 md:-ml-4">
              {posts.map((post) => (
                <CarouselItem key={post.id} className="pl-2 md:pl-4 basis-full md:basis-1/2 lg:basis-1/3">
                  <Card className="overflow-hidden hover:shadow-xl transition-all duration-300 hover:-translate-y-1 bg-white h-full p-0">
                    <Link href={`/blog/${post.slug}`} className="block">
                      <div className="relative h-48 w-full">
                        <Image
                          src={post.imageUrl || "/placeholder.svg"}
                          alt={post.title}
                          fill
                          className="object-cover"
                        />
                        <Badge className="absolute top-4 left-4 text-white" style={{ backgroundColor: PRIMARY_DARK_BLUE }}>
                          {post.category}
                        </Badge>
                      </div>
                      <CardHeader className="pt-6 px-6 pb-0">
                        <CardTitle className="line-clamp-2 text-foreground transition-colors" onMouseEnter={(e) => e.currentTarget.style.color = PRIMARY_DARK_BLUE} onMouseLeave={(e) => e.currentTarget.style.color = ""}>
                          {post.title}
                        </CardTitle>
                        <CardDescription className="line-clamp-2">{post.excerpt}</CardDescription>
                      </CardHeader>
                      <CardContent className="px-6">
                        <div className="flex items-center gap-4 text-sm text-muted-foreground mb-4">
                          <div className="flex items-center gap-1">
                            <Clock className="h-4 w-4" />
                            {post.readTime} min
                          </div>
                          <div className="flex items-center gap-1">
                            <Calendar className="h-4 w-4" />
                            {new Date(post.publishedAt).toLocaleDateString()}
                          </div>
                        </div>
                      </CardContent>
                    </Link>
                  </Card>
                </CarouselItem>
              ))}
            </CarouselContent>
            <CarouselPrevious className="text-white border-white/20 hover:bg-white/10 hover:border-white/40 -left-12 z-30" style={{ backgroundColor: PRIMARY_DARK_BLUE }} />
            <CarouselNext className="text-white border-white/20 hover:bg-white/10 hover:border-white/40 -right-12 z-30" style={{ backgroundColor: PRIMARY_DARK_BLUE }} />
          </Carousel>
        </div>
      </div>
    </section>
  )
}

