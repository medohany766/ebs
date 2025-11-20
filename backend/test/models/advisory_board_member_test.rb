require "test_helper"

class AdvisoryBoardMemberTest < ActiveSupport::TestCase
  test "should be valid with valid attributes" do
    member = build(:advisory_board_member)
    assert member.valid?
  end

  test "should require name" do
    member = build(:advisory_board_member, name: nil)
    assert_not member.valid?
    assert_includes member.errors[:name], "can't be blank"
  end

  test "should require title" do
    member = build(:advisory_board_member, title: nil)
    assert_not member.valid?
    assert_includes member.errors[:title], "can't be blank"
  end

  test "should require company" do
    member = build(:advisory_board_member, company: nil)
    assert_not member.valid?
    assert_includes member.errors[:company], "can't be blank"
  end

  test "should allow bio to be optional" do
    member = build(:advisory_board_member, bio: nil)
    assert member.valid?
  end

  test "should allow image to be optional" do
    member = build(:advisory_board_member, image: nil)
    assert member.valid?
  end
end

