# Database Setup Instructions

## Supabase Setup

1. **Create a Supabase Project**
   - Go to [supabase.com](https://supabase.com)
   - Create a new project
   - Note down your project URL and API keys

2. **Configure Authentication**
   - In your Supabase dashboard, go to Authentication > Settings
   - Configure email authentication
   - Optional: Set up OAuth providers (Google, GitHub, etc.)

3. **Run the Database Schema**
   - Go to the SQL Editor in your Supabase dashboard
   - Copy and paste the contents of `schema.sql`
   - Run the script to create all tables, indexes, and policies

4. **Set Environment Variables**
   
   **Backend (.env):**
   ```
   DATABASE_URL=postgresql://postgres:[password]@db.[project-ref].supabase.co:5432/postgres
   SUPABASE_URL=https://[project-ref].supabase.co
   SUPABASE_ANON_KEY=[your-anon-key]
   SUPABASE_SERVICE_ROLE_KEY=[your-service-role-key]
   JWT_SECRET=[generate-a-secure-secret]
   REFRESH_TOKEN_SECRET=[generate-another-secure-secret]
   ```

   **Frontend (.env):**
   ```
   VITE_API_URL=http://localhost:3001/api/v1
   VITE_SUPABASE_URL=https://[project-ref].supabase.co
   VITE_SUPABASE_ANON_KEY=[your-anon-key]
   ```

5. **Configure Row Level Security (RLS)**
   - The schema already includes RLS policies
   - These ensure users can only access their own data
   - Public habits and social features respect privacy settings

## Local Development Database (Optional)

If you prefer to run PostgreSQL locally:

1. **Install PostgreSQL**
   - Download and install PostgreSQL
   - Create a new database: `habittracker_dev`

2. **Run Schema**
   ```bash
   psql -d habittracker_dev -f database/schema.sql
   ```

3. **Update Environment Variables**
   ```
   DATABASE_URL=postgresql://username:password@localhost:5432/habittracker_dev
   ```

## Database Features

### Core Tables
- `users` - User accounts and preferences
- `habits` - User-created habits with categories and frequencies
- `habit_completions` - Daily completion records with streaks
- `user_connections` - Social connections between users
- `groups` - Habit groups for community features
- `habit_templates` - Pre-defined habit suggestions

### Security
- Row Level Security (RLS) enabled on all user data tables
- Users can only access their own data unless explicitly shared
- Public habits visible to all users
- Social features respect privacy settings

### Performance
- Comprehensive indexing for common queries
- Optimized for habit tracking and social features
- Views for common analytics queries

### Sample Data
- 15 pre-loaded habit templates
- Categories: fitness, wellness, productivity, learning, social

## Verification

After setup, verify the database is working:

1. **Check Tables:**
   ```sql
   SELECT table_name FROM information_schema.tables 
   WHERE table_schema = 'public';
   ```

2. **Check Sample Data:**
   ```sql
   SELECT name, category FROM habit_templates LIMIT 5;
   ```

3. **Test Authentication:**
   - Create a user through your app
   - Verify the user appears in the `users` table
   - Test that RLS policies are working

## Troubleshooting

### Common Issues

1. **UUID Extension Error:**
   - Ensure `uuid-ossp` extension is enabled
   - Run: `CREATE EXTENSION IF NOT EXISTS "uuid-ossp";`

2. **Permission Errors:**
   - Check that your service role key has admin privileges
   - Verify RLS policies allow the intended access

3. **Connection Issues:**
   - Verify your DATABASE_URL is correct
   - Check that your Supabase project is active
   - Confirm network access to Supabase

### Useful Queries

**View all users:**
```sql
SELECT id, email, username, display_name, points FROM users;
```

**Check habit completion stats:**
```sql
SELECT 
    h.name,
    COUNT(hc.id) as total_completions,
    MAX(hc.completed_date) as last_completion
FROM habits h
LEFT JOIN habit_completions hc ON h.id = hc.habit_id
GROUP BY h.id, h.name;
```

**View current streaks:**
```sql
SELECT * FROM habit_streaks ORDER BY current_streak DESC;
```