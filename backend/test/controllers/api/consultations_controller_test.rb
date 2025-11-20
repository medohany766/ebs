require "test_helper"

class Api::ConsultationsControllerTest < ActionDispatch::IntegrationTest
  test "should create consultation" do
    post api_consultations_path, params: {
      consultation: {
        full_name: "John Doe",
        work_email: "john@example.com",
        company_name: "Test Company",
        industry: "Technology",
        phone: "+1234567890",
        message: "I'm interested in consultation"
      }
    }
    
    assert_response :created
    json_response = JSON.parse(response.body)
    assert_equal "John Doe", json_response["full_name"]
    assert_equal "pending", json_response["status"]
  end

  test "should not create consultation with invalid data" do
    post api_consultations_path, params: {
      consultation: {
        full_name: "",
        work_email: "invalid-email"
      }
    }
    
    assert_response :unprocessable_entity
    json_response = JSON.parse(response.body)
    assert_not_nil json_response["errors"]
  end
end

