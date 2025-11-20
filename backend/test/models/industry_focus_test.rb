require "test_helper"

class IndustryFocusTest < ActiveSupport::TestCase
  test "should be valid with valid attributes" do
    industry_focus = build(:industry_focus)
    assert industry_focus.valid?
  end

  test "should require key" do
    industry_focus = build(:industry_focus, key: nil)
    assert_not industry_focus.valid?
    assert_includes industry_focus.errors[:key], "can't be blank"
  end

  test "should require unique key" do
    create(:industry_focus, key: "healthcare")
    industry_focus = build(:industry_focus, key: "healthcare")
    assert_not industry_focus.valid?
    assert_includes industry_focus.errors[:key], "has already been taken"
  end

  test "should require name" do
    industry_focus = build(:industry_focus, name: nil)
    assert_not industry_focus.valid?
    assert_includes industry_focus.errors[:name], "can't be blank"
  end

  test "should have many courses through course_industry_focuses" do
    industry_focus = create(:industry_focus)
    course1 = create(:course)
    course2 = create(:course)
    
    CourseIndustryFocus.create!(course: course1, industry_focus: industry_focus)
    CourseIndustryFocus.create!(course: course2, industry_focus: industry_focus)
    
    assert_equal 2, industry_focus.courses.count
    assert_includes industry_focus.courses, course1
    assert_includes industry_focus.courses, course2
  end
end

