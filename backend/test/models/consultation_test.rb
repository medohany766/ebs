require "test_helper"

class ConsultationTest < ActiveSupport::TestCase
  test "should be valid with valid attributes" do
    consultation = build(:consultation)
    assert consultation.valid?
  end

  test "should require full_name" do
    consultation = build(:consultation, full_name: nil)
    assert_not consultation.valid?
    assert_includes consultation.errors[:full_name], "can't be blank"
  end

  test "should require work_email" do
    consultation = build(:consultation, work_email: nil)
    assert_not consultation.valid?
    assert_includes consultation.errors[:work_email], "can't be blank"
  end

  test "should validate work_email format" do
    consultation = build(:consultation, work_email: "invalid-email")
    assert_not consultation.valid?
    assert_includes consultation.errors[:work_email], "is invalid"
  end

  test "should require status" do
    consultation = build(:consultation, status: nil)
    assert_not consultation.valid?
    assert_includes consultation.errors[:status], "can't be blank"
  end

  test "should have status enum values" do
    %w[pending contacted completed cancelled].each do |status|
      consultation = create(:consultation, status: status)
      assert_equal status, consultation.status
    end
  end

  test "should set submitted_at on create" do
    consultation = create(:consultation, submitted_at: nil)
    assert_not_nil consultation.submitted_at
    assert consultation.submitted_at <= Time.current
  end

  test "should serialize interested_in as array" do
    consultation = create(:consultation, interested_in: ["Leadership", "Strategy"])
    assert_equal ["Leadership", "Strategy"], consultation.interested_in
    assert consultation.interested_in.is_a?(Array)
  end
end

