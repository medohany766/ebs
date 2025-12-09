class PasswordResetToken < ApplicationRecord
  belongs_to :user

  validates :token, presence: true, uniqueness: true
  validates :expires_at, presence: true

  # Generate a secure random token
  before_validation :generate_token, on: :create

  scope :valid_tokens, -> { where(used: false).where('expires_at > ?', Time.current) }
  scope :expired, -> { where('expires_at <= ?', Time.current) }

  def expired?
    expires_at <= Time.current
  end

  def valid_token?
    !used && !expired?
  end

  def mark_as_used!
    update!(used: true)
  end

  private

  def generate_token
    self.token = SecureRandom.urlsafe_base64(32)
    self.expires_at = 1.hour.from_now
  end
end
