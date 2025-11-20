class Api::Admin::ApplicationsController < ApplicationController
  include Authenticable

  def index
    applications = Application.all.order(submitted_at: :desc)

    # Filter by status
    applications = applications.where(status: params[:status]) if params[:status].present?

    # Search
    if params[:search].present?
      search_term = "%#{params[:search]}%"
      applications = applications.where(
        "first_name ILIKE ? OR last_name ILIKE ? OR email ILIKE ? OR course_name ILIKE ?",
        search_term, search_term, search_term, search_term
      )
    end

    render json: applications.map { |app| application_json(app) }
  end

  def show
    application = Application.find(params[:id])
    render json: application_json(application)
  end

  def update
    application = Application.find(params[:id])

    if application.update(application_params)
      # Set contacted_at if status changed to contacted
      if application.status == "contacted" && application.contacted_at.nil?
        application.update(contacted_at: Time.current)
      end

      render json: application_json(application)
    else
      render json: { errors: application.errors.full_messages }, status: :unprocessable_entity
    end
  end

  def stats
    stats = {
      total: Application.count,
      pending: Application.where(status: "pending").count,
      contacted: Application.where(status: "contacted").count,
      enrolled: Application.where(status: "enrolled").count,
      rejected: Application.where(status: "rejected").count
    }
    render json: stats
  end

  private

  def application_json(application)
    {
      id: application.id,
      course_id: application.course_id,
      course_name: application.course_name,
      first_name: application.first_name,
      last_name: application.last_name,
      email: application.email,
      phone: application.phone,
      company: application.company,
      position: application.position,
      message: application.message,
      status: application.status,
      submitted_at: application.submitted_at,
      contacted_at: application.contacted_at,
      notes: application.notes
    }
  end

  def application_params
    params.require(:application).permit(:status, :notes)
  end
end
