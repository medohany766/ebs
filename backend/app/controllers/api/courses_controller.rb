class Api::CoursesController < ApplicationController
  def index
    courses = Course.all

    # Filter by track
    courses = courses.where(track: params[:track]) if params[:track].present?

    # Filter by seniority
    courses = courses.where(seniority: params[:seniority]) if params[:seniority].present?

    # Filter by segment
    courses = courses.where(segment: params[:segment]) if params[:segment].present?

    # Filter by industry focus key
    if params[:industry_focus_key].present?
      courses = courses.joins(:industry_focuses).where(industry_focuses: { key: params[:industry_focus_key] }).distinct
    end

    render json: courses.map { |course| course_json(course) }
  end

  def show
    course = Course.find(params[:id])
    render json: course_json(course, include_details: true)
  end

  private

  def course_json(course, include_details: false)
    # Parse prerequisites and learning_outcomes as JSON arrays, fallback to empty array
    prerequisites = parse_json_array(course.prerequisites)
    learning_outcomes = parse_json_array(course.learning_outcomes)

    json = {
      id: course.id,
      title: course.title,
      description: course.description,
      full_description: course.full_description,
      instructor: course.instructor_name,
      track: course.track,
      seniority: course.seniority,
      segment: course.segment,
      duration: course.duration,
      price: course.price.to_f,
      image: course.image.attached? ? url_for(course.image) : nil,
      brochure: course.brochure.attached? ? url_for(course.brochure) : nil,
      prerequisites: prerequisites,
      learning_outcomes: learning_outcomes,
      industry_focuses: course.industry_focuses.map do |industry_focus|
        {
          id: industry_focus.id,
          key: industry_focus.key,
          name: industry_focus.name,
          description: industry_focus.description,
          icon_name: industry_focus.icon_name
        }
      end
    }

    if include_details
      json[:modules] = course.course_modules.order(:number).map do |module_item|
        {
          number: module_item.number,
          title: module_item.title,
          duration: module_item.duration,
          topics: module_item.course_topics.map do |topic|
            {
              name: topic.name,
              description: topic.description
            }
          end
        }
      end

      json[:resources] = course.course_resources.map do |resource|
        {
          type: resource.resource_type,
          name: resource.name,
          description: resource.description
        }
      end
    end

    json
  end

  def parse_json_array(value)
    return [] if value.blank?

    begin
      parsed = JSON.parse(value)
      parsed.is_a?(Array) ? parsed : []
    rescue JSON::ParserError
      # If not valid JSON, try splitting by newlines
      value.split("\n").map(&:strip).reject(&:blank?)
    end
  end
end
