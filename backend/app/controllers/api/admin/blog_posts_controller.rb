class Api::Admin::BlogPostsController < ApplicationController
  include Authenticable

  def index
    posts = BlogPost.all.order(published_at: :desc)
    render json: posts.map { |post| blog_post_json(post) }
  end

  def show
    post = BlogPost.find(params[:id])
    render json: blog_post_json(post)
  end

  def create
    post = BlogPost.new(blog_post_params)
    post.slug = generate_slug(post.slug.presence || post.title)
    post.published_at ||= Time.current

    if post.save
      attach_images(post)
      render json: blog_post_json(post), status: :created
    else
      render json: { errors: post.errors.full_messages }, status: :unprocessable_entity
    end
  end

  def update
    post = BlogPost.find(params[:id])
    attrs = blog_post_params
    attrs[:slug] = generate_slug(attrs[:slug].presence || post.title)

    if post.update(attrs)
      attach_images(post)
      render json: blog_post_json(post)
    else
      render json: { errors: post.errors.full_messages }, status: :unprocessable_entity
    end
  end

  def destroy
    post = BlogPost.find(params[:id])
    post.destroy
    head :no_content
  end

  private

  def blog_post_params
    permitted = params.require(:blog_post).permit(
      :title,
      :slug,
      :excerpt,
      :content,
      :author,
      :author_role,
      :category,
      :read_time,
      :featured,
      :published_at,
      tags: []
    )

    permitted[:tags] = Array(permitted[:tags]).map(&:to_s).map(&:strip).reject(&:blank?)
    permitted[:read_time] = permitted[:read_time].to_i if permitted[:read_time]
    permitted
  end

  def generate_slug(value)
    value.to_s.parameterize
  end

  def attach_images(post)
    image_file = params.dig(:blog_post, :image)
    author_image_file = params.dig(:blog_post, :author_image)

    post.image.attach(image_file) if image_file.present?
    post.author_image.attach(author_image_file) if author_image_file.present?
  end

  def blog_post_json(post)
    {
      id: post.id,
      slug: post.slug,
      title: post.title,
      excerpt: post.excerpt,
      content: post.content,
      author: post.author,
      author_role: post.author_role,
      category: post.category,
      tags: post.tags || [],
      read_time: post.read_time,
      featured: post.featured,
      published_at: post.published_at,
      updated_at: post.updated_at,
      image_url: post.image.attached? ? url_for(post.image) : nil,
      author_image_url: post.author_image.attached? ? url_for(post.author_image) : nil
    }
  end
end
