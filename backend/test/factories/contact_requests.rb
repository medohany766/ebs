FactoryBot.define do
  factory :contact_request do
    name { Faker::Name.name }
    email { Faker::Internet.email }
    phone { Faker::PhoneNumber.phone_number }
    subject { "Programme enquiries" }
    message { Faker::Lorem.paragraph }
    status { "pending" }
    submitted_at { Time.current }
  end
end

