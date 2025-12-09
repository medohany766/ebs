# 👥 Admin User Management Guide

Complete guide for managing admin users in your system.

---

## Current Admin

- **Email:** mostafa.ayman@everestconsulting.uk
- **Password:** admin123 (⚠️ Change this!)
- **Login:** http://localhost:3000/admin/login

---

## 🔄 Change Existing Admin Email

### Method 1: Rails Console (Quick)

```bash
cd backend
bundle exec rails console
```

```ruby
user = User.find_by(email: 'mostafa.ayman@everestconsulting.uk')
user.update!(email: 'new.email@domain.com')
puts "Email changed to: #{user.email}"
exit
```

### Method 2: Using Script

1. Edit `backend/manage_admin.rb`
2. Uncomment the "CHANGE EXISTING ADMIN EMAIL" section
3. Update the email addresses:
   ```ruby
   user = User.find_by(email: 'current@email.com')
   user.update!(email: 'new@email.com')
   ```
4. Run: `cd backend && bundle exec rails runner manage_admin.rb`

---

## ➕ Add Another Admin User

You can have **multiple admin users** with different email addresses.

### Method 1: Rails Console (Quick)

```bash
cd backend
bundle exec rails console
```

```ruby
User.create!(
  email: 'new.admin@domain.com',
  password: 'SecurePassword123!',
  password_confirmation: 'SecurePassword123!',
  name: 'Admin Name',
  role: 'admin'
)
puts "New admin created!"
exit
```

### Method 2: Using Ready Script

1. Edit `backend/add_second_admin.rb`
2. Change these values:
   ```ruby
   NEW_ADMIN_EMAIL = "admin2@everestconsulting.uk"
   NEW_ADMIN_NAME = "Second Admin"
   NEW_ADMIN_PASSWORD = "SecurePassword123!"
   ```
3. Run: `cd backend && bundle exec rails runner add_second_admin.rb`

---

## 🔐 Change Admin Password

### Option 1: Via Forgot Password (Recommended)

1. Go to: http://localhost:3000/admin/forgot-password
2. Enter the admin email
3. Check email and click reset link
4. Set new password

### Option 2: Via Rails Console

```bash
cd backend
bundle exec rails console
```

```ruby
user = User.find_by(email: 'admin@email.com')
user.update!(
  password: 'NewSecurePassword123!',
  password_confirmation: 'NewSecurePassword123!'
)
puts "Password updated!"
exit
```

---

## 🗑️ Delete Admin User

### Via Rails Console:

```bash
cd backend
bundle exec rails console
```

```ruby
user = User.find_by(email: 'email@to-delete.com')
if user
  user.destroy!
  puts "Admin deleted"
else
  puts "User not found"
end
exit
```

**⚠️ Warning:** Make sure you always have at least one admin user!

---

## 📋 List All Admin Users

### Via Rails Console:

```bash
cd backend
bundle exec rails console
```

```ruby
User.where(role: 'admin').each do |user|
  puts "#{user.email} - #{user.name}"
end
exit
```

### Via Script:

```bash
cd backend
bundle exec rails runner manage_admin.rb
```

This will show all current admin users at the top.

---

## 🎯 Common Scenarios

### Scenario 1: Add Team Member as Admin

**Goal:** Give your colleague admin access

**Steps:**
1. Open Rails console: `cd backend && bundle exec rails console`
2. Create their account:
   ```ruby
   User.create!(
     email: 'colleague@company.com',
     password: 'Temporary123!',
     password_confirmation: 'Temporary123!',
     name: 'Colleague Name',
     role: 'admin'
   )
   ```
3. Tell them to:
   - Login at: http://localhost:3000/admin/login
   - Email: colleague@company.com
   - Password: Temporary123!
   - Use "Forgot Password" to set their own password

### Scenario 2: Update Your Own Email

**Goal:** Change your email address

**Steps:**
1. Rails console: `cd backend && bundle exec rails console`
2. Update:
   ```ruby
   user = User.find_by(email: 'old@email.com')
   user.update!(email: 'new@email.com')
   ```
3. Test login with new email

### Scenario 3: Emergency Password Reset

**Goal:** Reset password without email access

**Steps:**
1. Rails console: `cd backend && bundle exec rails console`
2. Reset:
   ```ruby
   user = User.find_by(email: 'admin@email.com')
   user.update!(
     password: 'EmergencyPass123!',
     password_confirmation: 'EmergencyPass123!'
   )
   ```
3. Login with new password
4. Immediately change it via the admin panel

---

## 🔒 Security Best Practices

### Password Requirements:
- **Minimum:** 6 characters (current system)
- **Recommended:** 12+ characters
- Mix of uppercase, lowercase, numbers, symbols
- Don't use common words or patterns

### Email Best Practices:
- Use company/professional email addresses
- Avoid personal emails for admin accounts
- One email per admin user (no sharing)

### Admin Account Security:
- Change default passwords immediately
- Use "Forgot Password" to set secure passwords
- Don't share admin credentials
- Regularly audit admin users
- Remove access for former team members

---

## 📊 Admin User Properties

Each admin user has:

```ruby
{
  email: 'admin@domain.com',      # Unique, used for login
  password_digest: '...',          # Encrypted (bcrypt)
  name: 'Admin Name',              # Display name
  role: 'admin',                   # Must be 'admin'
  created_at: '...',               # Timestamp
  updated_at: '...'                # Timestamp
}
```

---

## 🛠️ Available Scripts

### 1. `manage_admin.rb`
All-in-one admin management script

**Usage:**
```bash
cd backend
bundle exec rails runner manage_admin.rb
```

**Features:**
- List all admins
- Change email
- Create new admin
- Delete admin
- Change password

### 2. `add_second_admin.rb`
Quick script to add another admin

**Usage:**
```bash
# Edit the script first, then:
cd backend
bundle exec rails runner add_second_admin.rb
```

### 3. `change_admin_email.rb`
Script to change admin email

**Usage:**
```bash
# Edit the script first, then:
cd backend
bundle exec rails runner change_admin_email.rb
```

---

## ❓ FAQ

### Q: Can I have multiple admins?
**A:** Yes! You can create as many admin users as needed.

### Q: Will all admins receive password reset emails?
**A:** Each admin can only reset their own password using their email.

### Q: Can I use the same email for multiple admins?
**A:** No, each admin must have a unique email address.

### Q: What happens if I delete all admin users?
**A:** You'll be locked out! Always keep at least one admin. If this happens, you can create a new admin via Rails console.

### Q: Can admins change their own email?
**A:** Not through the UI yet. Use Rails console or contact another admin.

### Q: How do I know if someone is an admin?
**A:** Check their `role` field. It must be `'admin'`.

---

## 🆘 Emergency Access Recovery

If you're completely locked out:

```bash
cd backend
bundle exec rails console
```

```ruby
# Create emergency admin
User.create!(
  email: 'emergency@admin.com',
  password: 'Emergency123!',
  password_confirmation: 'Emergency123!',
  name: 'Emergency Admin',
  role: 'admin'
)
```

Then login and fix the issue!

---

## 📞 Support

If you need help:
1. Check the Rails logs: `backend/log/development.log`
2. Verify user exists: `User.find_by(email: 'email@domain.com')`
3. Check role: `User.find_by(email: 'email@domain.com').role`
4. Ensure password is valid

---

## 📝 Summary

**Change Email:**
- Rails Console: `user.update!(email: 'new@email.com')`
- Script: `manage_admin.rb`

**Add Admin:**
- Rails Console: `User.create!(...)`
- Script: `add_second_admin.rb`

**Change Password:**
- Forgot Password feature (recommended)
- Rails Console: `user.update!(password: '...', password_confirmation: '...')`

**Delete Admin:**
- Rails Console: `user.destroy!`
- Keep at least one admin!

**List Admins:**
- Rails Console: `User.where(role: 'admin')`
- Script: `manage_admin.rb`
