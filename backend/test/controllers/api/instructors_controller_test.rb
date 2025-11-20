require "test_helper"

class Api::InstructorsControllerTest < ActionDispatch::IntegrationTest
  test "should get index" do
    instructor1 = create(:instructor)
    instructor2 = create(:instructor)
    
    get api_instructors_path
    
    assert_response :success
    json_response = JSON.parse(response.body)
    assert_equal 2, json_response.length
  end

  test "should show instructor" do
    instructor = create(:instructor)
    
    get api_instructor_path(instructor)
    
    assert_response :success
    json_response = JSON.parse(response.body)
    assert_equal instructor.id, json_response["id"]
    assert_equal instructor.name, json_response["name"]
  end

  test "should return 404 for non-existent instructor" do
    get api_instructor_path(99999)
    
    assert_response :not_found
  end
end

