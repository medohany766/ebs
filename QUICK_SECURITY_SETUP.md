# 🚀 Quick Security Setup (5 Minutes)

## Immediate Actions Needed

### 1️⃣ Change Admin Credentials (Right Now!)

Edit `backend/update_admin.rb` and change:

```ruby
new_email = "your.real.email@company.com"      # ← YOUR EMAIL
new_name = "Your Real Name"                     # ← YOUR NAME
new_password = "YourSecurePassword123!"         # ← STRONG PASSWORD (12+ chars)
```

Then uncomment the `admin.update!` block and run:
```bash
cd backend
bundle exec rails runner update_admin.rb
```

### 2️⃣ Setup Email (Choose One)

#### Option A: Gmail (Testing Only)

1. Create `.env` file in `backend/` folder:
```bash
FRONTEND_URL=http://localhost:3000
GMAIL_USERNAME=your.email@gmail.com
GMAIL_APP_PASSWORD=get_from_google
```

2. Get Gmail App Password:
   - Google Account → Security → 2-Step Verification → App Passwords
   - Generate password for "Mail" on "Windows Computer"
   - Copy the 16-character password

3. Add to `backend/config/environments/development.rb` (before final `end`):
```ruby
# Add this at the end, before the final 'end'
config.action_mailer.delivery_method = :smtp
config.action_mailer.perform_deliveries = true
config.action_mailer.raise_delivery_errors = true
config.action_mailer.smtp_settings = {
  address: 'smtp.gmail.com',
  port: 587,
  domain: 'gmail.com',
  user_name: ENV['GMAIL_USERNAME'],
  password: ENV['GMAIL_APP_PASSWORD'],
  authentication: 'plain',
  enable_starttls_auto: true
}
```

#### Option B: SendGrid (Production Ready)

1. Sign up at https://sendgrid.com (Free: 100 emails/day)
2. Get API key from Settings → API Keys
3. Create `.env` in `backend/` folder:
```bash
FRONTEND_URL=http://localhost:3000
SENDGRID_API_KEY=your_api_key_here
```

4. Add to `backend/config/environments/development.rb`:
```ruby
config.action_mailer.delivery_method = :smtp
config.action_mailer.perform_deliveries = true
config.action_mailer.raise_delivery_errors = true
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

### 3️⃣ Update "From" Email Address

Edit `backend/app/mailers/application_mailer.rb`:

```ruby
class ApplicationMailer < ActionMailer::Base
  default from: "Everest Consulting <noreply@yourdomain.com>"  # ← CHANGE THIS
  layout "mailer"
end
```

### 4️⃣ Restart Backend Server

Kill the current server and restart:
```bash
# Press Ctrl+C or kill the process
cd backend
bundle exec rails server
```

### 5️⃣ Test It!

Visit http://localhost:3000/admin/login and try "Forgot Password" with your new admin email.

---

## ⚠️ Security Warnings

### Current Vulnerabilities:

1. **Weak Password** - "admin123" is publicly visible
2. **No Rate Limiting** - Attackers can try unlimited passwords
3. **No Account Lockout** - No protection against brute force
4. **Public Email** - admin@everest.edu is in seed file (GitHub)

### Fix Priority:

**🔴 CRITICAL (Do Now):**
- Change admin email
- Change admin password
- Set up email delivery

**🟡 IMPORTANT (Do This Week):**
- Enable rate limiting (Rack::Attack)
- Add password strength requirements
- Implement account lockout

**🟢 RECOMMENDED (Do Before Production):**
- Add 2FA
- Set up monitoring
- Enable SSL/HTTPS

---

## 📝 What You'll Get

After this setup:

✅ Secure admin login with strong credentials
✅ Password reset via email (only for database users)
✅ Password change notifications
✅ Audit logging of all security events
✅ Token expiration (1 hour)
✅ One-time use tokens
✅ Protection against email enumeration

---

## 🆘 Stuck? Common Issues

**"Email not sending"**
- Check `.env` file exists in `backend/` folder
- Verify credentials are correct
- Check spam folder
- Look at `backend/log/development.log`

**"Can't find update_admin.rb"**
- File is in: `backend/update_admin.rb`
- Run from project root: `cd backend && bundle exec rails runner update_admin.rb`

**"Access denied for Gmail"**
- Must use App Password, not regular password
- Need 2-Step Verification enabled
- Get from: https://myaccount.google.com/apppasswords

**"FRONTEND_URL not working"**
- Must be in `backend/.env` file (not root)
- Restart Rails server after creating `.env`
- No quotes needed: `FRONTEND_URL=http://localhost:3000`

---

## Next Steps

After basic setup works:
1. Read full guide: `SECURITY_SETUP.md`
2. Enable rate limiting
3. Add password requirements
4. Implement account lockout
5. Set up monitoring

---

## Questions?

Check the full guide in `SECURITY_SETUP.md` for detailed explanations and advanced features.
