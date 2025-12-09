class Api::Admin::BrochureDownloadsController < ApplicationController
  include Authenticable

  def index
    downloads = BrochureDownload.all.order(downloaded_at: :desc)

    # Filter by course_id
    downloads = downloads.where(course_id: params[:course_id]) if params[:course_id].present?

    # Search by name, email, or course_name
    if params[:search].present?
      search_term = "%#{params[:search]}%"
      downloads = downloads.where(
        "name ILIKE ? OR email ILIKE ? OR course_name ILIKE ?",
        search_term, search_term, search_term
      )
    end

    render json: downloads.map { |download| brochure_download_json(download) }
  end

  def show
    download = BrochureDownload.find(params[:id])
    render json: brochure_download_json(download)
  end

  def stats
    stats = {
      total: BrochureDownload.count,
      this_month: BrochureDownload.where(downloaded_at: Time.current.beginning_of_month..Time.current.end_of_month).count,
      this_week: BrochureDownload.where(downloaded_at: Time.current.beginning_of_week..Time.current.end_of_week).count,
      today: BrochureDownload.where(downloaded_at: Time.current.beginning_of_day..Time.current.end_of_day).count
    }
    render json: stats
  end

  private

  def brochure_download_json(download)
    {
      id: download.id,
      name: download.name,
      phone: download.phone,
      email: download.email,
      course_id: download.course_id,
      course_name: download.course_name,
      downloaded_at: download.downloaded_at,
      created_at: download.created_at,
      updated_at: download.updated_at
    }
  end
end
