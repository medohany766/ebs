require "test_helper"

class Api::CoursesControllerTest < ActionDispatch::IntegrationTest
  test "should get index" do
    course1 = create(:course, track: "executive")
    course2 = create(:course, track: "credentials")
    
    get api_courses_path
    
    assert_response :success
    json_response = JSON.parse(response.body)
    assert_equal 2, json_response.length
  end

  test "should filter courses by track" do
    create(:course, track: "executive")
    create(:course, track: "credentials")
    
    get api_courses_path, params: { track: "executive" }
    
    assert_response :success
    json_response = JSON.parse(response.body)
    assert_equal 1, json_response.length
    assert_equal "executive", json_response[0]["track"]
  end

  test "should filter courses by seniority" do
    create(:course, seniority: "senior")
    create(:course, seniority: "entry")
    
    get api_courses_path, params: { seniority: "senior" }
    
    assert_response :success
    json_response = JSON.parse(response.body)
    assert_equal 1, json_response.length
    assert_equal "senior", json_response[0]["seniority"]
  end

  test "should filter courses by segment" do
    create(:course, segment: "transformation-leadership")
    create(:course, segment: "healthcare-excellence")
    
    get api_courses_path, params: { segment: "transformation-leadership" }
    
    assert_response :success
    json_response = JSON.parse(response.body)
    assert_equal 1, json_response.length
    assert_equal "transformation-leadership", json_response[0]["segment"]
  end

  test "should filter courses by industry focus" do
    industry_focus = create(:industry_focus, key: "healthcare")
    course1 = create(:course)
    course2 = create(:course)
    CourseIndustryFocus.create!(course: course1, industry_focus: industry_focus)
    
    get api_courses_path, params: { industry_focus_key: "healthcare" }
    
    assert_response :success
    json_response = JSON.parse(response.body)
    assert_equal 1, json_response.length
    assert_equal course1.id, json_response[0]["id"]
  end

  test "should show course with details" do
    course = create(:course)
    module1 = CourseModule.create!(course: course, number: 1, title: "Module 1", duration: "2 hours")
    CourseTopic.create!(course_module: module1, name: "Topic 1", description: "Description")
    
    get api_course_path(course)
    
    assert_response :success
    json_response = JSON.parse(response.body)
    assert_equal course.id, json_response["id"]
    assert_not_nil json_response["modules"]
    assert_equal 1, json_response["modules"].length
  end

  test "should return 404 for non-existent course" do
    get api_course_path(99999)
    
    assert_response :not_found
  end
end

