class UserMailer < ApplicationMailer
  # Password reset email
  def password_reset(user, reset_token)
    @user = user
    @reset_token = reset_token
    @reset_url = "#{ENV['FRONTEND_URL']}/admin/reset-password?token=#{reset_token}"

    mail(
      to: @user.email,
      subject: 'Reset Your Password - Everest Consulting'
    )
  end

  # Notification when password is changed
  def password_changed(user)
    @user = user
    @changed_at = Time.current.strftime('%B %d, %Y at %I:%M %p')

    mail(
      to: @user.email,
      subject: 'Your Password Has Been Changed - Everest Consulting'
    )
  end

  # Notification when email is changed
  def email_changed(old_email, new_email, user_name)
    @old_email = old_email
    @new_email = new_email
    @user_name = user_name
    @changed_at = Time.current.strftime('%B %d, %Y at %I:%M %p')

    # Send to both old and new email addresses
    mail(
      to: [old_email, new_email],
      subject: 'Your Email Address Has Been Changed - Everest Consulting'
    )
  end

  # Notification for suspicious login
  def suspicious_login(user, ip_address, user_agent)
    @user = user
    @ip_address = ip_address
    @user_agent = user_agent
    @login_time = Time.current.strftime('%B %d, %Y at %I:%M %p')

    mail(
      to: @user.email,
      subject: 'New Login to Your Account - Everest Consulting'
    )
  end

  # Welcome email (optional)
  def welcome_email(user)
    @user = user

    mail(
      to: @user.email,
      subject: 'Welcome to Everest Consulting Admin Panel'
    )
  end
end
