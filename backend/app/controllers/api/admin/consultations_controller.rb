class Api::Admin::ConsultationsController < ApplicationController
  include Authenticable

  def index
    consultations = Consultation.all.order(submitted_at: :desc)
    render json: consultations.map { |consultation| consultation_json(consultation) }
  end

  def show
    consultation = Consultation.find(params[:id])
    render json: consultation_json(consultation)
  end

  def update
    consultation = Consultation.find(params[:id])

    if consultation.update(consultation_params)
      render json: consultation_json(consultation)
    else
      render json: { errors: consultation.errors.full_messages }, status: :unprocessable_entity
    end
  end

  private

  def consultation_json(consultation)
    {
      id: consultation.id,
      full_name: consultation.full_name,
      work_email: consultation.work_email,
      company_name: consultation.company_name,
      industry: consultation.industry,
      company_size: consultation.company_size,
      interested_in: consultation.interested_in,
      additional_comments: consultation.additional_comments,
      preferred_time: consultation.preferred_time,
      status: consultation.status,
      submitted_at: consultation.submitted_at,
      created_at: consultation.created_at,
      updated_at: consultation.updated_at
    }
  end

  def consultation_params
    params.require(:consultation).permit(:status, :additional_comments, :preferred_time)
  end
end
