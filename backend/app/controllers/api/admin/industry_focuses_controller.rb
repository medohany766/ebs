class Api::Admin::IndustryFocusesController < ApplicationController
  include Authenticable

  def index
    industry_focuses = IndustryFocus.all.order(:name)
    render json: industry_focuses.map { |industry_focus| industry_focus_json(industry_focus) }
  end

  def show
    industry_focus = IndustryFocus.find(params[:id])
    render json: industry_focus_json(industry_focus)
  end

  def create
    industry_focus = IndustryFocus.new(industry_focus_params)

    if industry_focus.save
      render json: industry_focus_json(industry_focus), status: :created
    else
      render json: { errors: industry_focus.errors.full_messages }, status: :unprocessable_entity
    end
  end

  def update
    industry_focus = IndustryFocus.find(params[:id])

    if industry_focus.update(industry_focus_params)
      render json: industry_focus_json(industry_focus)
    else
      render json: { errors: industry_focus.errors.full_messages }, status: :unprocessable_entity
    end
  end

  def destroy
    industry_focus = IndustryFocus.find(params[:id])
    
    if industry_focus.courses.any?
      render json: { error: "Cannot delete industry focus with associated courses. Please remove course associations first." }, status: :unprocessable_entity
    else
      industry_focus.destroy
      head :no_content
    end
  end

  private

  def industry_focus_json(industry_focus)
    {
      id: industry_focus.id,
      key: industry_focus.key,
      name: industry_focus.name,
      description: industry_focus.description,
      icon_name: industry_focus.icon_name,
      courses_count: industry_focus.courses.count,
      created_at: industry_focus.created_at,
      updated_at: industry_focus.updated_at
    }
  end

  def industry_focus_params
    params.require(:industry_focus).permit(:key, :name, :description, :icon_name)
  end
end

