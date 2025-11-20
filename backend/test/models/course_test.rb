require "test_helper"

class CourseTest < ActiveSupport::TestCase
  test "should be valid with valid attributes" do
    course = build(:course)
    assert course.valid?
  end

  test "should require title" do
    course = build(:course, title: nil)
    assert_not course.valid?
    assert_includes course.errors[:title], "can't be blank"
  end

  test "should require description" do
    course = build(:course, description: nil)
    assert_not course.valid?
    assert_includes course.errors[:description], "can't be blank"
  end

  test "should require instructor_name" do
    course = build(:course, instructor_name: nil)
    assert_not course.valid?
    assert_includes course.errors[:instructor_name], "can't be blank"
  end

  test "should require track" do
    course = build(:course, track: nil)
    assert_not course.valid?
    assert_includes course.errors[:track], "can't be blank"
  end

  test "should require seniority" do
    course = build(:course, seniority: nil)
    assert_not course.valid?
    assert_includes course.errors[:seniority], "can't be blank"
  end

  test "should require segment" do
    course = build(:course, segment: nil)
    assert_not course.valid?
    assert_includes course.errors[:segment], "can't be blank"
  end

  test "should require duration" do
    course = build(:course, duration: nil)
    assert_not course.valid?
    assert_includes course.errors[:duration], "can't be blank"
  end

  test "should require price" do
    course = build(:course, price: nil)
    assert_not course.valid?
    assert_includes course.errors[:price], "can't be blank"
  end

  test "should validate price is greater than or equal to 0" do
    course = build(:course, price: -1)
    assert_not course.valid?
    assert_includes course.errors[:price], "must be greater than or equal to 0"
  end

  test "should have track enum values" do
    course = create(:course, track: "executive")
    assert course.track_executive?
    
    course = create(:course, track: "credentials")
    assert course.track_credentials?
    
    course = create(:course, track: "corporate")
    assert course.track_corporate?
  end

  test "should have seniority enum values" do
    %w[entry intermediate senior executive].each do |seniority|
      course = create(:course, seniority: seniority)
      assert course.send("seniority_#{seniority}?")
    end
  end

  test "should have segment enum values" do
    %w[transformation-leadership healthcare-excellence sustainability-transition financial-risk].each do |segment|
      course = create(:course, segment: segment)
      assert course.send("segment_#{segment.gsub('-', '_')}?")
    end
  end

  test "should have many course_modules" do
    course = create(:course)
    module1 = CourseModule.create!(course: course, number: 1, title: "Module 1", duration: "2 hours")
    module2 = CourseModule.create!(course: course, number: 2, title: "Module 2", duration: "2 hours")
    
    assert_equal 2, course.course_modules.count
    assert_includes course.course_modules, module1
    assert_includes course.course_modules, module2
  end

  test "should have many applications" do
    course = create(:course)
    application1 = create(:application, course: course)
    application2 = create(:application, course: course)
    
    assert_equal 2, course.applications.count
    assert_includes course.applications, application1
    assert_includes course.applications, application2
  end

  test "should destroy dependent course_modules" do
    course = create(:course)
    module1 = CourseModule.create!(course: course, number: 1, title: "Module 1", duration: "2 hours")
    
    course.destroy
    assert_nil CourseModule.find_by(id: module1.id)
  end
end

