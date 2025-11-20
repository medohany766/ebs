require "test_helper"

class Api::Admin::DashboardControllerTest < ActionDispatch::IntegrationTest
  setup do
    @user = create(:user)
    @headers = auth_headers(@user)
  end

  test "should get dashboard stats with authentication" do
    create(:course)
    create(:course)
    create(:instructor)
    create(:blog_post)
    create(:application, status: "pending")
    create(:application, status: "enrolled")
    
    get api_admin_dashboard_path, headers: @headers
    
    assert_response :success
    json_response = JSON.parse(response.body)
    assert_equal 2, json_response["total_courses"]
    assert_equal 1, json_response["total_instructors"]
    assert_equal 1, json_response["total_blog_posts"]
    assert_equal 2, json_response["total_applications"]
    assert_equal 1, json_response["pending_applications"]
  end

  test "should not get dashboard stats without authentication" do
    get api_admin_dashboard_path
    
    assert_response :unauthorized
  end
end

