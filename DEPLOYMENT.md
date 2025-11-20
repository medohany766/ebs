# Heroku Deployment Manual

Complete guide for deploying the Everest School of Business & Economics application to Heroku.

## 📋 Prerequisites

1. **Heroku Account**: Sign up at [heroku.com](https://www.heroku.com)
2. **Heroku CLI**: Install from [devcenter.heroku.com/articles/heroku-cli](https://devcenter.heroku.com/articles/heroku-cli)
3. **Git**: Ensure your project is in a Git repository

## 🔧 Pre-Deployment Setup

### 1. Prepare Backend for Heroku

#### Update `backend/Gemfile`

Ensure you have the `pg` gem for PostgreSQL:

```ruby
gem 'pg', '~> 1.5'
```

#### Create `backend/Procfile`

```procfile
web: bundle exec puma -C config/puma.rb
release: bin/rails db:migrate
```

#### Update `backend/config/puma.rb`

Ensure it's configured for production:

```ruby
workers ENV.fetch("WEB_CONCURRENCY") { 2 }
threads_count = ENV.fetch("RAILS_MAX_THREADS") { 5 }
threads threads_count, threads_count

port ENV.fetch("PORT") { 3001 }
environment ENV.fetch("RAILS_ENV") { "development" }

preload_app!

plugin :tmp_restart
```

#### Update CORS Configuration

Update `backend/config/initializers/cors.rb` to allow your Heroku frontend URL:

```ruby
Rails.application.config.middleware.insert_before 0, Rack::Cors do
  allow do
    origins ENV.fetch("FRONTEND_URL", "http://localhost:3000")
    resource "*",
      headers: :any,
      methods: [:get, :post, :put, :patch, :delete, :options, :head],
      credentials: true
  end
end
```

### 2. Prepare Frontend for Heroku

#### Create `package.json` build script

Ensure your `package.json` has:

```json
{
  "scripts": {
    "build": "next build",
    "start": "next start",
    "dev": "next dev"
  }
}
```

#### Create `Procfile` in root

```procfile
web: npm run start
```

#### Update API Client

Ensure `lib/api.ts` uses environment variable:

```typescript
const API_BASE_URL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:3001/api'
```

## 🚀 Deployment Steps

### Step 1: Login to Heroku

```bash
heroku login
```

### Step 2: Create Heroku Apps

Create separate apps for frontend and backend:

```bash
# Create backend app
heroku create everest-backend --region us

# Create frontend app
heroku create everest-frontend --region us
```

### Step 3: Deploy Backend (Rails API)

```bash
cd backend

# Initialize git if not already done
git init
git add .
git commit -m "Initial commit"

# Add Heroku remote
heroku git:remote -a everest-backend

# Deploy
git push heroku main
# Or: git push heroku master
```

### Step 4: Configure Backend Environment Variables

```bash
heroku config:set RAILS_ENV=production -a everest-backend
heroku config:set SECRET_KEY_BASE=$(rails secret) -a everest-backend
heroku config:set JWT_SECRET=$(openssl rand -hex 32) -a everest-backend
heroku config:set FRONTEND_URL=https://everest-frontend.herokuapp.com -a everest-backend
```

### Step 5: Setup Backend Database

```bash
# Run migrations
heroku run rails db:migrate -a everest-backend

# Seed database
heroku run rails db:seed -a everest-backend
```

### Step 6: Deploy Frontend (Next.js)

```bash
cd .. # Back to root directory

# Add Heroku remote
heroku git:remote -a everest-frontend

# Set environment variable for API URL
heroku config:set NEXT_PUBLIC_API_URL=https://everest-backend.herokuapp.com/api -a everest-frontend

# Deploy
git push heroku main
# Or: git push heroku master
```

### Step 7: Verify Deployment

```bash
# Check backend logs
heroku logs --tail -a everest-backend

# Check frontend logs
heroku logs --tail -a everest-frontend

# Open apps in browser
heroku open -a everest-frontend
heroku open -a everest-backend
```

## 🔐 Environment Variables

### Backend Environment Variables

Set these in Heroku dashboard or via CLI:

```bash
heroku config:set VARIABLE_NAME=value -a everest-backend
```

**Required Variables:**
- `RAILS_ENV=production`
- `SECRET_KEY_BASE` (generate with `rails secret`)
- `JWT_SECRET` (generate with `openssl rand -hex 32`)
- `FRONTEND_URL` (your frontend Heroku URL)
- `DATABASE_URL` (automatically set by Heroku PostgreSQL addon)

### Frontend Environment Variables

```bash
heroku config:set VARIABLE_NAME=value -a everest-frontend
```

**Required Variables:**
- `NEXT_PUBLIC_API_URL` (your backend Heroku URL + `/api`)

## 🗄️ Database Setup

### Add PostgreSQL Addon

```bash
# Add PostgreSQL to backend
heroku addons:create heroku-postgresql:mini -a everest-backend
```

### Run Migrations

```bash
heroku run rails db:migrate -a everest-backend
```

### Seed Database

```bash
heroku run rails db:seed -a everest-backend
```

## 📁 File Storage

For production, consider using cloud storage instead of local storage:

### Option 1: AWS S3 (Recommended)

1. Create S3 bucket
2. Install `aws-sdk-s3` gem
3. Update `backend/config/storage.yml`:

```yaml
amazon:
  service: S3
  access_key_id: <%= ENV['AWS_ACCESS_KEY_ID'] %>
  secret_access_key: <%= ENV['AWS_SECRET_ACCESS_KEY'] %>
  region: <%= ENV['AWS_REGION'] %>
  bucket: <%= ENV['AWS_BUCKET'] %>
```

4. Set environment variables:
```bash
heroku config:set AWS_ACCESS_KEY_ID=your_key -a everest-backend
heroku config:set AWS_SECRET_ACCESS_KEY=your_secret -a everest-backend
heroku config:set AWS_REGION=us-east-1 -a everest-backend
heroku config:set AWS_BUCKET=everest-uploads -a everest-backend
```

### Option 2: Keep Local Storage (Not Recommended for Production)

Local storage on Heroku is ephemeral and files will be lost on dyno restart.

## 🔄 Updating the Application

### Backend Updates

```bash
cd backend
git add .
git commit -m "Your changes"
git push heroku main
heroku run rails db:migrate -a everest-backend  # If migrations exist
```

### Frontend Updates

```bash
git add .
git commit -m "Your changes"
git push heroku main -a everest-frontend
```

## 📊 Monitoring and Logs

### View Logs

```bash
# Backend logs
heroku logs --tail -a everest-backend

# Frontend logs
heroku logs --tail -a everest-frontend
```

### Check App Status

```bash
heroku ps -a everest-backend
heroku ps -a everest-frontend
```

### Restart Apps

```bash
heroku restart -a everest-backend
heroku restart -a everest-frontend
```

## 🛠️ Troubleshooting

### Backend Issues

**Database Connection Errors:**
```bash
# Check database connection
heroku pg:info -a everest-backend

# Reset database (WARNING: Deletes all data)
heroku pg:reset DATABASE -a everest-backend
heroku run rails db:migrate -a everest-backend
heroku run rails db:seed -a everest-backend
```

**Migration Errors:**
```bash
# Check migration status
heroku run rails db:migrate:status -a everest-backend

# Rollback if needed
heroku run rails db:rollback -a everest-backend
```

**Port Issues:**
- Heroku automatically sets `PORT` environment variable
- Ensure `config/puma.rb` uses `ENV.fetch("PORT")`

### Frontend Issues

**Build Failures:**
```bash
# Check build logs
heroku logs --tail -a everest-frontend

# Clear build cache
heroku repo:purge_cache -a everest-frontend
```

**API Connection Errors:**
- Verify `NEXT_PUBLIC_API_URL` is set correctly
- Check CORS configuration in backend
- Ensure backend URL includes `/api` path

**Environment Variables Not Working:**
- Restart dynos after setting variables:
```bash
heroku restart -a everest-frontend
```

## 🔒 Security Considerations

1. **Never commit secrets**: Use Heroku config vars
2. **Use HTTPS**: Heroku provides SSL automatically
3. **Set strong secrets**: Use long random strings for `SECRET_KEY_BASE` and `JWT_SECRET`
4. **Database backups**: Enable automatic backups in Heroku dashboard
5. **Review CORS settings**: Only allow your frontend domain

## 📈 Scaling

### Scale Dynos

```bash
# Scale backend
heroku ps:scale web=2 -a everest-backend

# Scale frontend
heroku ps:scale web=2 -a everest-frontend
```

### Upgrade Database

```bash
# Upgrade PostgreSQL plan
heroku addons:upgrade heroku-postgresql:standard-0 -a everest-backend
```

## 🔄 Database Backups

### Create Manual Backup

```bash
heroku pg:backups:capture -a everest-backend
```

### Download Backup

```bash
heroku pg:backups:download -a everest-backend
```

### Restore Backup

```bash
heroku pg:backups:restore BACKUP_URL DATABASE_URL -a everest-backend
```

## 📝 Post-Deployment Checklist

- [ ] Backend deployed and running
- [ ] Frontend deployed and running
- [ ] Database migrations completed
- [ ] Database seeded with initial data
- [ ] Environment variables configured
- [ ] CORS configured correctly
- [ ] Admin login working
- [ ] API endpoints accessible
- [ ] File uploads working (if using S3)
- [ ] SSL certificates active (automatic on Heroku)
- [ ] Monitoring set up
- [ ] Backups configured

## 🌐 Custom Domains

### Add Custom Domain to Frontend

```bash
heroku domains:add www.yourdomain.com -a everest-frontend
heroku domains:add yourdomain.com -a everest-frontend
```

### Configure DNS

Add CNAME records pointing to your Heroku app:
- `www.yourdomain.com` → `everest-frontend.herokuapp.com`
- `yourdomain.com` → `everest-frontend.herokuapp.com`

### SSL Certificate

Heroku automatically provides SSL certificates for custom domains.

## 💰 Cost Estimation

**Free Tier (Development):**
- Backend: Free dyno (sleeps after 30 min inactivity)
- Frontend: Free dyno
- Database: Free PostgreSQL (10,000 rows limit)

**Production (Estimated Monthly):**
- Backend: $7/month (Hobby dyno)
- Frontend: $7/month (Hobby dyno)
- Database: $9/month (Standard-0 PostgreSQL)
- **Total: ~$23/month**

## 📞 Support

For Heroku-specific issues:
- [Heroku Support](https://help.heroku.com)
- [Heroku Dev Center](https://devcenter.heroku.com)

For application issues, contact the development team.

