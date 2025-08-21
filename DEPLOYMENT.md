# HabitTracker Deployment Guide

## Backend Deployment (Render Free Tier)

### Prerequisites
1. Render account (free tier)
2. Supabase project with database already set up
3. GitHub repository for automatic deployment

### Step 1: Prepare Backend for Production

The backend is already configured for production deployment with:
- Production-ready build process (`npm run build`)
- Health check endpoint at `/health`
- Environment variable configuration
- CORS configuration for production
- Rate limiting and security middleware

### Step 2: Deploy to Render

1. **Connect Repository**:
   - Go to [Render Dashboard](https://dashboard.render.com)
   - Click "New +" → "Web Service"
   - Connect your GitHub repository
   - Select the `backend` folder as the root directory

2. **Configure Service**:
   - **Name**: `habittracker-backend`
   - **Environment**: `Node`
   - **Build Command**: `npm install && npm run build`
   - **Start Command**: `npm start`
   - **Instance Type**: `Free`

3. **Environment Variables** (Required):
   ```
   NODE_ENV=production
   PORT=10000
   
   # Database (from your Supabase project)
   SUPABASE_URL=https://your-project.supabase.co
   SUPABASE_ANON_KEY=your-anon-key-here
   SUPABASE_SERVICE_ROLE_KEY=your-service-role-key-here
   
   # JWT Secrets (generate secure random strings)
   JWT_SECRET=your-super-secure-jwt-secret-here
   REFRESH_TOKEN_SECRET=your-super-secure-refresh-secret-here
   JWT_EXPIRES_IN=15m
   REFRESH_TOKEN_EXPIRES_IN=7d
   
   # Rate Limiting
   RATE_LIMIT_WINDOW_MS=900000
   RATE_LIMIT_MAX_REQUESTS=100
   
   # CORS (will be updated after frontend deployment)
   CORS_ORIGIN=*
   ```

4. **Deploy**:
   - Click "Create Web Service"
   - Render will automatically build and deploy
   - Wait for deployment to complete (usually 5-10 minutes)

### Step 3: Verify Backend Deployment

1. Check health endpoint: `https://your-app-name.onrender.com/health`
2. Should return:
   ```json
   {
     "status": "ok",
     "timestamp": "2025-08-21T...",
     "version": "1.0.0",
     "environment": "production"
   }
   ```

---

## Frontend Deployment (Vercel)

### Prerequisites
1. Vercel account (free tier)
2. Backend deployed and running on Render

### Step 1: Configure Frontend for Production

1. **Update environment variables**:
   - Create/update `frontend/.env.production`
   - Set `VITE_API_BASE_URL` to your Render backend URL

2. **Verify build process**:
   ```bash
   cd frontend
   npm run build
   ```

### Step 2: Deploy to Vercel

1. **Connect Repository**:
   - Go to [Vercel Dashboard](https://vercel.com/dashboard)
   - Click "New Project"
   - Import your GitHub repository
   - Select the `frontend` folder as the root directory

2. **Configure Project**:
   - **Framework Preset**: `Vite`
   - **Root Directory**: `frontend`
   - **Build Command**: `npm run build`
   - **Output Directory**: `dist`

3. **Environment Variables**:
   ```
   VITE_API_BASE_URL=https://your-backend-app.onrender.com/api/v1
   VITE_SUPABASE_URL=https://your-project.supabase.co
   VITE_SUPABASE_ANON_KEY=your-anon-key-here
   ```

4. **Deploy**:
   - Click "Deploy"
   - Vercel will build and deploy automatically
   - Deployment typically takes 2-3 minutes

### Step 3: Update Backend CORS Configuration

After frontend deployment:

1. Update Render environment variable:
   ```
   CORS_ORIGIN=https://your-frontend-app.vercel.app
   ```

2. Redeploy backend (will happen automatically)

### Step 4: Verify Full Application

1. Visit your Vercel frontend URL
2. Test user registration and login
3. Test habit creation and completion
4. Verify all API calls work correctly

---

## Production Architecture

```
┌─────────────────┐    ┌─────────────────┐    ┌─────────────────┐
│     Vercel      │    │     Render      │    │    Supabase     │
│   (Frontend)    │────│   (Backend)     │────│   (Database)    │
│  React + Vite   │    │ Node.js + Express│    │   PostgreSQL    │
└─────────────────┘    └─────────────────┘    └─────────────────┘
```

## Monitoring and Maintenance

### Health Checks
- Backend: `https://your-backend.onrender.com/health`
- Frontend: Automatic via Vercel
- Database: Supabase dashboard

### Important Notes

1. **Render Free Tier Limitations**:
   - Apps sleep after 15 minutes of inactivity
   - 750 hours/month of usage
   - Cold start delays (10-30 seconds)

2. **Migration to Railway**:
   - When user base grows and requires always-on backend
   - Better performance and no sleep mode
   - Same deployment process with different provider

3. **Security**:
   - All secrets are stored as environment variables
   - HTTPS enforced on both frontend and backend
   - CORS properly configured for production

## Troubleshooting

### Common Issues

1. **Backend not responding**:
   - Check Render logs for errors
   - Verify environment variables are set
   - Check Supabase connection

2. **Frontend API calls failing**:
   - Verify CORS_ORIGIN is set correctly
   - Check API base URL in frontend environment
   - Ensure backend is deployed and healthy

3. **Database connection issues**:
   - Verify Supabase URL and keys
   - Check Supabase project is active
   - Review database connection logs