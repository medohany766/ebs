class Api::BrochureDownloadsController < ApplicationController
  def create
    brochure_download = BrochureDownload.new(brochure_download_params)
    brochure_download.downloaded_at = Time.current

    if brochure_download.save
      render json: brochure_download_json(brochure_download), status: :created
    else
      render json: { errors: brochure_download.errors.full_messages }, status: :unprocessable_entity
    end
  end

  private

  def brochure_download_params
    params.require(:brochure_download).permit(
      :name, :phone, :email, :course_id, :course_name
    )
  end

  def brochure_download_json(brochure_download)
    {
      id: brochure_download.id,
      name: brochure_download.name,
      phone: brochure_download.phone,
      email: brochure_download.email,
      course_id: brochure_download.course_id,
      course_name: brochure_download.course_name,
      downloaded_at: brochure_download.downloaded_at,
      created_at: brochure_download.created_at
    }
  end
end
