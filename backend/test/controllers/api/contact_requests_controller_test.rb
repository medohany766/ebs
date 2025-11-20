require "test_helper"

class Api::ContactRequestsControllerTest < ActionDispatch::IntegrationTest
  test "should create contact request" do
    post api_contact_requests_path, params: {
      contact_request: {
        name: "John Doe",
        email: "john@example.com",
        phone: "+1234567890",
        subject: "Programme enquiries",
        message: "I have a question about your programmes"
      }
    }
    
    assert_response :created
    json_response = JSON.parse(response.body)
    assert_equal "John Doe", json_response["name"]
    assert_equal "new", json_response["status"]
  end

  test "should not create contact request with invalid data" do
    post api_contact_requests_path, params: {
      contact_request: {
        name: "",
        email: "invalid-email",
        subject: "",
        message: ""
      }
    }
    
    assert_response :unprocessable_entity
    json_response = JSON.parse(response.body)
    assert_not_nil json_response["errors"]
  end
end

