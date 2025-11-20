class CreateIndustryFocuses < ActiveRecord::Migration[8.0]
  def change
    create_table :industry_focuses do |t|
      t.string :key, null: false
      t.string :name, null: false
      t.text :description
      t.string :icon_name

      t.timestamps
    end

    add_index :industry_focuses, :key, unique: true
  end
end

