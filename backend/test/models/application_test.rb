require "test_helper"

class ApplicationTest < ActiveSupport::TestCase
  test "should be valid with valid attributes" do
    application = build(:application)
    assert application.valid?
  end

  test "should require first_name" do
    application = build(:application, first_name: nil)
    assert_not application.valid?
    assert_includes application.errors[:first_name], "can't be blank"
  end

  test "should require last_name" do
    application = build(:application, last_name: nil)
    assert_not application.valid?
    assert_includes application.errors[:last_name], "can't be blank"
  end

  test "should require email" do
    application = build(:application, email: nil)
    assert_not application.valid?
    assert_includes application.errors[:email], "can't be blank"
  end

  test "should validate email format" do
    application = build(:application, email: "invalid-email")
    assert_not application.valid?
    assert_includes application.errors[:email], "is invalid"
  end

  test "should require phone" do
    application = build(:application, phone: nil)
    assert_not application.valid?
    assert_includes application.errors[:phone], "can't be blank"
  end

  test "should require status" do
    application = build(:application, status: nil)
    assert_not application.valid?
    assert_includes application.errors[:status], "can't be blank"
  end

  test "should have status enum values" do
    %w[pending contacted enrolled rejected].each do |status|
      application = create(:application, status: status)
      assert_equal status, application.status
    end
  end

  test "should set submitted_at on create" do
    application = create(:application, submitted_at: nil)
    assert_not_nil application.submitted_at
    assert application.submitted_at <= Time.current
  end

  test "should belong to course" do
    course = create(:course)
    application = create(:application, course: course)
    assert_equal course, application.course
  end

  test "should allow course to be optional" do
    application = build(:application, course: nil)
    assert application.valid?
  end
end

