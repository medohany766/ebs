class CreateContactRequests < ActiveRecord::Migration[8.0]
  def change
    create_table :contact_requests do |t|
      t.string :name, null: false
      t.string :email, null: false
      t.string :phone
      t.string :subject, null: false
      t.text :message, null: false
      t.string :status, null: false, default: "new"
      t.text :notes
      t.datetime :handled_at

      t.timestamps
      t.index :status
      t.index :email
    end
  end
end
