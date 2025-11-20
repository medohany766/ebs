class Instructor < ApplicationRecord
  has_one_attached :image

  serialize :specializations, type: Array, coder: JSON

  validates :name, presence: true
  validates :title, presence: true
  validates :bio, presence: true
  validates :email, presence: true, uniqueness: true, format: { with: URI::MailTo::EMAIL_REGEXP }
  validates :rating, numericality: { in: 0.0..5.0 }, allow_nil: true
  validates :courses_count, numericality: { greater_than_or_equal_to: 0 }
  validates :students_count, numericality: { greater_than_or_equal_to: 0 }
end
