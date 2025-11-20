class Api::AuthenticationController < ApplicationController
  def login
    user = User.find_by(email: params[:email])

    if user&.authenticate(params[:password])
      token = JwtService.encode({ user_id: user.id })
      render json: {
        token: token,
        user: {
          id: user.id,
          email: user.email,
          name: user.name,
          role: user.role
        }
      }, status: :ok
    else
      render json: { error: "Invalid email or password" }, status: :unauthorized
    end
  end

  def me
    header = request.headers["Authorization"]
    token = header&.split(" ")&.last

    if token
      decoded = JwtService.decode(token)
      if decoded && decoded[:user_id]
        user = User.find_by(id: decoded[:user_id])
        if user
          render json: {
            user: {
              id: user.id,
              email: user.email,
              name: user.name,
              role: user.role
            }
          }, status: :ok
          return
        end
      end
    end

    render json: { error: "Unauthorized" }, status: :unauthorized
  end

  def logout
    # JWT tokens are stateless, so logout is handled client-side by removing the token
    render json: { message: "Logged out successfully" }, status: :ok
  end
end
