require "test_helper"

class Api::ApplicationsControllerTest < ActionDispatch::IntegrationTest
  test "should create application" do
    course = create(:course)
    
    post api_applications_path, params: {
      application: {
        course_id: course.id,
        course_name: course.title,
        first_name: "John",
        last_name: "Doe",
        email: "john@example.com",
        phone: "+1234567890",
        company: "Test Company",
        position: "Manager",
        message: "I'm interested in this course"
      }
    }
    
    assert_response :created
    json_response = JSON.parse(response.body)
    assert_equal "John", json_response["first_name"]
    assert_equal "pending", json_response["status"]
  end

  test "should not create application with invalid data" do
    post api_applications_path, params: {
      application: {
        first_name: "",
        email: "invalid-email"
      }
    }
    
    assert_response :unprocessable_entity
    json_response = JSON.parse(response.body)
    assert_not_nil json_response["errors"]
  end
end

