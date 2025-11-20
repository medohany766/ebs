require "test_helper"

class BlogPostTest < ActiveSupport::TestCase
  test "should be valid with valid attributes" do
    blog_post = build(:blog_post)
    assert blog_post.valid?
  end

  test "should require title" do
    blog_post = build(:blog_post, title: nil)
    assert_not blog_post.valid?
    assert_includes blog_post.errors[:title], "can't be blank"
  end

  test "should require slug" do
    blog_post = build(:blog_post, slug: nil)
    assert_not blog_post.valid?
    assert_includes blog_post.errors[:slug], "can't be blank"
  end

  test "should require unique slug" do
    create(:blog_post, slug: "test-slug")
    blog_post = build(:blog_post, slug: "test-slug")
    assert_not blog_post.valid?
    assert_includes blog_post.errors[:slug], "has already been taken"
  end

  test "should require excerpt" do
    blog_post = build(:blog_post, excerpt: nil)
    assert_not blog_post.valid?
    assert_includes blog_post.errors[:excerpt], "can't be blank"
  end

  test "should require content" do
    blog_post = build(:blog_post, content: nil)
    assert_not blog_post.valid?
    assert_includes blog_post.errors[:content], "can't be blank"
  end

  test "should require author" do
    blog_post = build(:blog_post, author: nil)
    assert_not blog_post.valid?
    assert_includes blog_post.errors[:author], "can't be blank"
  end

  test "should require author_role" do
    blog_post = build(:blog_post, author_role: nil)
    assert_not blog_post.valid?
    assert_includes blog_post.errors[:author_role], "can't be blank"
  end

  test "should require category" do
    blog_post = build(:blog_post, category: nil)
    assert_not blog_post.valid?
    assert_includes blog_post.errors[:category], "can't be blank"
  end

  test "should require read_time" do
    blog_post = build(:blog_post, read_time: nil)
    assert_not blog_post.valid?
    assert_includes blog_post.errors[:read_time], "can't be blank"
  end

  test "should validate read_time is greater than 0" do
    blog_post = build(:blog_post, read_time: 0)
    assert_not blog_post.valid?
    assert_includes blog_post.errors[:read_time], "must be greater than 0"
  end

  test "should set published_at on create" do
    blog_post = create(:blog_post, published_at: nil)
    assert_not_nil blog_post.published_at
    assert blog_post.published_at <= Time.current
  end

  test "should serialize tags as array" do
    blog_post = create(:blog_post, tags: ["tag1", "tag2"])
    assert_equal ["tag1", "tag2"], blog_post.tags
    assert blog_post.tags.is_a?(Array)
  end
end

