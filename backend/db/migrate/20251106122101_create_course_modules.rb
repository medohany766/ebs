class CreateCourseModules < ActiveRecord::Migration[8.0]
  def change
    create_table :course_modules do |t|
      t.references :course, null: false, foreign_key: true
      t.integer :number, null: false
      t.string :title, null: false
      t.string :duration, null: false

      t.timestamps
    end

    add_index :course_modules, [ :course_id, :number ]
  end
end
