class Api::InstructorsController < ApplicationController
  def index
    instructors = Instructor.all
    render json: instructors.map { |instructor| instructor_json(instructor) }
  end

  def show
    instructor = Instructor.find(params[:id])
    render json: instructor_json(instructor)
  end

  private

  def instructor_json(instructor)
    {
      id: instructor.id,
      name: instructor.name,
      title: instructor.title,
      bio: instructor.bio,
      email: instructor.email,
      specializations: instructor.specializations || [],
      courses_count: instructor.courses_count,
      rating: instructor.rating.to_f,
      students: instructor.students_count,
      image: instructor.image.attached? ? url_for(instructor.image) : nil
    }
  end
end
