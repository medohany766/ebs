class CourseModule < ApplicationRecord
  belongs_to :course
  has_many :course_topics, dependent: :destroy

  validates :number, presence: true, numericality: { greater_than: 0 }
  validates :title, presence: true
  validates :duration, presence: true
end
