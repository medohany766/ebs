# Change admin email to professional address
puts "Changing admin email..."
puts "=" * 50

# Find current admin user
user = User.find_by(email: 'moasalah1@gmail.com')

if user.nil?
  # Try the old email if it wasn't changed yet
  user = User.find_by(email: 'admin@everest.edu')
end

if user
  puts "Current email: #{user.email}"

  # Update to new professional email
  user.update!(email: 'mostafa.ayman@everestconsulting.uk')

  puts "\n✓ Admin email updated successfully!"
  puts "New email: #{user.email}"
  puts "Password: admin123 (unchanged - please change this!)"
  puts "=" * 50
else
  puts "❌ Admin user not found!"
  puts "=" * 50
end
