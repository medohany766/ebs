class ContactRequest < ApplicationRecord
  STATUS_OPTIONS = %w[new in_progress resolved closed].freeze

  validates :name, :email, :subject, :message, presence: true
  validates :email, format: { with: URI::MailTo::EMAIL_REGEXP }
  validates :status, inclusion: { in: STATUS_OPTIONS }
end
