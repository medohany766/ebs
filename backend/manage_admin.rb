# Admin Management Script
# Usage: rails runner manage_admin.rb

puts "=" * 60
puts "ADMIN USER MANAGEMENT"
puts "=" * 60

# Show all current admin users
puts "\nCurrent Admin Users:"
User.where(role: 'admin').each do |user|
  puts "  - #{user.email} (ID: #{user.id})"
end

puts "\n" + "=" * 60
puts "OPTIONS:"
puts "=" * 60
puts "1. Change existing admin email"
puts "2. Create new admin user"
puts "3. Delete admin user"
puts "4. Change admin password"
puts "=" * 60

# UNCOMMENT THE SECTION YOU WANT TO USE:

# ============================================
# 1. CHANGE EXISTING ADMIN EMAIL
# ============================================
# user = User.find_by(email: 'current@email.com')
# if user
#   user.update!(email: 'new@email.com')
#   puts "\n✓ Email updated from #{user.email_was} to #{user.email}"
# else
#   puts "\n❌ User not found"
# end

# ============================================
# 2. CREATE NEW ADMIN USER
# ============================================
# new_admin = User.create!(
#   email: 'newemail@domain.com',
#   password: 'TemporaryPassword123!',
#   password_confirmation: 'TemporaryPassword123!',
#   name: 'New Admin Name',
#   role: 'admin'
# )
# puts "\n✓ New admin created!"
# puts "  Email: #{new_admin.email}"
# puts "  Password: TemporaryPassword123! (CHANGE THIS!)"

# ============================================
# 3. DELETE ADMIN USER
# ============================================
# user = User.find_by(email: 'email@to-delete.com')
# if user
#   email = user.email
#   user.destroy!
#   puts "\n✓ Deleted admin: #{email}"
# else
#   puts "\n❌ User not found"
# end

# ============================================
# 4. CHANGE ADMIN PASSWORD
# ============================================
# user = User.find_by(email: 'admin@email.com')
# if user
#   user.update!(
#     password: 'NewStrongPassword123!',
#     password_confirmation: 'NewStrongPassword123!'
#   )
#   puts "\n✓ Password updated for #{user.email}"
# else
#   puts "\n❌ User not found"
# end

puts "\n" + "=" * 60
puts "To use this script:"
puts "1. Edit this file and uncomment the section you need"
puts "2. Update the values (email, password, name)"
puts "3. Run: cd backend && bundle exec rails runner manage_admin.rb"
puts "=" * 60
