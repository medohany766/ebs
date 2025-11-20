require "test_helper"

class Api::AuthenticationControllerTest < ActionDispatch::IntegrationTest
  test "should login with valid credentials" do
    user = create(:user, email: "test@example.com", password: "password123")
    
    post api_auth_login_path, params: {
      email: "test@example.com",
      password: "password123"
    }
    
    assert_response :success
    json_response = JSON.parse(response.body)
    assert_not_nil json_response["token"]
    assert_equal user.id, json_response["user"]["id"]
    assert_equal user.email, json_response["user"]["email"]
  end

  test "should not login with invalid email" do
    post api_auth_login_path, params: {
      email: "wrong@example.com",
      password: "password123"
    }
    
    assert_response :unauthorized
    json_response = JSON.parse(response.body)
    assert_equal "Invalid email or password", json_response["error"]
  end

  test "should not login with invalid password" do
    user = create(:user, email: "test@example.com", password: "password123")
    
    post api_auth_login_path, params: {
      email: "test@example.com",
      password: "wrong_password"
    }
    
    assert_response :unauthorized
    json_response = JSON.parse(response.body)
    assert_equal "Invalid email or password", json_response["error"]
  end

  test "should get current user with valid token" do
    user = create(:user)
    headers = auth_headers(user)
    
    get api_auth_me_path, headers: headers
    
    assert_response :success
    json_response = JSON.parse(response.body)
    assert_equal user.id, json_response["user"]["id"]
    assert_equal user.email, json_response["user"]["email"]
  end

  test "should not get current user without token" do
    get api_auth_me_path
    
    assert_response :unauthorized
    json_response = JSON.parse(response.body)
    assert_equal "Unauthorized", json_response["error"]
  end

  test "should not get current user with invalid token" do
    get api_auth_me_path, headers: { "Authorization" => "Bearer invalid_token" }
    
    assert_response :unauthorized
    json_response = JSON.parse(response.body)
    assert_equal "Unauthorized", json_response["error"]
  end

  test "should logout successfully" do
    post api_auth_logout_path
    
    assert_response :success
    json_response = JSON.parse(response.body)
    assert_equal "Logged out successfully", json_response["message"]
  end
end

