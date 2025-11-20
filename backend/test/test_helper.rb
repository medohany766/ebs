ENV["RAILS_ENV"] ||= "test"
require_relative "../config/environment"
require "rails/test_help"

# Load FactoryBot
require "factory_bot_rails"

# Load factories
FactoryBot.definition_file_paths = [Rails.root.join("test", "factories")]
FactoryBot.find_definitions

# Load support files
Dir[Rails.root.join("test", "support", "**", "*.rb")].each { |f| require f }

class ActiveSupport::TestCase
  # Run tests in parallel with specified workers
  parallelize(workers: :number_of_processors)

  # Setup all fixtures in test/fixtures/*.yml for all tests in alphabetical order.
  fixtures :all

  # Add more helper methods to be used by all tests here...
  include FactoryBot::Syntax::Methods
  include AuthenticationHelpers
end

class ActionDispatch::IntegrationTest
  include FactoryBot::Syntax::Methods
  include AuthenticationHelpers

  def auth_headers(user)
    token = JwtService.encode({ user_id: user.id })
    { "Authorization" => "Bearer #{token}" }
  end
end

