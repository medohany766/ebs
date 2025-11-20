class Api::Admin::CoursesController < ApplicationController
  include Authenticable

  def index
    courses = Course.all
    render json: courses.map { |course| course_json(course) }
  end

  def show
    course = Course.find(params[:id])
    render json: course_json(course, include_details: true)
  end

  def create
    course = Course.new(course_params)

    # Handle prerequisites and learning_outcomes if provided as JSON strings
    # These come as JSON strings from FormData and need to be stored as-is
    if params[:course].key?(:prerequisites)
      prereq_value = params[:course][:prerequisites]
      # If it's a JSON string like "[]", store it; otherwise store nil/empty
      course.prerequisites = prereq_value.present? && prereq_value != '[]' ? prereq_value : nil
    end

    if params[:course].key?(:learning_outcomes)
      outcome_value = params[:course][:learning_outcomes]
      # If it's a JSON string like "[]", store it; otherwise store nil/empty
      course.learning_outcomes = outcome_value.present? && outcome_value != '[]' ? outcome_value : nil
    end

    if course.save
      # Handle industry focuses if provided
      if params[:course].key?(:industry_focus_ids)
        industry_focus_ids = parse_industry_focus_ids(params[:course][:industry_focus_ids])
        course.industry_focuses = IndustryFocus.where(id: industry_focus_ids)
      end

      # Handle modules and topics if provided
      parsed_modules.each do |module_params|
        module_data = module_params.with_indifferent_access
        course_module = course.course_modules.create!(
          number: module_data[:number] || course.course_modules.count + 1,
          title: module_data[:title],
          duration: module_data[:duration]
        )

        Array(module_data[:topics]).each do |topic_params|
          topic_data = topic_params.with_indifferent_access
          course_module.course_topics.create!(
            name: topic_data[:name],
            description: topic_data[:description]
          )
        end
      end

      # Handle resources if provided
      parsed_resources.each do |resource_params|
        resource_data = resource_params.with_indifferent_access
        course.course_resources.create!(
          resource_type: resource_data[:type] || resource_data[:resource_type],
          name: resource_data[:name],
          description: resource_data[:description]
        )
      end

      render json: course_json(course, include_details: true), status: :created
    else
      render json: { errors: course.errors.full_messages }, status: :unprocessable_entity
    end
  end

  def update
    course = Course.find(params[:id])

    # Handle prerequisites and learning_outcomes if provided as JSON strings
    # These come as JSON strings from FormData and need to be stored as-is
    if params[:course].key?(:prerequisites)
      prereq_value = params[:course][:prerequisites]
      # If it's a JSON string like "[]", clear it; otherwise store the value
      course.prerequisites = prereq_value.present? && prereq_value != '[]' ? prereq_value : nil
    end

    if params[:course].key?(:learning_outcomes)
      outcome_value = params[:course][:learning_outcomes]
      # If it's a JSON string like "[]", clear it; otherwise store the value
      course.learning_outcomes = outcome_value.present? && outcome_value != '[]' ? outcome_value : nil
    end

    if course.update(course_params)
      # Handle industry focuses if provided
      if params[:course].key?(:industry_focus_ids)
        industry_focus_ids = parse_industry_focus_ids(params[:course][:industry_focus_ids])
        course.industry_focuses = IndustryFocus.where(id: industry_focus_ids)
      end

      render json: course_json(course, include_details: true)
    else
      render json: { errors: course.errors.full_messages }, status: :unprocessable_entity
    end
  end

  def destroy
    course = Course.find(params[:id])
    course.destroy
    head :no_content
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

  def course_params
    params.require(:course).permit(
      :title, :description, :full_description, :instructor_name,
      :track, :seniority, :segment, :duration,
      :price, :image, :brochure, :prerequisites, :learning_outcomes
    )
  end

  def parsed_modules
    parse_nested_param_array(params.dig(:course, :modules))
  end

  def parsed_resources
    parse_nested_param_array(params.dig(:course, :resources))
  end

  def parse_nested_param_array(value)
    return [] if value.blank?

    array =
      if value.is_a?(String)
        begin
          JSON.parse(value)
        rescue JSON::ParserError
          []
        end
      elsif value.is_a?(Array)
        value
      elsif value.is_a?(ActionController::Parameters) && value.respond_to?(:to_unsafe_h)
        value.to_unsafe_h.values
      else
        []
      end

    array.map do |element|
      element.is_a?(ActionController::Parameters) ? element.to_unsafe_h : element
    end
  end

  def parse_industry_focus_ids(value)
    return [] if value.blank?

    ids =
      if value.is_a?(String)
        begin
          parsed = JSON.parse(value)
          parsed.is_a?(Array) ? parsed : []
        rescue JSON::ParserError
          value.split(",").map(&:strip).reject(&:blank?)
        end
      elsif value.is_a?(Array)
        value
      else
        []
      end

    ids.map(&:to_i).reject(&:zero?)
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
