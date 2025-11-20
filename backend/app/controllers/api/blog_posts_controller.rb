class Api::BlogPostsController < ApplicationController
  def index
    posts = BlogPost.all.order(published_at: :desc)

    # Filter by category
    posts = posts.where(category: params[:category]) if params[:category].present?

    # Filter by featured
    posts = posts.where(featured: true) if params[:featured] == "true"

    # Search
    if params[:search].present?
      search_term = "%#{params[:search]}%"
      posts = posts.where(
        "title ILIKE ? OR excerpt ILIKE ? OR content ILIKE ?",
        search_term, search_term, search_term
      )
    end

    render json: posts.map { |post| blog_post_json(post) }
  end

  def show
    post = BlogPost.find_by(slug: params[:slug])
    if post
      render json: blog_post_json(post)
    else
      render json: { error: "Not found" }, status: :not_found
    end
  end

  private

  def blog_post_json(post)
    {
      id: post.id,
      slug: post.slug,
      title: post.title,
      excerpt: post.excerpt,
      content: post.content,
      author: post.author,
      author_role: post.author_role,
      author_image_url: post.author_image.attached? ? url_for(post.author_image) : nil,
      published_at: post.published_at,
      updated_at: post.updated_at,
      category: post.category,
      tags: post.tags || [],
      image_url: post.image.attached? ? url_for(post.image) : nil,
      read_time: post.read_time,
      featured: post.featured
    }
  end
end
