Rails.application.routes.draw do
  namespace :api do
    resources :events, only: [:index, :show, :create, :update, :destroy]
  end

  get "/actuator/health", to: proc { [200, { "Content-Type" => "application/json" }, ['{"status":"UP"}']] }
end
