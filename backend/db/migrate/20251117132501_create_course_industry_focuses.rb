class CreateCourseIndustryFocuses < ActiveRecord::Migration[8.0]
  def change
    create_table :course_industry_focuses do |t|
      t.references :course, null: false, foreign_key: true
      t.references :industry_focus, null: false, foreign_key: { to_table: :industry_focuses }

      t.timestamps
    end

    add_index :course_industry_focuses, [:course_id, :industry_focus_id], unique: true, name: "index_course_industry_focuses_unique"
  end
end

