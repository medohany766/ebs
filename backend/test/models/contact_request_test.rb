require "test_helper"

class ContactRequestTest < ActiveSupport::TestCase
  test "should be valid with valid attributes" do
    contact_request = build(:contact_request)
    assert contact_request.valid?
  end

  test "should require name" do
    contact_request = build(:contact_request, name: nil)
    assert_not contact_request.valid?
    assert_includes contact_request.errors[:name], "can't be blank"
  end

  test "should require email" do
    contact_request = build(:contact_request, email: nil)
    assert_not contact_request.valid?
    assert_includes contact_request.errors[:email], "can't be blank"
  end

  test "should validate email format" do
    contact_request = build(:contact_request, email: "invalid-email")
    assert_not contact_request.valid?
    assert_includes contact_request.errors[:email], "is invalid"
  end

  test "should require subject" do
    contact_request = build(:contact_request, subject: nil)
    assert_not contact_request.valid?
    assert_includes contact_request.errors[:subject], "can't be blank"
  end

  test "should require message" do
    contact_request = build(:contact_request, message: nil)
    assert_not contact_request.valid?
    assert_includes contact_request.errors[:message], "can't be blank"
  end

  test "should validate status is in allowed values" do
    %w[new in_progress resolved closed].each do |status|
      contact_request = build(:contact_request, status: status)
      assert contact_request.valid?
    end
    
    contact_request = build(:contact_request, status: "invalid")
    assert_not contact_request.valid?
    assert_includes contact_request.errors[:status], "is not included in the list"
  end

  test "should allow phone to be optional" do
    contact_request = build(:contact_request, phone: nil)
    assert contact_request.valid?
  end
end

