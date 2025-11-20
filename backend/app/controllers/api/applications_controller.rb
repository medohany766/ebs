class Api::ApplicationsController < ApplicationController
  def create
    application = Application.new(application_params)
    application.status = "pending"
    application.submitted_at = Time.current

    if application.save
      render json: application, status: :created
    else
      render json: { errors: application.errors.full_messages }, status: :unprocessable_entity
    end
  end

  private

  def application_params
    params.require(:application).permit(
      :course_id, :course_name, :first_name, :last_name,
      :email, :phone, :company, :position, :message
    )
  end
end
