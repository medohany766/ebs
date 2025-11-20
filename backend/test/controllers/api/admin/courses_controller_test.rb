require "test_helper"

class Api::Admin::CoursesControllerTest < ActionDispatch::IntegrationTest
  setup do
    @user = create(:user)
    @headers = auth_headers(@user)
  end

  test "should get index with authentication" do
    course1 = create(:course)
    course2 = create(:course)
    
    get api_admin_courses_path, headers: @headers
    
    assert_response :success
    json_response = JSON.parse(response.body)
    assert_equal 2, json_response.length
  end

  test "should not get index without authentication" do
    get api_admin_courses_path
    
    assert_response :unauthorized
  end

  test "should create course with authentication" do
    post api_admin_courses_path, headers: @headers, params: {
      course: {
        title: "Test Course",
        description: "Test Description",
        instructor_name: "Test Instructor",
        track: "executive",
        seniority: "senior",
        segment: "transformation-leadership",
        duration: "5 days",
        price: 5000.00
      }
    }
    
    assert_response :created
    json_response = JSON.parse(response.body)
    assert_equal "Test Course", json_response["title"]
    assert_equal "executive", json_response["track"]
  end

  test "should not create course without authentication" do
    post api_admin_courses_path, params: {
      course: {
        title: "Test Course",
        description: "Test Description"
      }
    }
    
    assert_response :unauthorized
  end

  test "should not create course with invalid data" do
    post api_admin_courses_path, headers: @headers, params: {
      course: {
        title: "",
        description: ""
      }
    }
    
    assert_response :unprocessable_entity
    json_response = JSON.parse(response.body)
    assert_not_nil json_response["errors"]
  end

  test "should show course with authentication" do
    course = create(:course)
    
    get api_admin_course_path(course), headers: @headers
    
    assert_response :success
    json_response = JSON.parse(response.body)
    assert_equal course.id, json_response["id"]
  end

  test "should update course with authentication" do
    course = create(:course, title: "Original Title")
    
    put api_admin_course_path(course), headers: @headers, params: {
      course: {
        title: "Updated Title"
      }
    }
    
    assert_response :success
    json_response = JSON.parse(response.body)
    assert_equal "Updated Title", json_response["title"]
    course.reload
    assert_equal "Updated Title", course.title
  end

  test "should delete course with authentication" do
    course = create(:course)
    
    delete api_admin_course_path(course), headers: @headers
    
    assert_response :no_content
    assert_nil Course.find_by(id: course.id)
  end

  test "should not delete course without authentication" do
    course = create(:course)
    
    delete api_admin_course_path(course)
    
    assert_response :unauthorized
    assert_not_nil Course.find_by(id: course.id)
  end
end

