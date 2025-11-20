FactoryBot.define do
  factory :blog_post do
    title { Faker::Lorem.sentence(word_count: 5) }
    slug { Faker::Internet.unique.slug }
    excerpt { Faker::Lorem.paragraph(sentence_count: 2) }
    content { Faker::Lorem.paragraph(sentence_count: 10) }
    author { Faker::Name.name }
    author_role { Faker::Job.title }
    category { "Insights" }
    tags { ["business", "leadership"] }
    read_time { 5 }
    featured { false }
    published_at { Time.current }
  end
end

