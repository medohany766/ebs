class FixAuditLogsForeignKey < ActiveRecord::Migration[8.0]
  def change
    # Remove the existing foreign key constraint
    remove_foreign_key :audit_logs, :users if foreign_key_exists?(:audit_logs, :users)

    # Add a new foreign key with ON DELETE SET NULL
    # This allows users to be deleted while preserving audit logs for compliance
    add_foreign_key :audit_logs, :users, on_delete: :nullify
  end
end
