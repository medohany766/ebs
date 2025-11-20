class AdvisoryBoardMember < ApplicationRecord
  validates :name, presence: true
  validates :title, presence: true
  validates :company, presence: true
end

