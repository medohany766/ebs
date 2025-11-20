require "test_helper"

class Api::BlogPostsControllerTest < ActionDispatch::IntegrationTest
  test "should get index" do
    post1 = create(:blog_post, published_at: 2.days.ago)
    post2 = create(:blog_post, published_at: 1.day.ago)
    
    get api_blog_path
    
    assert_response :success
    json_response = JSON.parse(response.body)
    assert_equal 2, json_response.length
    # Should be ordered by published_at desc
    assert_equal post2.id, json_response[0]["id"]
  end

  test "should filter blog posts by category" do
    create(:blog_post, category: "Insights")
    create(:blog_post, category: "News")
    
    get api_blog_path, params: { category: "Insights" }
    
    assert_response :success
    json_response = JSON.parse(response.body)
    assert_equal 1, json_response.length
    assert_equal "Insights", json_response[0]["category"]
  end

  test "should filter blog posts by featured" do
    create(:blog_post, featured: true)
    create(:blog_post, featured: false)
    
    get api_blog_path, params: { featured: "true" }
    
    assert_response :success
    json_response = JSON.parse(response.body)
    assert_equal 1, json_response.length
    assert json_response[0]["featured"]
  end

  test "should search blog posts" do
    create(:blog_post, title: "Leadership in Business")
    create(:blog_post, title: "Technology Trends")
    
    get api_blog_path, params: { search: "Leadership" }
    
    assert_response :success
    json_response = JSON.parse(response.body)
    assert_equal 1, json_response.length
    assert_includes json_response[0]["title"], "Leadership"
  end

  test "should show blog post by slug" do
    post = create(:blog_post, slug: "test-post")
    
    get api_blog_post_path("test-post")
    
    assert_response :success
    json_response = JSON.parse(response.body)
    assert_equal post.id, json_response["id"]
    assert_equal "test-post", json_response["slug"]
  end

  test "should return 404 for non-existent blog post" do
    get api_blog_post_path("non-existent-slug")
    
    assert_response :not_found
    json_response = JSON.parse(response.body)
    assert_equal "Not found", json_response["error"]
  end
end

