class CreateBrochureDownloads < ActiveRecord::Migration[8.0]
  def change
    create_table :brochure_downloads do |t|
      t.string :name, null: false
      t.string :phone, null: false
      t.string :email, null: false
      t.references :course, null: true, foreign_key: true
      t.string :course_name, null: false
      t.datetime :downloaded_at

      t.timestamps
    end

    add_index :brochure_downloads, :email
    add_index :brochure_downloads, :downloaded_at
  end
end
