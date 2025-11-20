class Application < ApplicationRecord
  belongs_to :course, optional: true

  validates :first_name, presence: true
  validates :last_name, presence: true
  validates :email, presence: true, format: { with: URI::MailTo::EMAIL_REGEXP }
  validates :phone, presence: true
  validates :status, presence: true

  enum :status, {
    pending: "pending",
    contacted: "contacted",
    enrolled: "enrolled",
    rejected: "rejected"
  }

  before_validation :set_submitted_at, on: :create

  private

  def set_submitted_at
    self.submitted_at ||= Time.current
  end
end
