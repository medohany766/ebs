class BrochureDownload < ApplicationRecord
  belongs_to :course, optional: true

  validates :name, presence: true
  validates :phone, presence: true
  validates :email, presence: true, format: { with: URI::MailTo::EMAIL_REGEXP }
  validates :course_name, presence: true

  before_validation :set_downloaded_at, on: :create

  private

  def set_downloaded_at
    self.downloaded_at ||= Time.current
  end
end
