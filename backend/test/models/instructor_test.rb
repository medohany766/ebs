require "test_helper"

class InstructorTest < ActiveSupport::TestCase
  test "should be valid with valid attributes" do
    instructor = build(:instructor)
    assert instructor.valid?
  end

  test "should require name" do
    instructor = build(:instructor, name: nil)
    assert_not instructor.valid?
    assert_includes instructor.errors[:name], "can't be blank"
  end

  test "should require title" do
    instructor = build(:instructor, title: nil)
    assert_not instructor.valid?
    assert_includes instructor.errors[:title], "can't be blank"
  end

  test "should require bio" do
    instructor = build(:instructor, bio: nil)
    assert_not instructor.valid?
    assert_includes instructor.errors[:bio], "can't be blank"
  end

  test "should require email" do
    instructor = build(:instructor, email: nil)
    assert_not instructor.valid?
    assert_includes instructor.errors[:email], "can't be blank"
  end

  test "should require unique email" do
    create(:instructor, email: "test@example.com")
    instructor = build(:instructor, email: "test@example.com")
    assert_not instructor.valid?
    assert_includes instructor.errors[:email], "has already been taken"
  end

  test "should validate email format" do
    instructor = build(:instructor, email: "invalid-email")
    assert_not instructor.valid?
    assert_includes instructor.errors[:email], "is invalid"
  end

  test "should validate rating is between 0 and 5" do
    instructor = build(:instructor, rating: 5.5)
    assert_not instructor.valid?
    assert_includes instructor.errors[:rating], "must be less than or equal to 5.0"
    
    instructor = build(:instructor, rating: -0.1)
    assert_not instructor.valid?
    assert_includes instructor.errors[:rating], "must be greater than or equal to 0.0"
  end

  test "should validate courses_count is greater than or equal to 0" do
    instructor = build(:instructor, courses_count: -1)
    assert_not instructor.valid?
    assert_includes instructor.errors[:courses_count], "must be greater than or equal to 0"
  end

  test "should validate students_count is greater than or equal to 0" do
    instructor = build(:instructor, students_count: -1)
    assert_not instructor.valid?
    assert_includes instructor.errors[:students_count], "must be greater than or equal to 0"
  end

  test "should serialize specializations as array" do
    instructor = create(:instructor, specializations: ["Leadership", "Strategy"])
    assert_equal ["Leadership", "Strategy"], instructor.specializations
    assert instructor.specializations.is_a?(Array)
  end
end

