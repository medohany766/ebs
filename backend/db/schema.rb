# This file is auto-generated from the current state of the database. Instead
# of editing this file, please use the migrations feature of Active Record to
# incrementally modify your database, and then regenerate this schema definition.
#
# This file is the source Rails uses to define your schema when running `bin/rails
# db:schema:load`. When creating a new database, `bin/rails db:schema:load` tends to
# be faster and is potentially less error prone than running all of your
# migrations from scratch. Old migrations may fail to apply correctly if those
# migrations use external dependencies or application code.
#
# It's strongly recommended that you check this file into your version control system.

ActiveRecord::Schema[8.0].define(version: 2025_11_18_141845) do
  # These are extensions that must be enabled in order to support this database
  enable_extension "pg_catalog.plpgsql"

  create_table "active_storage_attachments", force: :cascade do |t|
    t.string "name", null: false
    t.string "record_type", null: false
    t.bigint "record_id", null: false
    t.bigint "blob_id", null: false
    t.datetime "created_at", null: false
    t.index ["blob_id"], name: "index_active_storage_attachments_on_blob_id"
    t.index ["record_type", "record_id", "name", "blob_id"], name: "index_active_storage_attachments_uniqueness", unique: true
  end

  create_table "active_storage_blobs", force: :cascade do |t|
    t.string "key", null: false
    t.string "filename", null: false
    t.string "content_type"
    t.text "metadata"
    t.string "service_name", null: false
    t.bigint "byte_size", null: false
    t.string "checksum"
    t.datetime "created_at", null: false
    t.index ["key"], name: "index_active_storage_blobs_on_key", unique: true
  end

  create_table "active_storage_variant_records", force: :cascade do |t|
    t.bigint "blob_id", null: false
    t.string "variation_digest", null: false
    t.index ["blob_id", "variation_digest"], name: "index_active_storage_variant_records_uniqueness", unique: true
  end

  create_table "advisory_board_members", force: :cascade do |t|
    t.string "name"
    t.string "title"
    t.string "company"
    t.string "image"
    t.text "bio"
    t.datetime "created_at", null: false
    t.datetime "updated_at", null: false
  end

  create_table "applications", force: :cascade do |t|
    t.bigint "course_id"
    t.string "course_name"
    t.string "first_name", null: false
    t.string "last_name", null: false
    t.string "email", null: false
    t.string "phone", null: false
    t.string "company"
    t.string "position"
    t.text "message"
    t.string "status", default: "pending"
    t.datetime "submitted_at"
    t.datetime "contacted_at"
    t.text "notes"
    t.datetime "created_at", null: false
    t.datetime "updated_at", null: false
    t.index ["course_id"], name: "index_applications_on_course_id"
    t.index ["email"], name: "index_applications_on_email"
    t.index ["status"], name: "index_applications_on_status"
  end

  create_table "blog_posts", force: :cascade do |t|
    t.string "title", null: false
    t.string "slug", null: false
    t.text "excerpt", null: false
    t.text "content", null: false
    t.string "author", null: false
    t.string "author_role", null: false
    t.string "category", null: false
    t.text "tags"
    t.integer "read_time", null: false
    t.boolean "featured", default: false
    t.datetime "published_at"
    t.datetime "created_at", null: false
    t.datetime "updated_at", null: false
    t.index ["category"], name: "index_blog_posts_on_category"
    t.index ["featured"], name: "index_blog_posts_on_featured"
    t.index ["published_at"], name: "index_blog_posts_on_published_at"
    t.index ["slug"], name: "index_blog_posts_on_slug", unique: true
  end

  create_table "consultations", force: :cascade do |t|
    t.string "full_name", null: false
    t.string "work_email", null: false
    t.string "company_name"
    t.string "industry"
    t.string "company_size"
    t.text "interested_in"
    t.text "additional_comments"
    t.string "preferred_time"
    t.string "status", default: "pending"
    t.datetime "submitted_at"
    t.datetime "created_at", null: false
    t.datetime "updated_at", null: false
    t.index ["status"], name: "index_consultations_on_status"
    t.index ["work_email"], name: "index_consultations_on_work_email"
  end

  create_table "contact_requests", force: :cascade do |t|
    t.string "name", null: false
    t.string "email", null: false
    t.string "phone"
    t.string "subject", null: false
    t.text "message", null: false
    t.string "status", default: "new", null: false
    t.text "notes"
    t.datetime "handled_at"
    t.datetime "created_at", null: false
    t.datetime "updated_at", null: false
    t.index ["email"], name: "index_contact_requests_on_email"
    t.index ["status"], name: "index_contact_requests_on_status"
  end

  create_table "course_industry_focuses", force: :cascade do |t|
    t.bigint "course_id", null: false
    t.bigint "industry_focus_id", null: false
    t.datetime "created_at", null: false
    t.datetime "updated_at", null: false
    t.index ["course_id", "industry_focus_id"], name: "index_course_industry_focuses_unique", unique: true
    t.index ["course_id"], name: "index_course_industry_focuses_on_course_id"
    t.index ["industry_focus_id"], name: "index_course_industry_focuses_on_industry_focus_id"
  end

  create_table "course_modules", force: :cascade do |t|
    t.bigint "course_id", null: false
    t.integer "number", null: false
    t.string "title", null: false
    t.string "duration", null: false
    t.datetime "created_at", null: false
    t.datetime "updated_at", null: false
    t.index ["course_id", "number"], name: "index_course_modules_on_course_id_and_number"
    t.index ["course_id"], name: "index_course_modules_on_course_id"
  end

  create_table "course_resources", force: :cascade do |t|
    t.bigint "course_id", null: false
    t.string "resource_type", null: false
    t.string "name", null: false
    t.text "description", null: false
    t.datetime "created_at", null: false
    t.datetime "updated_at", null: false
    t.index ["course_id"], name: "index_course_resources_on_course_id"
    t.index ["resource_type"], name: "index_course_resources_on_resource_type"
  end

  create_table "course_topics", force: :cascade do |t|
    t.bigint "course_module_id", null: false
    t.string "name", null: false
    t.text "description", null: false
    t.datetime "created_at", null: false
    t.datetime "updated_at", null: false
    t.index ["course_module_id"], name: "index_course_topics_on_course_module_id"
  end

  create_table "courses", force: :cascade do |t|
    t.string "title", null: false
    t.text "description", null: false
    t.text "full_description"
    t.string "instructor_name", null: false
    t.string "track", null: false
    t.string "seniority", null: false
    t.string "segment", null: false
    t.string "duration", null: false
    t.decimal "price", precision: 10, scale: 2, null: false
    t.datetime "created_at", null: false
    t.datetime "updated_at", null: false
    t.text "prerequisites"
    t.text "learning_outcomes"
    t.index ["segment"], name: "index_courses_on_segment"
    t.index ["seniority"], name: "index_courses_on_seniority"
    t.index ["track"], name: "index_courses_on_track"
  end

  create_table "industry_focuses", force: :cascade do |t|
    t.string "key", null: false
    t.string "name", null: false
    t.text "description"
    t.string "icon_name"
    t.datetime "created_at", null: false
    t.datetime "updated_at", null: false
    t.index ["key"], name: "index_industry_focuses_on_key", unique: true
  end

  create_table "instructors", force: :cascade do |t|
    t.string "name", null: false
    t.string "title", null: false
    t.text "bio", null: false
    t.string "email", null: false
    t.text "specializations"
    t.integer "courses_count", default: 0
    t.decimal "rating", precision: 3, scale: 2, default: "0.0"
    t.integer "students_count", default: 0
    t.datetime "created_at", null: false
    t.datetime "updated_at", null: false
    t.index ["email"], name: "index_instructors_on_email", unique: true
  end

  create_table "newsletter_subscriptions", force: :cascade do |t|
    t.string "email", null: false
    t.datetime "subscribed_at"
    t.datetime "unsubscribed_at"
    t.boolean "active", default: true, null: false
    t.datetime "created_at", null: false
    t.datetime "updated_at", null: false
    t.index ["active"], name: "index_newsletter_subscriptions_on_active"
    t.index ["email"], name: "index_newsletter_subscriptions_on_email", unique: true
  end

  create_table "users", force: :cascade do |t|
    t.string "email", null: false
    t.string "password_digest", null: false
    t.string "name", null: false
    t.string "role", default: "admin"
    t.datetime "created_at", null: false
    t.datetime "updated_at", null: false
    t.index ["email"], name: "index_users_on_email", unique: true
  end

  add_foreign_key "active_storage_attachments", "active_storage_blobs", column: "blob_id"
  add_foreign_key "active_storage_variant_records", "active_storage_blobs", column: "blob_id"
  add_foreign_key "applications", "courses"
  add_foreign_key "course_industry_focuses", "courses"
  add_foreign_key "course_industry_focuses", "industry_focuses", column: "industry_focus_id"
  add_foreign_key "course_modules", "courses"
  add_foreign_key "course_resources", "courses"
  add_foreign_key "course_topics", "course_modules"
end
