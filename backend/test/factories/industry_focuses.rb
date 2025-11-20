FactoryBot.define do
  factory :industry_focus do
    name { Faker::Company.industry }
    key { Faker::Internet.unique.slug }
    description { Faker::Lorem.paragraph }
    icon_name { "healthcare" }
  end
end

