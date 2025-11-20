class Api::ConsultationsController < ApplicationController
  def create
    consultation = Consultation.new(consultation_params)
    consultation.status = "pending"
    consultation.submitted_at = Time.current

    if consultation.save
      render json: consultation, status: :created
    else
      render json: { errors: consultation.errors.full_messages }, status: :unprocessable_entity
    end
  end

  private

  def consultation_params
    params.require(:consultation).permit(
      :full_name, :work_email, :company_name, :industry,
      :company_size, :preferred_time, :additional_comments,
      interested_in: []
    )
  end
end
