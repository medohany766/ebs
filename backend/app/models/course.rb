class Course < ApplicationRecord
  has_one_attached :image
  has_one_attached :brochure
  has_many :course_modules, dependent: :destroy
  has_many :course_resources, dependent: :destroy
  has_many :applications, dependent: :destroy
  has_many :course_topics, through: :course_modules
  has_many :course_industry_focuses, class_name: "CourseIndustryFocus", dependent: :destroy
  has_many :industry_focuses, through: :course_industry_focuses, source: :industry_focus

  validates :title, presence: true
  validates :description, presence: true
  validates :instructor_name, presence: true
  validates :track, presence: true
  validates :seniority, presence: true
  validates :segment, presence: true
  validates :duration, presence: true
  validates :price, presence: true, numericality: { greater_than_or_equal_to: 0 }

  enum :track, {
    executive: "executive",
    credentials: "credentials",
    corporate: "corporate"
  }, prefix: :track

  enum :seniority, {
    entry: "entry",
    intermediate: "intermediate",
    senior: "senior",
    executive: "executive"
  }, prefix: :seniority

  enum :segment, {
    'transformation-leadership': "transformation-leadership",
    'healthcare-excellence': "healthcare-excellence",
    'sustainability-transition': "sustainability-transition",
    'financial-risk': "financial-risk"
  }, prefix: :segment
end
