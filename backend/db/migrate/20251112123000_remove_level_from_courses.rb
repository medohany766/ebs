class RemoveLevelFromCourses < ActiveRecord::Migration[8.0]
  def change
    remove_column :courses, :level, :string
  end
end

