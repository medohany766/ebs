module AuthenticationHelpers
  def auth_headers(user)
    token = JwtService.encode({ user_id: user.id })
    { "Authorization" => "Bearer #{token}" }
  end

  def create_and_login_user
    user = create(:user)
    { user: user, headers: auth_headers(user) }
  end
end

