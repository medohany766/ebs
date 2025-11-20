FactoryBot.define do
  factory :consultation do
    full_name { Faker::Name.name }
    work_email { Faker::Internet.email }
    company_name { Faker::Company.name }
    industry { Faker::Industry.name }
    phone { Faker::PhoneNumber.phone_number }
    message { Faker::Lorem.paragraph }
    status { "pending" }
    submitted_at { Time.current }
  end
end

