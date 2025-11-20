# Everest 2.0 Backend API

Ruby on Rails API backend for the Everest 2.0 learning platform.

## Setup

1. Install dependencies:
```bash
bundle install
```

2. Set up the database:
```bash
bin/rails db:create
bin/rails db:migrate
bin/rails db:seed
```

3. Start the server:
```bash
bin/rails server
```

The API will be available at `http://localhost:3001`

## Environment Variables

Create a `.env` file or set these environment variables:

- `DATABASE_URL` - PostgreSQL connection string (optional, uses config/database.yml by default)
- `JWT_SECRET_KEY` - Secret key for JWT tokens (uses Rails secret_key_base by default)
- `RAILS_ENV` - Environment (development/production)

## Default Admin Credentials

- Email: `admin@everest.edu`
- Password: `admin123`

## API Endpoints

### Authentication
- `POST /api/auth/login` - Admin login
- `POST /api/auth/logout` - Admin logout
- `GET /api/auth/me` - Get current user

### Public Endpoints
- `GET /api/courses` - List courses (with filters: track, seniority, segment)
- `GET /api/courses/:id` - Get course details
- `GET /api/instructors` - List instructors
- `GET /api/instructors/:id` - Get instructor details
- `GET /api/blog` - List blog posts (with filters: category, featured, search)
- `GET /api/blog/:slug` - Get blog post by slug
- `POST /api/applications` - Submit course application
- `POST /api/consultations` - Submit consultation request

### Admin Endpoints (Require Authentication)
- `GET /api/admin/courses` - List all courses
- `POST /api/admin/courses` - Create course
- `PUT /api/admin/courses/:id` - Update course
- `DELETE /api/admin/courses/:id` - Delete course
- Similar endpoints for instructors, blog posts, applications, consultations
- `GET /api/admin/dashboard` - Get admin dashboard stats

## Authentication

Admin endpoints require a JWT token in the Authorization header:
```
Authorization: Bearer <token>
```

## File Uploads

Active Storage is configured for local file storage. Files are stored in `storage/` directory.

## Database

PostgreSQL is used as the database. Migrations are in `db/migrate/`.

## Models

- User (Admin only for Phase 1)
- Course (with CourseModule, CourseTopic, CourseResource)
- Instructor
- BlogPost
- Application
- Consultation
