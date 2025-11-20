FactoryBot.define do
  factory :application do
    association :course
    course_name { course.title }
    first_name { Faker::Name.first_name }
    last_name { Faker::Name.last_name }
    email { Faker::Internet.email }
    phone { Faker::PhoneNumber.phone_number }
    company { Faker::Company.name }
    position { Faker::Job.title }
    message { Faker::Lorem.paragraph }
    status { "pending" }
    submitted_at { Time.current }
  end
end

