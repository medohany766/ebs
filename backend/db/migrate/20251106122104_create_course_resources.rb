class CreateCourseResources < ActiveRecord::Migration[8.0]
  def change
    create_table :course_resources do |t|
      t.references :course, null: false, foreign_key: true
      t.string :resource_type, null: false
      t.string :name, null: false
      t.text :description, null: false

      t.timestamps
    end

    add_index :course_resources, :resource_type
  end
end
