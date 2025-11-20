class NewsletterSubscription < ApplicationRecord
  validates :email, presence: true, uniqueness: true, format: { with: URI::MailTo::EMAIL_REGEXP }

  before_validation :set_subscribed_at, on: :create

  scope :active, -> { where(active: true) }
  scope :inactive, -> { where(active: false) }

  def unsubscribe!
    update(active: false, unsubscribed_at: Time.current)
  end

  private

  def set_subscribed_at
    self.subscribed_at ||= Time.current
  end
end

