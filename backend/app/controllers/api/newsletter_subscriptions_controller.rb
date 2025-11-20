class Api::NewsletterSubscriptionsController < ApplicationController
  def create
    # Check if email already exists
    existing = NewsletterSubscription.find_by(email: params[:email])
    
    if existing
      # If already subscribed and active, return success (don't reveal if email exists)
      if existing.active?
        render json: { message: "Successfully subscribed to newsletter" }, status: :ok
      else
        # Reactivate subscription
        existing.update(active: true, subscribed_at: Time.current, unsubscribed_at: nil)
        render json: { message: "Successfully subscribed to newsletter" }, status: :ok
      end
    else
      subscription = NewsletterSubscription.new(newsletter_subscription_params)
      
      if subscription.save
        render json: { message: "Successfully subscribed to newsletter" }, status: :created
      else
        render json: { errors: subscription.errors.full_messages }, status: :unprocessable_entity
      end
    end
  end

  private

  def newsletter_subscription_params
    params.require(:newsletter_subscription).permit(:email)
  end
end

