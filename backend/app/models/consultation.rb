class Consultation < ApplicationRecord
  serialize :interested_in, type: Array, coder: JSON

  validates :full_name, presence: true
  validates :work_email, presence: true, format: { with: URI::MailTo::EMAIL_REGEXP }
  validates :status, presence: true

  enum :status, {
    pending: "pending",
    contacted: "contacted",
    completed: "completed",
    cancelled: "cancelled"
  }

  before_validation :set_submitted_at, on: :create

  private

  def set_submitted_at
    self.submitted_at ||= Time.current
  end
end
