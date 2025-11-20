require "test_helper"

class JwtServiceTest < ActiveSupport::TestCase
  test "should encode payload with expiration" do
    payload = { user_id: 1 }
    token = JwtService.encode(payload)
    
    assert_not_nil token
    assert token.is_a?(String)
  end

  test "should decode valid token" do
    payload = { user_id: 1 }
    token = JwtService.encode(payload)
    decoded = JwtService.decode(token)
    
    assert_not_nil decoded
    assert_equal 1, decoded[:user_id]
    assert decoded.is_a?(HashWithIndifferentAccess)
  end

  test "should return nil for invalid token" do
    decoded = JwtService.decode("invalid.token.here")
    assert_nil decoded
  end

  test "should return nil for malformed token" do
    decoded = JwtService.decode("not-a-valid-token")
    assert_nil decoded
  end

  test "should include expiration in encoded token" do
    payload = { user_id: 1 }
    token = JwtService.encode(payload)
    decoded = JwtService.decode(token)
    
    assert_not_nil decoded[:exp]
    assert decoded[:exp] > Time.current.to_i
  end

  test "should use custom expiration" do
    payload = { user_id: 1 }
    custom_exp = 1.hour.from_now
    token = JwtService.encode(payload, custom_exp)
    decoded = JwtService.decode(token)
    
    assert_equal custom_exp.to_i, decoded[:exp]
  end
end

