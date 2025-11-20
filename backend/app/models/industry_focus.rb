class IndustryFocus < ApplicationRecord
  self.table_name = "industry_focuses"
  
  has_many :course_industry_focuses, class_name: "CourseIndustryFocus", dependent: :destroy
  has_many :courses, through: :course_industry_focuses, source: :course

  validates :key, presence: true, uniqueness: true
  validates :name, presence: true
end

