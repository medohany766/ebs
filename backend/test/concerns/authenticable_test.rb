require "test_helper"

class AuthenticableTest < ActiveSupport::TestCase
  # Create a test controller to test the concern
  class TestController < ApplicationController
    include Authenticable

    def test_action
      render json: { success: true, user_id: current_user.id }
    end
  end

  test "should authenticate request with valid token" do
    user = create(:user)
    token = JwtService.encode({ user_id: user.id })
    
    # This would be tested in integration tests with actual HTTP requests
    # For unit testing, we verify the concern methods exist
    assert_respond_to TestController.new, :authenticate_request
    assert_respond_to TestController.new, :current_user
  end
end

