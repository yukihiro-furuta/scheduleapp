class Event < ApplicationRecord
  STATUSES = %w[planned in_progress completed].freeze
  CATEGORIES = %w[work private other].freeze

  before_create :set_uuid

  validates :title, presence: true, length: { maximum: 100 }
  validates :description, length: { maximum: 500 }, allow_nil: true
  validates :start_date, presence: true
  validates :status, inclusion: { in: STATUSES }
  validates :category, inclusion: { in: CATEGORIES }

  private

  def set_uuid
    self.id = SecureRandom.uuid if id.blank?
  end
end
