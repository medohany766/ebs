class Api::Admin::InstructorsController < ApplicationController
  include Authenticable
  include Rails.application.routes.url_helpers

  def index
    instructors = Instructor.all
    render json: instructors.map { |instructor| instructor_json(instructor) }
  end

  def show
    instructor = Instructor.find(params[:id])
    render json: instructor_json(instructor)
  end

  def create
    instructor = Instructor.new(instructor_params)

    if instructor.save
      render json: instructor_json(instructor), status: :created
    else
      render json: { errors: instructor.errors.full_messages }, status: :unprocessable_entity
    end
  end

  def update
    instructor = Instructor.find(params[:id])

    if instructor.update(instructor_params)
      render json: instructor_json(instructor)
    else
      render json: { errors: instructor.errors.full_messages }, status: :unprocessable_entity
    end
  end

  def destroy
    instructor = Instructor.find(params[:id])
    instructor.destroy
    head :no_content
  end

  private

  def instructor_json(instructor)
    {
      id: instructor.id,
      name: instructor.name,
      title: instructor.title,
      bio: instructor.bio,
      email: instructor.email,
      specializations: instructor.specializations,
      courses_count: instructor.courses_count,
      rating: instructor.rating.to_f,
      students_count: instructor.students_count,
      image: instructor.image.attached? ? url_for(instructor.image) : nil
    }
  end

  def instructor_params
    permitted = params.require(:instructor).permit(
      :name, :title, :bio, :email,
      :courses_count, :rating, :students_count, :image,
      specializations: []
    )

    if permitted[:specializations].is_a?(String)
      permitted[:specializations] = permitted[:specializations]
                                    .split(",")
                                    .map(&:strip)
                                    .reject(&:blank?)
    end

    permitted
  end
end
