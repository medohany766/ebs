class CreateInstructors < ActiveRecord::Migration[8.0]
  def change
    create_table :instructors do |t|
      t.string :name, null: false
      t.string :title, null: false
      t.text :bio, null: false
      t.string :email, null: false
      t.text :specializations
      t.integer :courses_count, default: 0
      t.decimal :rating, precision: 3, scale: 2, default: 0.0
      t.integer :students_count, default: 0

      t.timestamps
    end

    add_index :instructors, :email, unique: true
  end
end
