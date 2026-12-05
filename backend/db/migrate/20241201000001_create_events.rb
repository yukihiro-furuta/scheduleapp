class CreateEvents < ActiveRecord::Migration[7.2]
  def change
    create_table :events, id: :string, force: :cascade do |t|
      t.string  :title,       null: false, limit: 100
      t.string  :description, limit: 500
      t.date    :start_date,  null: false
      t.date    :end_date
      t.time    :start_time
      t.time    :end_time
      t.string  :status,      null: false, default: "planned",  limit: 12
      t.string  :category,    null: false, default: "other",    limit: 10

      t.timestamps null: false
    end

    add_index :events, :start_date
    add_index :events, :status
    add_index :events, :category
  end
end
