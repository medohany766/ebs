class CourseIndustryFocus < ApplicationRecord
  self.table_name = "course_industry_focuses"
  
  belongs_to :course
  belongs_to :industry_focus

  validates :course_id, uniqueness: { scope: :industry_focus_id }
end

