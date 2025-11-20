class CreateAdvisoryBoardMembers < ActiveRecord::Migration[8.0]
  def change
    create_table :advisory_board_members do |t|
      t.string :name
      t.string :title
      t.string :company
      t.string :image
      t.text :bio

      t.timestamps
    end
  end
end
