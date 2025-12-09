class AuditLog < ApplicationRecord
  belongs_to :user, optional: true

  serialize :details, coder: JSON
end
