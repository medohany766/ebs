class Api::PasswordResetsController < ApplicationController
  # Request password reset (send email with token)
  def create
    user = User.find_by(email: params[:email])

    if user
      # Invalidate any existing tokens for this user
      user.password_reset_tokens.valid_tokens.update_all(used: true)

      # Create new reset token
      reset_token = user.password_reset_tokens.create!(
        ip_address: request.remote_ip,
        user_agent: request.user_agent
      )

      # Send password reset email
      UserMailer.password_reset(user, reset_token.token).deliver_later

      # Log the password reset request
      AuditLog.create(
        user: user,
        action: 'password_reset_requested',
        ip_address: request.remote_ip,
        user_agent: request.user_agent
      )
    end

    # Always return success to prevent email enumeration
    render json: {
      message: "If an account with that email exists, a password reset link has been sent."
    }, status: :ok
  end

  # Verify if a token is valid
  def verify
    token = PasswordResetToken.find_by(token: params[:token])

    if token&.valid_token?
      render json: {
        valid: true,
        email: token.user.email
      }, status: :ok
    else
      render json: {
        valid: false,
        error: "Invalid or expired reset token"
      }, status: :unprocessable_entity
    end
  end

  # Reset password using the token
  def update
    token = PasswordResetToken.find_by(token: params[:token])

    unless token&.valid_token?
      render json: { error: "Invalid or expired reset token" }, status: :unprocessable_entity
      return
    end

    user = token.user

    if user.update(password: params[:password], password_confirmation: params[:password_confirmation])
      # Mark token as used
      token.mark_as_used!

      # Send password changed notification
      UserMailer.password_changed(user).deliver_later

      # Log the password reset
      AuditLog.create(
        user: user,
        action: 'password_reset_completed',
        ip_address: request.remote_ip,
        user_agent: request.user_agent
      )

      render json: {
        message: "Password has been reset successfully"
      }, status: :ok
    else
      render json: {
        error: "Password reset failed",
        errors: user.errors.full_messages
      }, status: :unprocessable_entity
    end
  end
end
