import { notFound } from "next/navigation"
import { PRIMARY_DARK_BLUE, BEIGE_BACKGROUND, GREEN_ACCENT } from "@/lib/colors"
import { Navbar } from "@/components/navbar"
import { fetchBlogPostBySlug, fetchRelatedBlogPosts } from "@/lib/blog-posts"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Clock, Calendar, ArrowLeft } from "lucide-react"
import Link from "next/link"
import Image from "next/image"
import { ShareButton } from "@/components/share-button"

export const dynamic = "force-dynamic"

export default async function BlogPostPage({
  params,
}: {
  params: Promise<{ slug: string }>
}) {
  const { slug } = await params
  const post = await fetchBlogPostBySlug(slug)

  if (!post) {
    notFound()
  }

  const relatedPosts = await fetchRelatedBlogPosts(post)

  const sanitize = (html: string) =>
    html
      .replace(/<script[\s\S]*?>[\s\S]*?<\/script>/gi, "")
      .replace(/on[a-z]+="[^"]*"/gi, "")
      .replace(/on[a-z]+='[^']*'/gi, "")

  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />

      <main className="flex-1">
        {/* Hero Section */}
        <section className="relative" style={{ backgroundColor: PRIMARY_DARK_BLUE }}>
          <div className="grid md:grid-cols-2 gap-0 items-stretch min-h-[400px] md:min-h-[500px]">
            {/* Left Side - Content */}
            <div className="order-1 flex flex-col justify-center text-center md:text-left text-white px-4 sm:px-6 lg:px-8 md:pl-12 lg:pl-16 py-12">
              <Link href="/blog" className="inline-flex items-center gap-2 text-white/80 hover:text-white mb-6 justify-center md:justify-start">
                <ArrowLeft size={20} style={{ color: GREEN_ACCENT }} />
                Back to Blog
              </Link>
              <Badge className="mb-4 bg-white/20 text-white border-white/30 justify-center md:justify-start inline-flex w-fit mx-auto md:mx-0">{post.category}</Badge>
              <h1 className="text-4xl md:text-5xl font-bold mb-4 text-balance max-w-4xl">{post.title}</h1>
            </div>

            {/* Right Side - Image */}
            <div className="order-2 h-full">
              <div className="relative w-full h-full min-h-[300px] md:min-h-[500px]">
                <Image src={post.imageUrl || "/placeholder.svg"} alt={post.title} fill className="object-cover" priority />
              </div>
            </div>
          </div>
        </section>

        {/* Article Meta */}
        <section style={{ backgroundColor: BEIGE_BACKGROUND }}>
          <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
            <div className="flex flex-wrap items-center justify-between gap-4">
              <div className="flex items-center gap-4">
                <Image
                  src={post.authorImageUrl || "/placeholder.svg"}
                  alt={post.author}
                  width={48}
                  height={48}
                  className="rounded-full"
                />
                <div>
                  <p className="font-semibold text-foreground">{post.author}</p>
                  <p className="text-sm text-muted-foreground">{post.authorRole}</p>
                </div>
              </div>
              <div className="flex items-center gap-6 text-sm text-muted-foreground">
                <div className="flex items-center gap-2">
                  <Calendar className="h-4 w-4" style={{ color: GREEN_ACCENT }} />
                  <span className="text-foreground">
                    {new Date(post.publishedAt).toLocaleDateString("en-US", {
                      year: "numeric",
                      month: "long",
                      day: "numeric",
                    })}
                  </span>
                </div>
                <div className="flex items-center gap-2">
                  <Clock className="h-4 w-4" style={{ color: GREEN_ACCENT }} />
                  <span className="text-foreground">{post.readTime} min read</span>
                </div>
                <ShareButton url={`/blog/${post.slug}`} title={post.title} />
              </div>
            </div>
          </div>
        </section>

        {/* Article Content */}
        <section className="py-12" style={{ backgroundColor: BEIGE_BACKGROUND }}>
          <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="max-w-3xl mx-auto bg-white rounded-lg p-8 shadow-sm">
              <div
                className="prose prose-lg dark:prose-invert max-w-none"
                dangerouslySetInnerHTML={{ __html: sanitize(post.content) }}
              />

              {/* Tags */}
              {post.tags.length > 0 && (
                <div className="mt-12 pt-8 border-t border-border">
                  <h3 className="text-sm font-semibold mb-4 text-foreground">Tags</h3>
                  <div className="flex flex-wrap gap-2">
                    {post.tags.map((tag) => (
                      <Badge key={tag} variant="secondary" style={{ backgroundColor: GREEN_ACCENT, color: "white" }}>
                        {tag}
                      </Badge>
                    ))}
                  </div>
                </div>
              )}
            </div>
          </div>
        </section>

        {/* Related Posts */}
        {relatedPosts.length > 0 && (
          <section className="py-12" style={{ backgroundColor: PRIMARY_DARK_BLUE }}>
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
              <h2 className="text-3xl font-bold mb-8 text-white">Related Articles</h2>
              <div className="grid md:grid-cols-3 gap-6">
                {relatedPosts.map((relatedPost) => (
                  <Card key={relatedPost.id} className="overflow-hidden bg-white hover:shadow-xl transition-shadow flex flex-col">
                    <div className="relative h-48 w-full">
                      <Image
                        src={relatedPost.imageUrl || "/placeholder.svg"}
                        alt={relatedPost.title}
                        fill
                        className="object-cover"
                      />
                      <Badge className="absolute top-4 left-4 bg-white/90 text-foreground">{relatedPost.category}</Badge>
                    </div>
                    <CardHeader>
                      <CardTitle className="line-clamp-2">
                        <Link href={`/blog/${relatedPost.slug}`} className="text-foreground transition-colors hover:text-[#202b60]">
                          {relatedPost.title}
                        </Link>
                      </CardTitle>
                      <CardDescription className="line-clamp-2">{relatedPost.excerpt}</CardDescription>
                    </CardHeader>
                    <CardContent>
                      <Link href={`/blog/${relatedPost.slug}`}>
                        <Button className="w-full" style={{ backgroundColor: PRIMARY_DARK_BLUE, color: BEIGE_BACKGROUND }}>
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

        {/* Back to Home Section */}
        <section className="py-12" style={{ backgroundColor: BEIGE_BACKGROUND }}>
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
            <Link href="/">
              <Button size="lg" style={{ backgroundColor: PRIMARY_DARK_BLUE, color: BEIGE_BACKGROUND }}>
                <ArrowLeft className="h-4 w-4 mr-2" />
                Back to Home
              </Button>
            </Link>
          </div>
        </section>
      </main>
    </div>
  )
}
