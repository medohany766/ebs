class CreateConsultations < ActiveRecord::Migration[8.0]
  def change
    create_table :consultations do |t|
      t.string :full_name, null: false
      t.string :work_email, null: false
      t.string :company_name
      t.string :industry
      t.string :company_size
      t.text :interested_in
      t.text :additional_comments
      t.string :preferred_time
      t.string :status, default: 'pending'
      t.datetime :submitted_at

      t.timestamps
    end

    add_index :consultations, :status
    add_index :consultations, :work_email
  end
end
