class CreateNewsletterSubscriptions < ActiveRecord::Migration[8.0]
  def change
    create_table :newsletter_subscriptions do |t|
      t.string :email, null: false
      t.datetime :subscribed_at
      t.datetime :unsubscribed_at
      t.boolean :active, default: true, null: false

      t.timestamps
    end

    add_index :newsletter_subscriptions, :email, unique: true
    add_index :newsletter_subscriptions, :active
  end
end

