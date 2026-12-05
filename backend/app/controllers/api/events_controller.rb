module Api
  class EventsController < ApplicationController
    def index
      events = Event.order(:start_date)
      events = filter_by_month(events)
      events = filter_by_status(events)
      events = filter_by_category(events)
      render json: events.map { |e| format_event(e) }
    end

    def show
      event = Event.find(params[:id])
      render json: format_event(event)
    rescue ActiveRecord::RecordNotFound
      render json: { error: "Event not found" }, status: :not_found
    end

    def create
      event = Event.new(event_params)
      if event.save
        render json: format_event(event), status: :created
      else
        render json: { errors: event.errors.full_messages }, status: :unprocessable_entity
      end
    end

    def update
      event = Event.find(params[:id])
      if event.update(event_params)
        render json: format_event(event)
      else
        render json: { errors: event.errors.full_messages }, status: :unprocessable_entity
      end
    rescue ActiveRecord::RecordNotFound
      render json: { error: "Event not found" }, status: :not_found
    end

    def destroy
      event = Event.find(params[:id])
      event.destroy
      head :no_content
    rescue ActiveRecord::RecordNotFound
      render json: { error: "Event not found" }, status: :not_found
    end

    private

    def event_params
      params.require(:event).permit(
        :title, :description, :start_date, :end_date,
        :start_time, :end_time, :status, :category
      )
    end

    def filter_by_month(scope)
      return scope unless params[:month].present?

      year, month = params[:month].split("-").map(&:to_i)
      scope.where(start_date: Date.new(year, month, 1)..Date.new(year, month, -1))
    end

    def filter_by_status(scope)
      return scope unless params[:status].present?

      scope.where(status: params[:status])
    end

    def filter_by_category(scope)
      return scope unless params[:category].present?

      scope.where(category: params[:category])
    end

    def format_event(event)
      {
        id: event.id,
        title: event.title,
        description: event.description,
        startDate: event.start_date&.strftime("%Y-%m-%d"),
        endDate: event.end_date&.strftime("%Y-%m-%d"),
        startTime: event.start_time&.strftime("%H:%M:%S"),
        endTime: event.end_time&.strftime("%H:%M:%S"),
        status: event.status,
        category: event.category,
        createdAt: event.created_at&.iso8601,
        updatedAt: event.updated_at&.iso8601
      }
    end
  end
end
