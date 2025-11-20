# Everest School of Business & Economics

A comprehensive learning management platform for executive education, built with Next.js frontend and Ruby on Rails API backend.

[![Next.js](https://img.shields.io/badge/Next.js-16-black)](https://nextjs.org/)
[![React](https://img.shields.io/badge/React-19-blue)](https://react.dev/)
[![Rails](https://img.shields.io/badge/Rails-8.0-red)](https://rubyonrails.org/)
[![PostgreSQL](https://img.shields.io/badge/PostgreSQL-14+-blue)](https://www.postgresql.org/)

## Table of Contents

- [Tech Stack](#-tech-stack)
- [Features](#-features)
- [Project Structure](#-project-structure)
- [Prerequisites](#-prerequisites)
- [Installation](#-installation)
- [Running the Application](#-running-the-application)
- [Access the Application](#-access-the-application)
- [Database Configuration](#-database-configuration)
- [Authentication](#-authentication)
- [API Documentation](#-api-documentation)
- [Design System](#-design-system)
- [Testing](#-testing)
- [Troubleshooting](#-troubleshooting)
- [Additional Documentation](#-additional-documentation)

## 🚀 Tech Stack

### Frontend
- **Framework**: Next.js 16 (App Router) with React 19
- **Language**: TypeScript
- **Styling**: Tailwind CSS
- **UI Components**: Shadcn UI component library
- **State Management**: React Hooks
- **API Client**: Axios-based API client with TypeScript support
- **Icons**: Lucide React
- **Notifications**: Sonner (Toast notifications)
- **Internationalization**: i18n support for English and Arabic

### Backend
- **Framework**: Ruby on Rails 8 (API mode)
- **Database**: PostgreSQL 14+
- **Authentication**: JWT (JSON Web Tokens)
- **File Storage**: Active Storage (Local file system)
- **Password Hashing**: BCrypt
- **Background Jobs**: Solid Queue
- **Caching**: Solid Cache
- **API Format**: JSON REST API

## 📚 Features

### Public Features

#### Course Management
- **Track-based Navigation**: Browse courses by track (Executive, Credentials, Corporate)
- **Advanced Filtering**: Filter courses by segment, seniority level, and industry focus
- **Course Details**: Comprehensive course pages including:
  - Prerequisites and learning outcomes
  - Course modules and topics
  - Downloadable course brochures (PDF/image)
  - Instructor information and profiles
  - Curriculum and resources
- **Industry Focus**: Browse courses by industry (Healthcare, Financial Services, Energy & Mining, SMEs & Startups)
- **Segment Pages**: View courses grouped by segment (Transformation Leadership, Healthcare Excellence, etc.)

#### Blog & Content
- **Blog Listing**: Browse blog posts with category and search filtering
- **Blog Details**: Individual blog post pages with:
  - Rich-text content with sanitized HTML rendering
  - Related posts suggestions
  - Social media sharing (LinkedIn, X/Twitter, Facebook, Email)
  - Copy link functionality
  - Native Web Share API support
- **Blog Categories**: Filter by categories (Insights, News, Events, etc.)

#### Applications & Forms
- **Course Applications**: Submit applications for courses with status tracking
- **Consultation Requests**: Request consultations with detailed information
- **Contact Form**: Contact form with categorized inquiries:
  - Programme enquiries
  - Partnerships
  - Media
  - Careers
  - Technical support
  - Data protection
- **Newsletter Subscription**: Subscribe to newsletter updates

#### Leadership & About
- **About Page**: Institution information, mission, vision, core values, and story
- **Leadership Page**: 
  - Founders information
  - Advisory Board (dynamically managed via admin)
  - Faculty profiles
- **Corporate Social Responsibility**: CSR initiatives displayed in card format

#### Additional Features
- **Responsive Design**: Fully responsive UI across all devices
- **Consistent Navigation**: Unified navbar across all pages
- **Internationalization**: Multi-language support (English/Arabic)
- **SEO Optimized**: Server-side rendering with Next.js

### Admin Features

#### Dashboard
- **Overview Statistics**: Real-time statistics for all key metrics
- **Quick Actions**: Direct links to common management tasks
- **Clickable Widgets**: Navigate directly to management pages from statistics
- **Key Metrics**:
  - Total Courses
  - Total Instructors
  - Advisory Board Members
  - Applications (pending and total)
  - Blog Posts
  - Consultations
  - Contact Requests
  - Newsletter Subscriptions
  - Industry Focuses

#### Course Management
- **Full CRUD Operations**: Create, read, update, and delete courses
- **File Uploads**: Upload course images and brochures (PDF/image) via Active Storage
- **Rich Content Management**:
  - Prerequisites and learning outcomes
  - Associate multiple industry focuses
  - Nested module/topic management
  - Course resources management
- **Track Assignment**: Assign courses to Executive, Credentials, or Corporate tracks
- **Search & Filter**: Search courses and filter by track, segment, or status

#### Advisory Board Management
- **Member Management**: Create, edit, and delete advisory board members
- **Profile Information**: Manage name, title, company, image, and bio
- **Dynamic Display**: Changes reflect immediately on the public Leadership page
- **Image Upload**: Upload member profile images

#### Instructor Management
- **Profile Management**: Create and edit instructor profiles
- **Image Uploads**: Upload instructor profile images
- **Rich Information**: Manage comprehensive instructor details

#### Blog Management
- **Full CRUD Operations**: Create, edit, and delete blog posts
- **Rich Text Editor**: WYSIWYG editor for content creation
- **Image Uploads**: Upload featured images and author images
- **Metadata Management**: Set title, excerpt, category, tags, and featured status
- **Publishing**: Control publication dates and featured status

#### Application Management
- **Status Tracking**: Review and update application statuses
- **Detailed Views**: View comprehensive application information
- **Filter & Search**: Filter by status and search applications

#### Consultation Management
- **Request Tracking**: Manage consultation requests with status updates
- **Notes**: Add notes to consultation requests
- **Status Management**: Update consultation status

#### Contact Request Management
- **Inquiry Management**: Review contact form submissions
- **Categorized Requests**: View requests by category (Programme, Partnerships, Media, etc.)
- **Status Tracking**: Update request status

#### Industry Focus Management
- **Category Management**: Create, edit, and delete industry focus categories
- **Key-based System**: Unique keys for URL routing (healthcare, financial, energy, smes)
- **Full CRUD**: Complete management of industry focus data

#### Newsletter Management
- **Subscription List**: View all newsletter subscribers
- **Export Functionality**: Export subscriber list to CSV
- **Subscription Tracking**: Monitor subscription metrics

## 📁 Project Structure

```
Everest 2.0/
├── app/                          # Next.js app directory (App Router)
│   ├── admin/                    # Admin dashboard pages
│   │   ├── page.tsx             # Admin dashboard
│   │   ├── login/               # Admin login
│   │   ├── courses/             # Course management
│   │   ├── instructors/         # Instructor management
│   │   ├── blog/                # Blog management
│   │   ├── applications/        # Application management
│   │   ├── consultations/       # Consultation management
│   │   ├── contact-requests/    # Contact request management
│   │   ├── newsletter-subscriptions/ # Newsletter management
│   │   ├── industry-focuses/    # Industry focus management
│   │   └── advisory-board/      # Advisory board management
│   ├── about/                   # About page
│   ├── blog/                    # Blog pages
│   ├── contact/                 # Contact page
│   ├── course/                  # Course detail pages
│   ├── courses/                 # Courses listing
│   ├── leadership/              # Leadership page
│   ├── tracks/                  # Track pages (executive, credentials, corporate)
│   ├── industry-focus/          # Industry focus pages
│   ├── segments/                # Segment pages
│   └── ...                      # Other public pages
├── backend/                      # Rails API application
│   ├── app/
│   │   ├── controllers/         # API controllers
│   │   │   ├── api/            # Public API controllers
│   │   │   └── api/admin/      # Admin API controllers
│   │   ├── models/              # ActiveRecord models
│   │   └── services/            # Business logic services
│   ├── db/
│   │   ├── migrate/             # Database migrations
│   │   ├── schema.rb            # Database schema
│   │   └── seeds.rb             # Seed data
│   └── config/                   # Rails configuration
│       ├── database.yml          # Database configuration (everest_* naming)
│       ├── routes.rb             # API routes
│       └── ...
├── components/                   # React components
│   ├── ui/                      # Shadcn UI components
│   ├── blog-carousel.tsx        # Blog carousel component
│   ├── share-button.tsx         # Social sharing component
│   └── ...                      # Other components
├── lib/                          # Utilities and shared code
│   ├── api.ts                   # Axios API client
│   ├── colors.ts                # Color constants
│   ├── i18n/                    # Internationalization
│   └── ...                      # Other utilities
└── public/                       # Static assets
```

## 🛠️ Prerequisites

Before you begin, ensure you have the following installed:

- **Node.js** 18+ and npm/pnpm
- **Ruby** 3.2+ (recommended: use rbenv or rvm)
- **Rails** 8.0+
- **PostgreSQL** 14+
- **Git**
- **Bundler** (for Ruby gem management)

### Recommended Tools
- **rbenv** or **rvm** (Ruby version management)
- **nvm** (Node version management)
- **PostgreSQL** running locally or via Docker

## 📦 Installation

### 1. Clone the Repository

```bash
git clone <repository-url>
cd "Everest 2.0"
```

### 2. Frontend Setup

```bash
# Install dependencies
npm install --legacy-peer-deps

# Or if using pnpm
pnpm install

# Verify installation
npm run build  # Optional: test build
```

### 3. Backend Setup

```bash
cd backend

# Install Ruby gems
bundle install

# Verify PostgreSQL is running
pg_isready

# Setup database
rails db:create        # Creates everest_development and everest_test databases
rails db:migrate       # Run migrations
rails db:seed          # Seed initial data (admin user, sample courses, etc.)
```

**Note**: The database uses Everest-specific naming:
- Development: `everest_development`
- Test: `everest_test`
- Production: `everest_production*` (with related databases for cache, queue, cable)

### 4. Environment Variables

Create a `.env.local` file in the root directory:

```env
# Frontend
NEXT_PUBLIC_API_URL=http://localhost:3001/api
NEXT_PUBLIC_SITE_URL=http://localhost:3000

# Backend (optional - can also use backend/.env)
# DATABASE_URL=postgresql://localhost/everest_development
# SECRET_KEY_BASE=your_secret_key_here
# JWT_SECRET=your_jwt_secret_here
```

**Backend Environment Variables** (in `backend/.env` or set directly):
- `DATABASE_URL` - PostgreSQL connection string (optional, uses `config/database.yml` by default)
- `SECRET_KEY_BASE` - Rails secret key (generate with `rails secret`)
- `JWT_SECRET` - JWT token secret (generate with `openssl rand -hex 32`)

### 5. Verify Installation

```bash
# Frontend
npm run dev  # Should start on http://localhost:3000

# Backend (in separate terminal)
cd backend
rails server  # Should start on http://localhost:3001
```

Visit http://localhost:3000 to see the application.

## 🚀 Running the Application

### Development Mode

**Terminal 1 - Backend (Rails API):**
```bash
cd backend
rails server
# Server runs on http://localhost:3001
```

**Terminal 2 - Frontend (Next.js):**
```bash
npm run dev
# Or: pnpm dev
# Server runs on http://localhost:3000
```

### Production Build

```bash
# Frontend
npm run build
npm start

# Backend
cd backend
RAILS_ENV=production rails server
```

## 🌐 Access the Application

### Public Pages

| Page | URL | Description |
| --- | --- | --- |
| Home | http://localhost:3000 | Main landing page with hero, tracks grid, industry focuses, and blog carousel |
| About | http://localhost:3000/about | Institution information, mission, vision, core values, story, and leadership |
| Leadership | http://localhost:3000/leadership | Detailed leadership information (Founders, Advisory Board, Faculty) |
| Executive Track | http://localhost:3000/tracks/executive | Senior Executive Education programmes |
| Credentials Track | http://localhost:3000/tracks/credentials | Micro Credentials programmes |
| Corporate Track | http://localhost:3000/tracks/corporate | Corporate & Enterprise Development programmes |
| Courses | http://localhost:3000/courses | Browse all courses with filters |
| Course Details | http://localhost:3000/course/:id | Individual course page with details, curriculum, and brochure download |
| Segment | http://localhost:3000/segments/:id | Courses grouped by segment (Transformation Leadership, Healthcare Excellence, etc.) |
| Industry Focus | http://localhost:3000/industry-focus/:key | Courses filtered by industry focus (healthcare, financial, energy, smes) |
| Blog | http://localhost:3000/blog | Blog posts listing with categories and search |
| Blog Post | http://localhost:3000/blog/:slug | Individual blog post with related posts and sharing |
| Contact | http://localhost:3000/contact | Contact form with categories, contact information, and response times |
| Privacy | http://localhost:3000/privacy | Privacy policy |
| Terms | http://localhost:3000/terms | Terms and conditions |
| Cookies | http://localhost:3000/cookies | Cookie policy |

### Admin Pages

| Page | URL | Description |
| --- | --- | --- |
| Admin Login | http://localhost:3000/admin/login | Login page (Default: `admin@everest.edu` / `admin123`) |
| Admin Dashboard | http://localhost:3000/admin | Overview statistics and quick actions |
| Admin Courses | http://localhost:3000/admin/courses | Manage courses (create, edit, delete) |
| Admin Instructors | http://localhost:3000/admin/instructors | Manage instructor profiles |
| Admin Blog | http://localhost:3000/admin/blog | Manage blog posts |
| Admin Advisory Board | http://localhost:3000/admin/advisory-board | Manage advisory board members |
| Admin Applications | http://localhost:3000/admin/applications | Review and manage course applications |
| Admin Consultations | http://localhost:3000/admin/consultations | Manage consultation requests |
| Admin Contact Requests | http://localhost:3000/admin/contact-requests | Review contact form submissions |
| Admin Newsletter | http://localhost:3000/admin/newsletter-subscriptions | View and export newsletter subscribers |
| Admin Industry Focuses | http://localhost:3000/admin/industry-focuses | Manage industry focus categories |

### API Endpoints

| Endpoint | URL | Description |
| --- | --- | --- |
| Backend API | http://localhost:3001/api | JSON API consumed by the frontend |
| Health Check | http://localhost:3001/up | Rails status endpoint |

> **Note**: Update the hosts above if you are running the stack behind a tunnel, staging domain, or production environment.

## 🗄️ Database Configuration

The application uses PostgreSQL with Everest-specific database naming:

### Development
- **Database**: `everest_development`
- **Configuration**: `backend/config/database.yml`
- **Connection**: Uses default PostgreSQL user or specified in config

### Test
- **Database**: `everest_test`
- **Used for**: Running test suite

### Production
- **Primary Database**: `everest_production`
- **Cache Database**: `everest_production_cache`
- **Queue Database**: `everest_production_queue`
- **Cable Database**: `everest_production_cable`

### Database Management

```bash
cd backend

# Create databases
rails db:create

# Run migrations
rails db:migrate

# Reset database (WARNING: deletes all data)
rails db:reset

# View migration status
rails db:migrate:status

# Rollback last migration
rails db:rollback
```

## 🔐 Authentication

The application uses JWT (JSON Web Tokens) for admin authentication:

### How It Works

1. **Login**: Admin logs in at `/admin/login` with email and password
2. **Token Generation**: Backend generates JWT token upon successful authentication
3. **Storage**: Token is stored in browser's `localStorage`
4. **Authorization**: Token is sent with each API request in the `Authorization` header: `Bearer <token>`
5. **Protection**: Admin endpoints require valid authentication token

### Default Admin Credentials

- **Email**: `admin@everest.edu`
- **Password**: `admin123`

**⚠️ Important**: Change the default password in production!

### Creating New Admin Users

```bash
cd backend
rails console

# Create new admin user
User.create!(
  email: 'newadmin@everest.edu',
  password: 'secure_password',
  password_confirmation: 'secure_password'
)
```

## 📝 API Documentation

### Public Endpoints

#### Courses
- `GET /api/courses` - List all courses
  - Query params: `track`, `seniority`, `segment`, `industry_focus_key`
- `GET /api/courses/:id` - Get course details with modules, topics, resources, prerequisites, learning outcomes, and brochure URL

#### Instructors
- `GET /api/instructors` - List all instructors
- `GET /api/instructors/:id` - Get instructor details

#### Blog
- `GET /api/blog` - List blog posts
  - Query params: `category`, `featured`, `search`, `limit`
- `GET /api/blog/:slug` - Get blog post by slug

#### Applications & Forms
- `POST /api/applications` - Submit course application
- `POST /api/consultations` - Submit consultation request
- `POST /api/contact_requests` - Submit contact request
- `POST /api/newsletter_subscriptions` - Subscribe to newsletter

#### Advisory Board
- `GET /api/advisory_board_members` - List all advisory board members

### Admin Endpoints (Require Authentication)

#### Dashboard
- `GET /api/admin/dashboard` - Get dashboard statistics

#### Courses
- `GET /api/admin/courses` - List all courses
- `POST /api/admin/courses` - Create course (multipart FormData)
- `GET /api/admin/courses/:id` - Get course details
- `PUT /api/admin/courses/:id` - Update course (multipart FormData)
- `DELETE /api/admin/courses/:id` - Delete course

#### Instructors
- `GET /api/admin/instructors` - List all instructors
- `POST /api/admin/instructors` - Create instructor
- `GET /api/admin/instructors/:id` - Get instructor details
- `PUT /api/admin/instructors/:id` - Update instructor
- `DELETE /api/admin/instructors/:id` - Delete instructor

#### Blog
- `GET /api/admin/blog_posts` - List all blog posts
- `POST /api/admin/blog_posts` - Create blog post
- `GET /api/admin/blog_posts/:id` - Get blog post details
- `PUT /api/admin/blog_posts/:id` - Update blog post
- `DELETE /api/admin/blog_posts/:id` - Delete blog post

#### Advisory Board
- `GET /api/admin/advisory_board_members` - List all members
- `POST /api/admin/advisory_board_members` - Create member
- `GET /api/admin/advisory_board_members/:id` - Get member details
- `PUT /api/admin/advisory_board_members/:id` - Update member
- `DELETE /api/admin/advisory_board_members/:id` - Delete member

#### Applications
- `GET /api/admin/applications` - List all applications
- `GET /api/admin/applications/:id` - Get application details
- `PUT /api/admin/applications/:id` - Update application status

#### Consultations
- `GET /api/admin/consultations` - List all consultations
- `PUT /api/admin/consultations/:id` - Update consultation

#### Contact Requests
- `GET /api/admin/contact_requests` - List all contact requests
- `PUT /api/admin/contact_requests/:id` - Update contact request

#### Newsletter
- `GET /api/admin/newsletter_subscriptions` - List all newsletter subscriptions

#### Industry Focuses
- `GET /api/admin/industry_focuses` - List all industry focuses
- `POST /api/admin/industry_focuses` - Create industry focus
- `PUT /api/admin/industry_focuses/:id` - Update industry focus
- `DELETE /api/admin/industry_focuses/:id` - Delete industry focus

### Authentication Endpoints

- `POST /api/auth/login` - Login (returns JWT token)
  - Body: `{ email: string, password: string }`
- `GET /api/auth/me` - Get current user (requires authentication)
- `POST /api/auth/logout` - Logout

## 🎨 Design System

The application uses a consistent design system with color constants defined in `lib/colors.ts`:

### Color Palette

- **Primary Dark Blue**: `PRIMARY_DARK_BLUE` (`#202b60`)
  - Used for: Hero sections, headers, dark cards, primary buttons
- **Beige Background**: `BEIGE_BACKGROUND` (`#f4f2dc`)
  - Used for: Alternating section backgrounds, button text on dark backgrounds
- **Green Accent**: `GREEN_ACCENT` (`#4d7134`)
  - Used for: Icons, highlights, tags, links
- **White Cards**: `#ffffff`
  - Used for: Content cards with shadows

### Component Library

The application uses **Shadcn UI** components, which provides:
- Accessible, customizable components
- Tailwind CSS integration
- TypeScript support
- Consistent design patterns

### Typography

- Headings: Bold, various sizes based on hierarchy
- Body text: Regular weight, readable line heights
- Links: Green accent color with hover effects

### Responsive Design

- **Mobile-first approach**: Designed for mobile, enhanced for desktop
- **Breakpoints**: Uses Tailwind's default breakpoints (sm, md, lg, xl)
- **Grid layouts**: Responsive grid systems for course listings, blog posts, etc.

## 🧪 Testing

The application includes comprehensive unit and integration tests for both backend and frontend.

### Backend Testing (Rails with Minitest)

The backend uses Rails' built-in Minitest framework with FactoryBot for test data generation.

#### Running Backend Tests

```bash
cd backend

# Run all tests
rails test

# Run specific test file
rails test test/models/user_test.rb

# Run tests in a specific directory
rails test test/models/
rails test test/controllers/

# Run with verbose output
rails test --verbose

# Run tests in parallel (default)
rails test

# Run tests sequentially (disable parallelization)
PARALLEL_WORKERS=0 rails test
```

#### Backend Test Structure

```
backend/test/
├── models/                    # Model unit tests
│   ├── user_test.rb
│   ├── course_test.rb
│   ├── application_test.rb
│   └── ...
├── controllers/               # Controller integration tests
│   ├── api/
│   │   ├── authentication_controller_test.rb
│   │   ├── courses_controller_test.rb
│   │   └── ...
│   └── api/admin/
│       ├── courses_controller_test.rb
│       └── ...
├── services/                  # Service unit tests
│   └── jwt_service_test.rb
├── concerns/                  # Concern tests
│   └── authenticable_test.rb
├── factories/                 # FactoryBot factories
│   ├── users.rb
│   ├── courses.rb
│   └── ...
├── fixtures/                  # Test fixtures (optional)
└── support/                   # Test helpers
    └── authentication_helpers.rb
```

#### Backend Test Coverage

- **Models**: Validations, associations, business logic, enums
- **Services**: JWT encoding/decoding, data transformations
- **Controllers**: API endpoints, authentication, CRUD operations, error handling
- **Concerns**: Shared functionality across controllers

#### Writing Backend Tests

```ruby
# Example: Model test
require "test_helper"

class CourseTest < ActiveSupport::TestCase
  test "should be valid with valid attributes" do
    course = build(:course)
    assert course.valid?
  end

  test "should require title" do
    course = build(:course, title: nil)
    assert_not course.valid?
    assert_includes course.errors[:title], "can't be blank"
  end
end
```

### Frontend Testing (Jest + React Testing Library)

The frontend uses Jest as the test runner with React Testing Library for component testing.

#### Running Frontend Tests

```bash
# Run all tests
npm test

# Run tests in watch mode
npm run test:watch

# Run tests with coverage
npm run test:coverage

# Run specific test file
npm test -- share-button.test.tsx

# Run tests matching a pattern
npm test -- --testNamePattern="ShareButton"
```

#### Frontend Test Structure

```
├── components/__tests__/      # Component unit tests
│   ├── share-button.test.tsx
│   └── ...
├── app/__tests__/             # Page component tests
│   └── ...
├── lib/__tests__/             # Utility function tests
│   ├── utils.test.ts
│   ├── colors.test.ts
│   └── api.test.ts
├── jest.config.js             # Jest configuration
└── jest.setup.js              # Test setup file
```

#### Frontend Test Coverage

- **Components**: Rendering, props, user interactions, accessibility
- **Pages**: Integration testing, data fetching, routing
- **Utilities**: Pure functions, formatting, validations
- **API Client**: Request handling, error handling, authentication

#### Writing Frontend Tests

```typescript
// Example: Component test
import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { ShareButton } from '../share-button'

describe('ShareButton', () => {
  it('should render share button', () => {
    render(<ShareButton url="/test" title="Test Title" />)
    expect(screen.getByText('Share')).toBeInTheDocument()
  })
})
```

### Test Coverage Goals

- **Models**: >90% coverage
- **Controllers**: >80% coverage
- **Components**: >70% coverage
- **Critical paths**: 100% coverage (authentication, payments, etc.)

### Continuous Integration

Tests should be run automatically in CI/CD pipelines:

```yaml
# Example GitHub Actions workflow
- name: Run Backend Tests
  run: |
    cd backend
    bundle install
    rails test

- name: Run Frontend Tests
  run: |
    npm install
    npm test -- --coverage
```

### Writing New Tests

#### Backend

1. Create test file in appropriate directory (`test/models/`, `test/controllers/`, etc.)
2. Use FactoryBot to create test data: `create(:user)`, `build(:course)`
3. Use `auth_headers(user)` helper for authenticated requests
4. Follow Rails testing conventions

#### Frontend

1. Create test file next to component or in `__tests__/` directory
2. Use React Testing Library for component testing
3. Mock external dependencies (API calls, Next.js router, etc.)
4. Test user interactions with `@testing-library/user-event`
5. Use `@testing-library/jest-dom` matchers for assertions

### Test Data

- **Backend**: Uses FactoryBot factories defined in `test/factories/`
- **Frontend**: Uses mocked data or test fixtures
- **Database**: Test database (`everest_test`) is reset between test runs

## 🐛 Troubleshooting

### Common Issues

#### Backend Issues

**Database connection errors**
```bash
# Check if PostgreSQL is running
pg_isready

# Verify database exists
psql -l | grep everest

# Check database configuration
cat backend/config/database.yml
```

**Migration errors**
```bash
cd backend

# Reset database (WARNING: deletes all data)
rails db:reset

# Or run migrations manually
rails db:migrate

# Check migration status
rails db:migrate:status
```

**Port conflicts**
```bash
# Backend port (default: 3001)
# Edit: backend/config/puma.rb
# Or set: PORT=3002 rails server
```

**Pending migrations error**
```bash
cd backend
rails db:migrate
# If issues persist, check schema_migrations table
rails db -c "SELECT * FROM schema_migrations;"
```

#### Frontend Issues

**Build errors**
```bash
# Clear Next.js cache
rm -rf .next

# Reinstall dependencies
rm -rf node_modules
npm install --legacy-peer-deps
```

**API connection errors**
```bash
# Verify backend is running
curl http://localhost:3001/up

# Check environment variables
cat .env.local

# Verify API URL is correct
echo $NEXT_PUBLIC_API_URL
```

**Port conflicts**
```bash
# Frontend port (default: 3000)
# Or set: PORT=3002 npm run dev
```

#### Database Issues

**Database doesn't exist**
```bash
cd backend
rails db:create
rails db:migrate
rails db:seed
```

**Permission errors**
```bash
# Check PostgreSQL user permissions
psql -U postgres -c "\du"

# Create user if needed
createuser -s kareemhashem  # Replace with your username
```

**Connection refused**
```bash
# Check PostgreSQL is running
# macOS:
brew services list | grep postgresql

# Linux:
sudo systemctl status postgresql

# Start PostgreSQL if stopped
# macOS:
brew services start postgresql

# Linux:
sudo systemctl start postgresql
```

### Getting Help

1. **Check logs**: 
   - Backend: Check Rails server output
   - Frontend: Check browser console and Next.js terminal output

2. **Verify setup**: Ensure all prerequisites are installed correctly

3. **Check documentation**: Review `DEPLOYMENT.md` and `backend/README.md`

4. **Database state**: Verify database is properly migrated and seeded

## 📖 Additional Documentation

- **`DEPLOYMENT.md`** – Step-by-step instructions for deploying the frontend and backend
- **`backend/README.md`** – Backend-specific setup and conventions
- **`lib/api.ts`** – Axios client definitions covering every endpoint referenced above
- **Privacy Policy** – http://localhost:3000/privacy
- **Terms & Conditions** – http://localhost:3000/terms
- **Cookie Policy** – http://localhost:3000/cookies

## 🚀 Quick Start

```bash
# 1. Clone repository
git clone <repository-url>
cd "Everest 2.0"

# 2. Install frontend dependencies
npm install --legacy-peer-deps

# 3. Setup backend
cd backend
bundle install
rails db:create db:migrate db:seed

# 4. Start servers (in separate terminals)
# Terminal 1:
cd backend && rails server

# Terminal 2:
npm run dev

# 5. Access application
# Frontend: http://localhost:3000
# Admin: http://localhost:3000/admin/login (admin@everest.edu / admin123)
```

## 📄 License

[Specify your license here]

## 🤝 Contributing

[Add contributing guidelines if applicable]

---

**Built with ❤️ for Everest School of Business & Economics**
