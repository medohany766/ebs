class Api::Admin::DashboardController < ApplicationController
  include Authenticable

  def index
    stats = {
      total_courses: Course.count,
      total_applications: Application.count,
      pending_applications: Application.where(status: "pending").count,
      total_instructors: Instructor.count,
      total_blog_posts: BlogPost.count
    }
    render json: stats
  rescue StandardError => e
    Rails.logger.error "Dashboard stats error: #{e.message}"
    Rails.logger.error e.backtrace.join("\n")
    render json: { error: "Failed to load dashboard statistics" }, status: :internal_server_error
  end
end
