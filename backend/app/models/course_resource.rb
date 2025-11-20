class CourseResource < ApplicationRecord
  belongs_to :course
  has_one_attached :file

  validates :resource_type, presence: true
  validates :name, presence: true
  validates :description, presence: true

  enum :resource_type, {
    pdf: "pdf",
    video: "video",
    tool: "tool",
    template: "template"
  }
end
