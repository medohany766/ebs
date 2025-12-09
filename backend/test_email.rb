# Test email delivery script
puts "Testing email delivery..."
puts "=" * 50

user = User.first
puts "User: #{user.email}"

token = user.password_reset_tokens.create!
puts "Token created: #{token.token[0..10]}..."

puts "\nSending email..."
UserMailer.password_reset(user, token.token).deliver_now

puts "\n✓ Email sent successfully!"
puts "Check inbox at: #{user.email}"
puts "=" * 50
