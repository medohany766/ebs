class CreateCourseTopics < ActiveRecord::Migration[8.0]
  def change
    create_table :course_topics do |t|
      t.references :course_module, null: false, foreign_key: true
      t.string :name, null: false
      t.text :description, null: false

      t.timestamps
    end
  end
end
