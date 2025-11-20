require "test_helper"

class Api::AdvisoryBoardMembersControllerTest < ActionDispatch::IntegrationTest
  test "should get index" do
    member1 = create(:advisory_board_member)
    member2 = create(:advisory_board_member)
    
    get api_advisory_board_members_path
    
    assert_response :success
    json_response = JSON.parse(response.body)
    assert_equal 2, json_response.length
  end

  test "should return members ordered by name" do
    member_b = create(:advisory_board_member, name: "B Member")
    member_a = create(:advisory_board_member, name: "A Member")
    
    get api_advisory_board_members_path
    
    assert_response :success
    json_response = JSON.parse(response.body)
    assert_equal "A Member", json_response[0]["name"]
    assert_equal "B Member", json_response[1]["name"]
  end
end

