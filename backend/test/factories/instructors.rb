FactoryBot.define do
  factory :instructor do
    name { Faker::Name.name }
    title { Faker::Job.title }
    bio { Faker::Lorem.paragraph(sentence_count: 3) }
    expertise { Faker::Lorem.sentence }
    email { Faker::Internet.email }
  end
end

