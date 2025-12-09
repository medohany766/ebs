# Security headers configuration
Rails.application.config.action_dispatch.default_headers = {
  'X-Frame-Options' => 'SAMEORIGIN',
  'X-Content-Type-Options' => 'nosniff',
  'X-XSS-Protection' => '1; mode=block',
  'Referrer-Policy' => 'strict-origin-when-cross-origin',
  'Permissions-Policy' => 'geolocation=(), microphone=(), camera=()'
}

# Add security headers middleware
Rails.application.config.middleware.use(
  Rack::Protection::StrictTransport,
  max_age: 31_536_000, # 1 year
  include_subdomains: true,
  preload: true
) if Rails.env.production?

# Content Security Policy
Rails.application.config.content_security_policy do |policy|
  policy.default_src :self
  policy.font_src    :self, :data
  policy.img_src     :self, :data, :https
  policy.object_src  :none
  policy.script_src  :self
  policy.style_src   :self
  # Specify URI for violation reports
  # policy.report_uri "/csp-violation-report-endpoint"
end

# Report CSP violations (optional - for production monitoring)
Rails.application.config.content_security_policy_report_only = false if Rails.env.production?
Rails.application.config.content_security_policy_nonce_generator = ->(request) { SecureRandom.base64(16) }
Rails.application.config.content_security_policy_nonce_directives = %w[script-src]
