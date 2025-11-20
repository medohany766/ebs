FactoryBot.define do
  factory :advisory_board_member do
    name { Faker::Name.name }
    title { Faker::Job.title }
    company { Faker::Company.name }
    bio { Faker::Lorem.paragraph(sentence_count: 3) }
    image { nil }
  end
end

