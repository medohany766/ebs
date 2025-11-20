class AddPrerequisitesAndLearningOutcomesToCourses < ActiveRecord::Migration[8.0]
  def change
    add_column :courses, :prerequisites, :text
    add_column :courses, :learning_outcomes, :text
  end
end
