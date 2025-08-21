# HabitTracker Deployment Checklist

## ✅ Pre-Deployment Preparation (COMPLETED)

- [x] Backend build process working (`npm run build` succeeds)
- [x] Environment configuration files created
- [x] Render deployment configuration (`render.yaml`)
- [x] Vercel deployment configuration (`vercel.json`)
- [x] Production environment files for frontend
- [x] Deployment documentation created

## 🚀 Deployment Steps

### Step 1: Backend Deployment (Render)

**Required Information:**
- Supabase URL: `https://your-project.supabase.co`
- Supabase Anon Key: `your-anon-key`
- Supabase Service Role Key: `your-service-role-key`

**Actions:**
1. [ ] Go to [Render Dashboard](https://dashboard.render.com)
2. [ ] Create new Web Service
3. [ ] Connect GitHub repository
4. [ ] Set root directory to `backend`
5. [ ] Configure build command: `npm install && npm run build`
6. [ ] Configure start command: `npm start`
7. [ ] Add environment variables (see DEPLOYMENT.md)
8. [ ] Deploy and wait for completion
9. [ ] Test health endpoint: `https://your-app.onrender.com/health`

**Expected Result:** Backend accessible at `https://habittracker-backend.onrender.com`

### Step 2: Frontend Deployment (Vercel)

**Required Information:**
- Backend URL from Step 1: `https://habittracker-backend.onrender.com`
- Same Supabase credentials as Step 1

**Actions:**
1. [ ] Go to [Vercel Dashboard](https://vercel.com/dashboard)
2. [ ] Import GitHub repository
3. [ ] Set root directory to `frontend`
4. [ ] Verify framework preset: `Vite`
5. [ ] Add environment variables:
   - `VITE_API_URL=https://habittracker-backend.onrender.com/api/v1`
   - `VITE_SUPABASE_URL=your-supabase-url`
   - `VITE_SUPABASE_ANON_KEY=your-anon-key`
   - `VITE_APP_ENV=production`
6. [ ] Deploy and wait for completion
7. [ ] Note frontend URL: `https://your-app.vercel.app`

### Step 3: CORS Configuration Update

**Actions:**
1. [ ] Return to Render dashboard
2. [ ] Update environment variable:
   - `CORS_ORIGIN=https://your-frontend-app.vercel.app`
3. [ ] Redeploy backend (automatic)
4. [ ] Wait for redeployment to complete

### Step 4: End-to-End Testing

**Test Cases:**
1. [ ] Visit frontend URL
2. [ ] Register new user account
3. [ ] Login with new account
4. [ ] Create a new habit
5. [ ] Mark habit as complete
6. [ ] View progress on dashboard
7. [ ] Logout and login again
8. [ ] Verify data persists

**Expected Result:** Full application working for external users

## 🔍 Post-Deployment Verification

### Backend Health Check
- [ ] `https://your-backend.onrender.com/health` returns 200 OK
- [ ] Response includes: `{"status": "ok", "environment": "production"}`

### Frontend Accessibility
- [ ] Frontend loads without errors
- [ ] No console errors in browser
- [ ] All pages load correctly
- [ ] API calls work (check Network tab)

### Database Connectivity
- [ ] User registration creates records in Supabase
- [ ] Habit creation/completion updates database
- [ ] Data persists across sessions

## ⚠️ Troubleshooting

### Common Issues

**Backend not responding:**
- Check Render logs for build/runtime errors
- Verify all environment variables are set
- Confirm Supabase connection works

**Frontend API errors:**
- Check CORS_ORIGIN matches frontend URL exactly
- Verify VITE_API_URL points to correct backend
- Ensure backend is healthy before testing frontend

**Database connection issues:**
- Verify Supabase URL and keys are correct
- Check Supabase project is active
- Review database logs in Supabase dashboard

## 📈 Success Criteria

### ✅ Deployment Complete When:
- [ ] Backend responds to health checks
- [ ] Frontend loads and displays correctly
- [ ] User can register and login
- [ ] Habits can be created and completed
- [ ] Data persists in Supabase database
- [ ] No critical errors in production logs

### 🎯 Ready for Beta Users When:
- [ ] All above criteria met
- [ ] Application tested by team members
- [ ] Performance is acceptable (API responses < 2s)
- [ ] No data loss or corruption observed
- [ ] Error handling works gracefully

---

**Next Steps After Deployment:**
1. Complete core UI features (habit forms, calendar, notes)
2. Implement user feedback system
3. Add referral system and token economy
4. Integrate Stripe subscription system

**Time Estimate:** 2-4 hours for complete deployment and verification