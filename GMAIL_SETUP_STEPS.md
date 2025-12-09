# 📧 Gmail Setup - Final Steps

## ✅ What's Already Done

I've configured everything for your Gmail account: **moasalah1@gmail.com**

- ✅ Created `.env` file with your email
- ✅ Configured Gmail SMTP in Rails
- ✅ Updated "from" address in emails
- ✅ Added `.env` to `.gitignore` (protects your password)

---

## 🔐 Step 1: Get Your Gmail App Password

### Important Notes:
- **DO NOT use your regular Gmail password**
- You need a special "App Password" from Google
- This requires 2-Step Verification to be enabled

### Instructions:

1. **Enable 2-Step Verification** (if not already enabled):
   - Go to: https://myaccount.google.com/security
   - Find "2-Step Verification"
   - Click and follow the prompts
   - You'll need your phone to verify

2. **Generate App Password**:
   - After 2-Step is enabled, go to: https://myaccount.google.com/apppasswords
   - Or: Google Account → Security → 2-Step Verification → App passwords (at bottom)
   - You may need to sign in again
   - Under "Select app" → Choose "Mail"
   - Under "Select device" → Choose "Windows Computer"
   - Click "Generate"

3. **Copy the Password**:
   - Google will show a 16-character password
   - Format: `xxxx xxxx xxxx xxxx` (with spaces)
   - **COPY THIS NOW** - you won't see it again!
   - Example: `abcd efgh ijkl mnop`

---

## 📝 Step 2: Add App Password to .env File

1. Open the file: `backend/.env`

2. Find this line:
   ```
   GMAIL_APP_PASSWORD=PASTE_YOUR_APP_PASSWORD_HERE
   ```

3. Replace `PASTE_YOUR_APP_PASSWORD_HERE` with your 16-character app password

4. **Remove all spaces** from the password

   **Before (from Google):**
   ```
   GMAIL_APP_PASSWORD=abcd efgh ijkl mnop
   ```

   **After (what you should save):**
   ```
   GMAIL_APP_PASSWORD=abcdefghijklmnop
   ```

5. Save the file

---

## 🔄 Step 3: Restart Backend Server

The server needs to restart to load the new environment variables.

### Option A: If using Task Manager or CLI
1. Find the Rails server process
2. Kill it
3. Restart: `cd backend && bundle exec rails server`

### Option B: Quick Command
```bash
# Kill any running Rails servers
taskkill //F //IM ruby.exe

# Start fresh
cd backend
bundle exec rails server
```

---

## 🧪 Step 4: Test Email

### Test via Rails Console

1. Open a new terminal
2. Run:
   ```bash
   cd backend
   bundle exec rails console
   ```

3. Test email:
   ```ruby
   # Create a test password reset token
   user = User.first
   token = user.password_reset_tokens.create!

   # Send test email
   UserMailer.password_reset(user, token.token).deliver_now

   # Check if sent
   puts "✓ Email sent!" if ActionMailer::Base.deliveries.last
   ```

4. Check your inbox at: **moasalah1@gmail.com**
   - Look in Inbox and Spam folders
   - Email should arrive within 1-2 minutes

### Test via Frontend

1. Go to: http://localhost:3000/admin/login
2. Click "Forgot Password"
3. Enter: `admin@everest.edu`
4. Click "Send Reset Link"
5. Check your email: **moasalah1@gmail.com**

---

## ⚠️ Troubleshooting

### "Authentication failed" error

**Cause**: Wrong app password or not using app password

**Fix**:
1. Make sure you're using the App Password, not your regular Gmail password
2. Remove ALL spaces from the password in `.env`
3. Restart the Rails server

### "Connection refused" error

**Cause**: Can't connect to Gmail's servers

**Fix**:
1. Check your internet connection
2. Make sure port 587 is not blocked by firewall
3. Try disabling antivirus temporarily

### Email not arriving

**Check**:
1. Spam folder in Gmail
2. Rails logs: `backend/log/development.log`
3. Run console test (Step 4 above)
4. Check Gmail's "Sent" folder

### "Username and Password not accepted"

**Cause**: 2-Step Verification not enabled or wrong credentials

**Fix**:
1. Verify 2-Step Verification is ON
2. Generate a NEW app password
3. Make sure email in `.env` matches: `moasalah1@gmail.com`

---

## 📋 Current Configuration

Your `.env` file should look like this:

```bash
# Environment Variables for Everest Backend
FRONTEND_URL=http://localhost:3000

# Gmail Configuration
GMAIL_USERNAME=moasalah1@gmail.com
GMAIL_APP_PASSWORD=your16charpasswordhere
```

---

## 🎉 Success Checklist

- [ ] 2-Step Verification enabled on Gmail
- [ ] Generated App Password from Google
- [ ] Pasted app password into `backend/.env` (no spaces)
- [ ] Restarted Rails server
- [ ] Tested email (Rails console or frontend)
- [ ] Received email in inbox

---

## 🔒 Security Notes

### Your .env file is protected
- Added to `.gitignore`
- Won't be committed to Git
- Won't be pushed to GitHub

### Never share:
- ❌ Your Gmail password
- ❌ Your App Password
- ❌ Your `.env` file

### Safe to share:
- ✅ Your email address (moasalah1@gmail.com)
- ✅ Configuration files (without passwords)

---

## 📧 What Emails Will Be Sent?

Once configured, these emails will work automatically:

1. **Password Reset Email** - When user clicks "Forgot Password"
2. **Password Changed Notification** - After password is successfully changed
3. **Email Changed Notification** - If admin email is updated
4. **Suspicious Login Alert** - If unusual activity detected (optional)

All emails will be sent from: **Everest Consulting <moasalah1@gmail.com>**

---

## 🚀 Next Steps After Email Works

1. Change admin credentials (see `backend/update_admin.rb`)
2. Test forgot password flow thoroughly
3. Configure production email service (SendGrid recommended)
4. Enable rate limiting
5. Add password strength requirements

---

## Need Help?

If you're stuck:
1. Check `backend/log/development.log` for errors
2. Review `SECURITY_SETUP.md` for detailed info
3. Try generating a new App Password
4. Make sure Rails server restarted after editing `.env`
