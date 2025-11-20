require 'csv'

class Api::Admin::NewsletterSubscriptionsController < ApplicationController
  include Authenticable

  def index
    subscriptions = NewsletterSubscription.order(subscribed_at: :desc, created_at: :desc)
    subscriptions = subscriptions.where(active: params[:active] == 'true') if params[:active].present?

    if params[:search].present?
      term = "%#{params[:search]}%"
      subscriptions = subscriptions.where("email ILIKE ?", term)
    end

    render json: subscriptions.map { |sub| subscription_json(sub) }
  end

  def export
    subscriptions = NewsletterSubscription.order(subscribed_at: :desc, created_at: :desc)
    subscriptions = subscriptions.where(active: params[:active] == 'true') if params[:active].present?

    if params[:search].present?
      term = "%#{params[:search]}%"
      subscriptions = subscriptions.where("email ILIKE ?", term)
    end

    csv_data = CSV.generate(headers: true) do |csv|
      csv << ['Email', 'Subscribed At', 'Unsubscribed At', 'Status']
      
      subscriptions.each do |subscription|
        csv << [
          subscription.email,
          subscription.subscribed_at&.strftime('%Y-%m-%d %H:%M:%S'),
          subscription.unsubscribed_at&.strftime('%Y-%m-%d %H:%M:%S') || '',
          subscription.active ? 'Active' : 'Inactive'
        ]
      end
    end

    send_data csv_data, 
      type: 'text/csv; charset=utf-8',
      disposition: "attachment; filename=newsletter_subscriptions_#{Time.current.strftime('%Y%m%d_%H%M%S')}.csv"
  end

  private

  def subscription_json(subscription)
    {
      id: subscription.id,
      email: subscription.email,
      subscribed_at: subscription.subscribed_at,
      unsubscribed_at: subscription.unsubscribed_at,
      active: subscription.active,
      created_at: subscription.created_at,
      updated_at: subscription.updated_at
    }
  end
end

