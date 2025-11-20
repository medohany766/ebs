class CourseTopic < ApplicationRecord
  belongs_to :course_module

  validates :name, presence: true
  validates :description, presence: true
end
