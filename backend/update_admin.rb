# Script to update admin email and password
# Usage: rails runner update_admin.rb

puts "Current admin user:"
admin = User.find_by(email: 'admin@everest.edu')

if admin
  puts "Email: #{admin.email}"
  puts "Name: #{admin.name}"
  puts "\n---"

  # TODO: Update these values with your real information
  new_email = "youremail@yourdomain.com"  # CHANGE THIS
  new_name = "Your Real Name"              # CHANGE THIS
  new_password = "YourSecurePassword123!"  # CHANGE THIS (at least 12 characters)

  # Uncomment the lines below after updating the values above
  # admin.update!(
  #   email: new_email,
  #   name: new_name,
  #   password: new_password,
  #   password_confirmation: new_password
  # )
  #
  # puts "\n✓ Admin user updated successfully!"
  # puts "New email: #{admin.email}"
  # puts "New name: #{admin.name}"
  # puts "Password has been changed"
else
  puts "Admin user not found!"
end
