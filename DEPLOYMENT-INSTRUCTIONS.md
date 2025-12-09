# Deployment Instructions for esbe-edu.uk

## For Server Team (After Pulling Latest Changes)

### 1. Update Backend Environment Variables

Edit the file `backend/.env` on the production server with the following:

```env
# Database Configuration
DATABASE_PASSWORD=your_production_postgres_password
DATABASE_USERNAME=postgres
DATABASE_HOST=localhost
DATABASE_PORT=5432

# JWT Configuration
JWT_SECRET_KEY=your_production_jwt_secret_key

# Rails Configuration
RAILS_ENV=production
RAILS_MAX_THREADS=5
RAILS_SERVE_STATIC_FILES=true
RAILS_LOG_TO_STDOUT=true

# Application Configuration
FRONTEND_URL=https://esbe-edu.uk
BACKEND_URL=https://esbe-edu.uk/backend

# Security Settings
SESSION_TIMEOUT=86400
MAX_LOGIN_ATTEMPTS=5
LOGIN_ATTEMPT_WINDOW=900
```

**Important:** Replace `your_production_postgres_password` and `your_production_jwt_secret_key` with actual production values.

### 2. Rebuild the Frontend

Navigate to the project root directory and run:

```bash
npm install
npm run build
```

This will build the Next.js application with the correct production API endpoint (https://esbe-edu.uk/backend/api).

### 3. Setup Backend Database (if not already done)

```bash
cd backend
bundle install
bundle exec rails db:create RAILS_ENV=production
bundle exec rails db:migrate RAILS_ENV=production
bundle exec rails db:seed RAILS_ENV=production
```

### 4. Restart Both Services

Restart the frontend (port 3000) and backend (port 3001) services:

```bash
# Stop existing processes
pkill -f "node.*3000"
pkill -f "rails.*3001"

# Start frontend (in project root)
npm start &

# Start backend
cd backend
bundle exec rails server -e production -p 3001 &
```

Or use whatever process manager your server uses (systemd, pm2, etc.).

### 5. Verify the Deployment

1. Visit https://esbe-edu.uk - frontend should load
2. Visit https://esbe-edu.uk/backend/api/courses - should return JSON data
3. Try logging into the admin dashboard - should work without "Failed to fetch" error

## Troubleshooting

### If you still get "Failed to fetch" error:

1. Check that both services are running:
   ```bash
   curl http://localhost:3000
   curl http://localhost:3001/api/courses
   ```

2. Check Apache is forwarding correctly:
   ```bash
   curl https://esbe-edu.uk
   curl https://esbe-edu.uk/backend/api/courses
   ```

3. Check Rails logs:
   ```bash
   tail -f backend/log/production.log
   ```

4. Check CORS headers are present:
   ```bash
   curl -I -X OPTIONS https://esbe-edu.uk/backend/api/auth/login \
     -H "Origin: https://esbe-edu.uk" \
     -H "Access-Control-Request-Method: POST"
   ```

### If backend returns 500 errors:

1. Check database connection in `backend/.env`
2. Ensure database migrations have run
3. Check JWT_SECRET_KEY is set
4. Check Rails logs for specific error messages

## Files Changed in This Deployment

- `.env.production` - Added with production API URL
- `backend/config/initializers/cors.rb` - Updated to allow esbe-edu.uk domain
- `DEPLOYMENT-INSTRUCTIONS.md` - This file

## Contact

If you encounter any issues, please contact Nada with:
- Error messages from browser console (F12 → Console tab)
- Backend logs from `backend/log/production.log`
- Apache error logs
