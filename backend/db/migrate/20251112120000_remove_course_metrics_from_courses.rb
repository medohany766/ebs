class RemoveCourseMetricsFromCourses < ActiveRecord::Migration[8.0]
  def change
    remove_column :courses, :rating, :decimal, precision: 3, scale: 2, default: 0.0
    remove_column :courses, :reviews_count, :integer, default: 0
    remove_column :courses, :students_count, :integer, default: 0
  end
end

