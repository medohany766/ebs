# Add a second admin user
# Edit the values below, then run: rails runner add_second_admin.rb

NEW_ADMIN_EMAIL = "second.admin@everestconsulting.uk"  # CHANGE THIS
NEW_ADMIN_NAME = "Second Admin"                         # CHANGE THIS
NEW_ADMIN_PASSWORD = "TempPassword123!"                 # CHANGE THIS

puts "Creating new admin user..."
puts "=" * 50

begin
  new_admin = User.create!(
    email: NEW_ADMIN_EMAIL,
    password: NEW_ADMIN_PASSWORD,
    password_confirmation: NEW_ADMIN_PASSWORD,
    name: NEW_ADMIN_NAME,
    role: 'admin'
  )

  puts "\n✓ SUCCESS! New admin created:"
  puts "  Email: #{new_admin.email}"
  puts "  Name: #{new_admin.name}"
  puts "  Password: #{NEW_ADMIN_PASSWORD}"
  puts "\n⚠️  IMPORTANT: Tell them to change password immediately!"
  puts "=" * 50

rescue ActiveRecord::RecordInvalid => e
  puts "\n❌ ERROR: #{e.message}"
  puts "=" * 50
end
