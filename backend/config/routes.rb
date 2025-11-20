Rails.application.routes.draw do
  # Health check
  get "up" => "rails/health#show", as: :rails_health_check

  # API routes
  namespace :api do
    # Authentication
    post "auth/login", to: "authentication#login"
    post "auth/logout", to: "authentication#logout"
    get "auth/me", to: "authentication#me"

    # Public routes
    resources :courses, only: [ :index, :show ]
    resources :instructors, only: [ :index, :show ]
    resources :advisory_board_members, only: [ :index ]
    get "blog", to: "blog_posts#index"
    get "blog/:slug", to: "blog_posts#show", as: "blog_post"
    resources :applications, only: [ :create ]
    resources :consultations, only: [ :create ]
    resources :contact_requests, only: [ :create ]
    resources :newsletter_subscriptions, only: [ :create ]

    # Admin routes (require authentication)
    namespace :admin do
      resources :courses
      resources :instructors
      resources :advisory_board_members
      resources :industry_focuses, only: [:index, :show, :create, :update, :destroy]
      resources :blog_posts, param: :id
      resources :applications, only: [ :index, :show, :update ] do
        collection do
          get "stats"
        end
      end
      resources :consultations, only: [ :index, :show, :update ]
      resources :contact_requests, only: [ :index, :show, :update ]
      resources :newsletter_subscriptions, only: [ :index ] do
        collection do
          get "export"
        end
      end
      get "dashboard", to: "dashboard#index"
    end
  end
end
