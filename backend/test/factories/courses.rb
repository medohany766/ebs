FactoryBot.define do
  factory :course do
    title { Faker::Educator.course_name }
    description { Faker::Lorem.paragraph(sentence_count: 3) }
    instructor_name { Faker::Name.name }
    track { "executive" }
    seniority { "senior" }
    segment { "transformation-leadership" }
    duration { "5 days" }
    price { 5000.00 }
    prerequisites { Faker::Lorem.paragraph }
    learning_outcomes { Faker::Lorem.paragraph }
  end
end

