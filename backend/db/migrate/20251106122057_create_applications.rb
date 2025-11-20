class CreateApplications < ActiveRecord::Migration[8.0]
  def change
    create_table :applications do |t|
      t.references :course, null: true, foreign_key: true
      t.string :course_name
      t.string :first_name, null: false
      t.string :last_name, null: false
      t.string :email, null: false
      t.string :phone, null: false
      t.string :company
      t.string :position
      t.text :message
      t.string :status, default: 'pending'
      t.datetime :submitted_at
      t.datetime :contacted_at
      t.text :notes

      t.timestamps
    end

    add_index :applications, :status
    add_index :applications, :email
  end
end
