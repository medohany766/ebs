require "test_helper"

class Api::Admin::AdvisoryBoardMembersControllerTest < ActionDispatch::IntegrationTest
  setup do
    @user = create(:user)
    @headers = auth_headers(@user)
  end

  test "should get index with authentication" do
    member1 = create(:advisory_board_member)
    member2 = create(:advisory_board_member)
    
    get api_admin_advisory_board_members_path, headers: @headers
    
    assert_response :success
    json_response = JSON.parse(response.body)
    assert_equal 2, json_response.length
  end

  test "should create advisory board member with authentication" do
    post api_admin_advisory_board_members_path, headers: @headers, params: {
      advisory_board_member: {
        name: "John Doe",
        title: "CEO",
        company: "Test Company",
        bio: "Test bio"
      }
    }
    
    assert_response :created
    json_response = JSON.parse(response.body)
    assert_equal "John Doe", json_response["name"]
    assert_equal "CEO", json_response["title"]
  end

  test "should not create member without required fields" do
    post api_admin_advisory_board_members_path, headers: @headers, params: {
      advisory_board_member: {
        name: ""
      }
    }
    
    assert_response :unprocessable_entity
    json_response = JSON.parse(response.body)
    assert_not_nil json_response["errors"]
  end

  test "should update advisory board member with authentication" do
    member = create(:advisory_board_member, name: "Original Name")
    
    put api_admin_advisory_board_member_path(member), headers: @headers, params: {
      advisory_board_member: {
        name: "Updated Name"
      }
    }
    
    assert_response :success
    json_response = JSON.parse(response.body)
    assert_equal "Updated Name", json_response["name"]
    member.reload
    assert_equal "Updated Name", member.name
  end

  test "should delete advisory board member with authentication" do
    member = create(:advisory_board_member)
    
    delete api_admin_advisory_board_member_path(member), headers: @headers
    
    assert_response :no_content
    assert_nil AdvisoryBoardMember.find_by(id: member.id)
  end

  test "should not access without authentication" do
    get api_admin_advisory_board_members_path
    
    assert_response :unauthorized
  end
end

