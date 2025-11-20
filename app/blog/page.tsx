import { Navbar } from "@/components/navbar"
import { PRIMARY_DARK_BLUE, BEIGE_BACKGROUND, GREEN_ACCENT } from "@/lib/colors"
import {
  fetchBlogPosts,
  fetchFeaturedBlogPosts,
  blogCategories,
  type BlogCategory,
  type BlogPost,
} from "@/lib/blog-posts"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Clock, Calendar, Search } from "lucide-react"
import Link from "next/link"
import Image from "next/image"

export const dynamic = "force-dynamic"

export default async function BlogPage({
  searchParams,
}: {
  searchParams: Promise<{ category?: string; search?: string }>
}) {
  const { category, search } = await searchParams
  const selectedCategory = category as BlogCategory | undefined
  const searchQuery = search?.trim() || ""

  const [filteredPosts, featuredPosts] = await Promise.all([
    fetchBlogPosts({
      category: selectedCategory,
      search: searchQuery || undefined,
    }),
    !selectedCategory && !searchQuery ? fetchFeaturedBlogPosts() : Promise.resolve([] as BlogPost[]),
  ])

  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />

      <main className="flex-1">
        {/* Hero Section */}
        <section className="py-16 md:py-24" style={{ backgroundColor: PRIMARY_DARK_BLUE }}>
          <div className="container mx-auto px-4">
            <div className="max-w-3xl mx-auto text-center">
              <h1 className="text-4xl md:text-5xl font-bold mb-4 text-white">Insights & Knowledge</h1>
              <p className="text-xl text-white/80 mb-8">
                Stay informed with the latest trends, research, and insights from industry experts
              </p>

              {/* Search Bar */}
              <form className="flex gap-2 max-w-xl mx-auto">
                <div className="relative flex-1">
                  <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                  <Input name="search" placeholder="Search articles..." className="pl-10 bg-white" defaultValue={searchQuery} />
                </div>
                <Button 
                  type="submit"
                  style={{ backgroundColor: BEIGE_BACKGROUND, color: PRIMARY_DARK_BLUE }}
                  className="hover:opacity-90"
                >
                  Search
                </Button>
              </form>
            </div>
          </div>
        </section>

        {/* Category Filter */}
        <section className="sticky top-16 z-10 border-b" style={{ backgroundColor: BEIGE_BACKGROUND }}>
          <div className="container mx-auto px-4 py-4">
            <div className="flex gap-2 overflow-x-auto pb-2">
              <Link href="/blog">
                <Button 
                  size="sm"
                  style={
                    !selectedCategory 
                      ? { backgroundColor: PRIMARY_DARK_BLUE, color: BEIGE_BACKGROUND }
                      : { backgroundColor: "transparent", color: PRIMARY_DARK_BLUE, borderColor: PRIMARY_DARK_BLUE }
                  }
                  className={!selectedCategory ? "hover:opacity-90" : "hover:bg-white/50"}
                >
                  All Articles
                </Button>
              </Link>
              {blogCategories.map((category) => (
                <Link key={category} href={`/blog?category=${category}`}>
                  <Button 
                    size="sm"
                    style={
                      selectedCategory === category
                        ? { backgroundColor: PRIMARY_DARK_BLUE, color: BEIGE_BACKGROUND }
                        : { backgroundColor: "transparent", color: PRIMARY_DARK_BLUE, borderColor: PRIMARY_DARK_BLUE }
                    }
                    className={selectedCategory === category ? "hover:opacity-90" : "hover:bg-white/50"}
                  >
                    {category}
                  </Button>
                </Link>
              ))}
            </div>
          </div>
        </section>

        {/* Featured Posts */}
        {!selectedCategory && !searchQuery && featuredPosts.length > 0 && (
          <section className="py-12" style={{ backgroundColor: BEIGE_BACKGROUND }}>
            <div className="container mx-auto px-4">
              <h2 className="text-3xl font-bold mb-8 text-foreground">Featured Articles</h2>
              <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
                {featuredPosts.map((post) => (
                  <Card key={post.id} className="overflow-hidden hover:shadow-lg transition-shadow">
                    <div className="relative h-48 w-full">
                      <Image src={post.imageUrl || "/placeholder.svg"} alt={post.title} fill className="object-cover" />
                      <Badge className="absolute top-4 left-4">{post.category}</Badge>
                    </div>
                    <CardHeader>
                      <CardTitle className="line-clamp-2">
                        <Link href={`/blog/${post.slug}`} className="transition-colors hover:text-[#202b60]">
                          {post.title}
                        </Link>
                      </CardTitle>
                      <CardDescription className="line-clamp-2">{post.excerpt}</CardDescription>
                    </CardHeader>
                    <CardContent>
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
                      <Link href={`/blog/${post.slug}`}>
                        <Button 
                          variant="outline" 
                          className="w-full"
                          style={{ backgroundColor: PRIMARY_DARK_BLUE, color: BEIGE_BACKGROUND, borderColor: PRIMARY_DARK_BLUE }}
                        >
                          Read More
                        </Button>
                      </Link>
                    </CardContent>
                  </Card>
                ))}
              </div>
            </div>
          </section>
        )}

        {/* All Posts */}
        <section className="py-12" style={{ backgroundColor: BEIGE_BACKGROUND }}>
          <div className="container mx-auto px-4">
            <h2 className="text-3xl font-bold mb-8 text-foreground">
              {selectedCategory ? `${selectedCategory} Articles` : "All Articles"}
            </h2>

            {filteredPosts.length === 0 ? (
              <div className="text-center py-12">
                <p className="text-foreground">No articles found matching your criteria.</p>
              </div>
            ) : (
              <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
                {filteredPosts.map((post) => (
                  <Card key={post.id} className="overflow-hidden hover:shadow-lg transition-shadow">
                    <div className="relative h-48 w-full">
                      <Image src={post.imageUrl || "/placeholder.svg"} alt={post.title} fill className="object-cover" />
                      <Badge className="absolute top-4 left-4">{post.category}</Badge>
                    </div>
                    <CardHeader>
                      <CardTitle className="line-clamp-2">
                        <Link href={`/blog/${post.slug}`} className="transition-colors hover:text-[#202b60]">
                          {post.title}
                        </Link>
                      </CardTitle>
                      <CardDescription className="line-clamp-2">{post.excerpt}</CardDescription>
                    </CardHeader>
                    <CardContent>
                      <div className="flex items-center gap-2 mb-4">
                        <Image
                          src={post.authorImageUrl || "/placeholder.svg"}
                          alt={post.author}
                          width={32}
                          height={32}
                          className="rounded-full"
                        />
                        <div className="text-sm">
                          <p className="font-medium">{post.author}</p>
                          <p className="text-muted-foreground text-xs">{post.authorRole}</p>
                        </div>
                      </div>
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
                      <div className="flex flex-wrap gap-2 mb-4">
                        {post.tags.slice(0, 3).map((tag) => (
                          <Badge key={tag} variant="secondary" className="text-xs" style={{ backgroundColor: GREEN_ACCENT, color: "white" }}>
                            {tag}
                          </Badge>
                        ))}
                      </div>
                      <Link href={`/blog/${post.slug}`}>
                        <Button 
                          variant="outline" 
                          className="w-full"
                          style={{ backgroundColor: PRIMARY_DARK_BLUE, color: BEIGE_BACKGROUND, borderColor: PRIMARY_DARK_BLUE }}
                        >
                          Read More
                        </Button>
                      </Link>
                    </CardContent>
                  </Card>
                ))}
              </div>
            )}
          </div>
        </section>
      </main>
    </div>
  )
}
