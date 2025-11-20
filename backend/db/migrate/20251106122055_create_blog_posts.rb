class CreateBlogPosts < ActiveRecord::Migration[8.0]
  def change
    create_table :blog_posts do |t|
      t.string :title, null: false
      t.string :slug, null: false
      t.text :excerpt, null: false
      t.text :content, null: false
      t.string :author, null: false
      t.string :author_role, null: false
      t.string :category, null: false
      t.text :tags
      t.integer :read_time, null: false
      t.boolean :featured, default: false
      t.datetime :published_at

      t.timestamps
    end

    add_index :blog_posts, :slug, unique: true
    add_index :blog_posts, :category
    add_index :blog_posts, :featured
    add_index :blog_posts, :published_at
  end
end
