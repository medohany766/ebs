class Api::Admin::ContactRequestsController < ApplicationController
  include Authenticable

  def index
    requests = ContactRequest.order(created_at: :desc)
    requests = requests.where(status: params[:status]) if params[:status].present?

    if params[:search].present?
      term = "%#{params[:search]}%"
      requests = requests.where("name ILIKE ? OR email ILIKE ? OR subject ILIKE ?", term, term, term)
    end

    render json: requests
  end

  def show
    request = ContactRequest.find(params[:id])
    render json: request
  end

  def update
    request = ContactRequest.find(params[:id])

    if request.update(update_params)
      render json: request
    else
      render json: { errors: request.errors.full_messages }, status: :unprocessable_entity
    end
  end

  private

  def update_params
    params.require(:contact_request).permit(:status, :notes, :handled_at)
  end
end
