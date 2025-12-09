module Auditable
  extend ActiveSupport::Concern

  def log_audit(action:, resource_type: nil, resource_id: nil, details: nil)
    AuditLog.create!(
      user: current_user,
      action: action,
      resource_type: resource_type,
      resource_id: resource_id,
      details: details.is_a?(Hash) ? details.to_json : details,
      ip_address: request.remote_ip,
      user_agent: request.user_agent
    )
  rescue => e
    Rails.logger.error "Failed to create audit log: #{e.message}"
  end

  def audit_action(action_name, resource = nil)
    log_audit(
      action: action_name,
      resource_type: resource&.class&.name,
      resource_id: resource&.id,
      details: {
        params: filtered_params,
        method: request.method,
        path: request.fullpath
      }
    )
  end

  private

  def filtered_params
    # Filter out sensitive parameters
    request.parameters.except('password', 'password_confirmation', 'token')
  end
end
