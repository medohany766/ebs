class BlogPost < ApplicationRecord
  has_one_attached :image
  has_one_attached :author_image

  serialize :tags, type: Array, coder: JSON

  validates :title, presence: true
  validates :slug, presence: true, uniqueness: true
  validates :excerpt, presence: true
  validates :content, presence: true
  validates :author, presence: true
  validates :author_role, presence: true
  validates :category, presence: true
  validates :read_time, presence: true, numericality: { greater_than: 0 }

  before_validation :set_published_at, on: :create

  private

  def set_published_at
    self.published_at ||= Time.current
  end
end
