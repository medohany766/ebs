class CreateCourses < ActiveRecord::Migration[8.0]
  def change
    create_table :courses do |t|
      t.string :title, null: false
      t.text :description, null: false
      t.text :full_description
      t.string :instructor_name, null: false
      t.string :track, null: false
      t.string :seniority, null: false
      t.string :segment, null: false
      t.string :duration, null: false
      t.string :level, null: false
      t.decimal :price, precision: 10, scale: 2, null: false
      t.decimal :rating, precision: 3, scale: 2, default: 0.0
      t.integer :reviews_count, default: 0
      t.integer :students_count, default: 0

      t.timestamps
    end

    add_index :courses, :track
    add_index :courses, :seniority
    add_index :courses, :segment
  end
end
