# 🔐 Complete Security Setup Guide

## Overview

Your system already has robust security features implemented. This guide will help you configure them properly.

---

## ✅ What's Already Secured

Your backend includes:

1. **Password Reset System** with secure token generation
2. **Email Verification** - Only database users can reset passwords
3. **Token Expiration** - Tokens expire after 1 hour
4. **Anti-Enumeration** - Prevents email discovery attacks
5. **Audit Logging** - Tracks all security events
6. **One-Time Tokens** - Tokens auto-invalidate after use
7. **Password Change Notifications** - Alerts users of changes
8. **Suspicious Login Detection** - Monitors unusual activity

---

## 📝 Step 1: Change Admin Credentials

### Option A: Using the Update Script

1. Edit `backend/update_admin.rb`
2. Change these values:
   ```ruby
   new_email = "your.real.email@company.com"
   new_name = "Your Real Name"
   new_password = "YourSecurePassword123!"  # Min 12 chars
   ```
3. Uncomment the `admin.update!` block
4. Run: `cd backend && bundle exec rails runner update_admin.rb`

### Option B: Using Rails Console

```bash
cd backend
bundle exec rails console
```

Then run:
```ruby
admin = User.find_by(email: 'admin@everest.edu')
admin.update!(
  email: 'your.real.email@company.com',
  name: 'Your Real Name',
  password: 'YourSecurePassword123!',
  password_confirmation: 'YourSecurePassword123!'
)
```

### Password Requirements

- **Minimum:** 12 characters
- **Recommended:** 16+ characters
- Mix of uppercase, lowercase, numbers, and symbols
- Avoid common words or patterns

---

## 📧 Step 2: Configure Email System

You need to configure Rails to send emails. Here are your options:

### Option 1: Gmail (Easy for Testing)

**File:** `backend/config/environments/development.rb`

Add this configuration (before the final `end`):

```ruby
# Email configuration for Gmail
config.action_mailer.delivery_method = :smtp
config.action_mailer.perform_deliveries = true
config.action_mailer.raise_delivery_errors = true
config.action_mailer.smtp_settings = {
  address: 'smtp.gmail.com',
  port: 587,
  domain: 'yourdomain.com',
  user_name: ENV['GMAIL_USERNAME'],
  password: ENV['GMAIL_APP_PASSWORD'],  # Use App Password, not regular password
  authentication: 'plain',
  enable_starttls_auto: true
}
```

**Setup Gmail App Password:**
1. Go to Google Account Settings
2. Security > 2-Step Verification (enable it)
3. App Passwords > Generate new app password
4. Use that password in your `.env` file

### Option 2: SendGrid (Recommended for Production)

**File:** `backend/config/environments/production.rb`

```ruby
config.action_mailer.delivery_method = :smtp
config.action_mailer.smtp_settings = {
  address: 'smtp.sendgrid.net',
  port: 587,
  domain: 'yourdomain.com',
  user_name: 'apikey',
  password: ENV['SENDGRID_API_KEY'],
  authentication: 'plain',
  enable_starttls_auto: true
}
```

**Get SendGrid API Key:**
1. Sign up at https://sendgrid.com (Free tier: 100 emails/day)
2. Create API Key in Settings > API Keys
3. Add to your `.env` file

### Option 3: AWS SES (Best for Scale)

```ruby
config.action_mailer.delivery_method = :smtp
config.action_mailer.smtp_settings = {
  address: 'email-smtp.us-east-1.amazonaws.com',
  port: 587,
  user_name: ENV['AWS_SES_USERNAME'],
  password: ENV['AWS_SES_PASSWORD'],
  authentication: 'login',
  enable_starttls_auto: true
}
```

### Option 4: Mailgun

```ruby
config.action_mailer.delivery_method = :smtp
config.action_mailer.smtp_settings = {
  address: 'smtp.mailgun.org',
  port: 587,
  domain: ENV['MAILGUN_DOMAIN'],
  user_name: ENV['MAILGUN_USERNAME'],
  password: ENV['MAILGUN_PASSWORD'],
  authentication: 'plain'
}
```

---

## 🔧 Step 3: Update Email Configuration

### 1. Update Application Mailer

**File:** `backend/app/mailers/application_mailer.rb`

Change:
```ruby
default from: "from@example.com"
```

To:
```ruby
default from: "noreply@yourdomain.com"
# Or use your company name:
default from: "Everest Consulting <noreply@yourdomain.com>"
```

### 2. Set Frontend URL

Create or update `backend/.env`:

```bash
# Email Configuration
FRONTEND_URL=http://localhost:3000
GMAIL_USERNAME=your.email@gmail.com
GMAIL_APP_PASSWORD=your_app_password_here

# For Production
# FRONTEND_URL=https://yourdomain.com
# SENDGRID_API_KEY=your_api_key_here
```

**Important:** Add `.env` to `.gitignore` so credentials aren't committed!

### 3. Update Development Settings

**File:** `backend/config/environments/development.rb`

Find line 39 and update:
```ruby
config.action_mailer.default_url_options = {
  host: ENV.fetch('FRONTEND_URL', 'http://localhost:3000')
}
```

---

## 🛡️ Step 4: Additional Security Measures

### 1. Enable Rate Limiting

Your system has Rack::Attack configured but disabled. To enable:

**File:** `backend/Gemfile`

Add:
```ruby
gem "rack-attack"
```

Run:
```bash
cd backend
bundle install
```

Then rename:
```bash
mv config/initializers/rack_attack.rb.disabled config/initializers/rack_attack.rb
```

Fix the configuration:
```ruby
# config/initializers/rack_attack.rb
Rack::Attack.cache.store = ActiveSupport::Cache::MemoryStore.new
```

This protects against:
- Brute force login attempts (max 5 per 15 min per email)
- IP-based login limits (max 10 per 15 min per IP)
- General rate limiting (max 300 requests per 5 min per IP)

### 2. Add Password Strength Validation

**File:** `backend/app/models/user.rb`

Add after `has_secure_password`:
```ruby
validates :password, length: { minimum: 12 }, if: :password_required?
validates :password, format: {
  with: /\A(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&])[A-Za-z\d@$!%*?&]/,
  message: "must include uppercase, lowercase, number, and special character"
}, if: :password_required?

private

def password_required?
  new_record? || password.present?
end
```

### 3. Add Account Lockout

Create a migration:
```bash
cd backend
bundle exec rails generate migration AddLockableToUsers failed_attempts:integer locked_at:datetime unlock_token:string
bundle exec rails db:migrate
```

**File:** `backend/app/models/user.rb`

Add:
```ruby
MAX_LOGIN_ATTEMPTS = 5
LOCKOUT_DURATION = 1.hour

def increment_failed_attempts!
  self.failed_attempts ||= 0
  self.failed_attempts += 1

  if failed_attempts >= MAX_LOGIN_ATTEMPTS
    self.locked_at = Time.current
    save!
  else
    save!
  end
end

def reset_failed_attempts!
  update!(failed_attempts: 0, locked_at: nil)
end

def locked?
  return false if locked_at.nil?
  locked_at > LOCKOUT_DURATION.ago
end
```

### 4. Add Session Timeout

**File:** `backend/app/controllers/application_controller.rb`

Add:
```ruby
before_action :check_session_timeout

private

SESSION_TIMEOUT = 30.minutes

def check_session_timeout
  return unless current_user

  if session[:last_activity_at] &&
     session[:last_activity_at] < SESSION_TIMEOUT.ago.to_i
    reset_session
    render json: { error: 'Session expired' }, status: :unauthorized
  else
    session[:last_activity_at] = Time.current.to_i
  end
end
```

### 5. Add Two-Factor Authentication (Optional)

Install gem:
```bash
# Add to Gemfile
gem 'rotp'
gem 'rqrcode'
```

This requires additional implementation but provides maximum security.

---

## 🧪 Step 5: Testing Email

After configuration, test emails:

```bash
cd backend
bundle exec rails console
```

```ruby
# Test password reset email
user = User.first
token = user.password_reset_tokens.create!
UserMailer.password_reset(user, token.token).deliver_now

# Check if email was sent
puts "Email sent!" if ActionMailer::Base.deliveries.last
```

---

## 🚀 Step 6: Production Deployment

### Environment Variables

Set these on your production server:

```bash
FRONTEND_URL=https://yourdomain.com
SENDGRID_API_KEY=your_production_api_key
JWT_SECRET_KEY=your_very_long_random_secret
DATABASE_URL=postgresql://user:password@host/database
RAILS_ENV=production
RAILS_SERVE_STATIC_FILES=true
RAILS_LOG_TO_STDOUT=true
```

### SSL/HTTPS

Enable force SSL in production:

**File:** `backend/config/environments/production.rb`

```ruby
config.force_ssl = true
```

### Secure Cookies

```ruby
Rails.application.config.session_store :cookie_store,
  key: '_everest_session',
  secure: Rails.env.production?,
  httponly: true,
  same_site: :lax
```

---

## 📊 Step 7: Monitor Security

Check audit logs regularly:

```bash
cd backend
bundle exec rails console
```

```ruby
# Recent password reset attempts
AuditLog.where(action: 'password_reset_requested').last(10)

# Recent password changes
AuditLog.where(action: 'password_reset_completed').last(10)

# Failed login attempts (once implemented)
AuditLog.where(action: 'login_failed').last(10)
```

---

## ✅ Security Checklist

- [ ] Changed admin email to real email
- [ ] Changed admin password to strong password
- [ ] Configured email delivery (Gmail/SendGrid/SES)
- [ ] Updated application mailer "from" address
- [ ] Set FRONTEND_URL environment variable
- [ ] Added `.env` to `.gitignore`
- [ ] Tested password reset email
- [ ] Enabled rate limiting (Rack::Attack)
- [ ] Added password strength requirements
- [ ] Implemented account lockout
- [ ] Added session timeout
- [ ] Configured SSL for production
- [ ] Set up monitoring/logging

---

## 🆘 Troubleshooting

### Emails Not Sending

1. Check SMTP credentials in `.env`
2. Verify email configuration in `development.rb`
3. Check Rails logs: `tail -f backend/log/development.log`
4. Test SMTP connection manually
5. Check spam folder

### Password Reset Not Working

1. Verify FRONTEND_URL is set correctly
2. Check that migrations ran: `bundle exec rails db:migrate:status`
3. Verify routes: `bundle exec rails routes | grep password`
4. Check browser console for frontend errors

### Account Locked Out

Reset lockout manually:
```ruby
user = User.find_by(email: 'user@example.com')
user.update!(failed_attempts: 0, locked_at: nil)
```

---

## 📚 Additional Resources

- [Rails Action Mailer Guide](https://guides.rubyonrails.org/action_mailer_basics.html)
- [OWASP Authentication Cheat Sheet](https://cheatsheetseries.owasp.org/cheatsheets/Authentication_Cheat_Sheet.html)
- [Rack::Attack Documentation](https://github.com/rack/rack-attack)
- [SendGrid Documentation](https://docs.sendgrid.com/)
- [AWS SES Documentation](https://aws.amazon.com/ses/)

---

## Need Help?

If you encounter issues:
1. Check `backend/log/development.log` for errors
2. Verify all environment variables are set
3. Test email configuration separately
4. Review Rails guides for Action Mailer
