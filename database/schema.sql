-- HabitTracker Database Schema
-- This schema is designed for PostgreSQL/Supabase

-- Enable necessary extensions
CREATE EXTENSION IF NOT EXISTS "uuid-ossp";

-- Users table
CREATE TABLE users (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    email VARCHAR(255) UNIQUE NOT NULL,
    username VARCHAR(50) UNIQUE NOT NULL,
    display_name VARCHAR(100) NOT NULL,
    avatar_url TEXT,
    bio TEXT,
    country VARCHAR(100),
    state VARCHAR(100),
    city VARCHAR(100),
    points INTEGER DEFAULT 0,
    privacy_settings JSONB DEFAULT '{"habits_public": false, "profile_public": true}',
    matching_preferences JSONB DEFAULT '{"enabled": false, "max_distance": "city", "categories": []}',
    notification_settings JSONB DEFAULT '{"reminders": true, "social": true, "achievements": true}',
    created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP
);

-- Habits table
CREATE TABLE habits (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    user_id UUID REFERENCES users(id) ON DELETE CASCADE,
    name VARCHAR(200) NOT NULL,
    description TEXT,
    category VARCHAR(50) NOT NULL CHECK (category IN ('fitness', 'wellness', 'productivity', 'learning', 'social', 'other')),
    frequency_type VARCHAR(20) NOT NULL CHECK (frequency_type IN ('daily', 'weekly', 'custom')),
    frequency_value INTEGER DEFAULT 1,
    frequency_unit VARCHAR(10) CHECK (frequency_unit IN ('days', 'weeks')),
    difficulty_level VARCHAR(20) DEFAULT 'medium' CHECK (difficulty_level IN ('easy', 'medium', 'hard')),
    base_points INTEGER DEFAULT 10,
    is_public BOOLEAN DEFAULT false,
    is_active BOOLEAN DEFAULT true,
    reminder_time TIME,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP
);

-- Habit completions table
CREATE TABLE habit_completions (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    habit_id UUID REFERENCES habits(id) ON DELETE CASCADE,
    user_id UUID REFERENCES users(id) ON DELETE CASCADE,
    completed_date DATE NOT NULL,
    completed_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP,
    notes TEXT,
    points_earned INTEGER NOT NULL,
    streak_count INTEGER DEFAULT 1,
    UNIQUE(habit_id, completed_date)
);

-- User connections (buddies)
CREATE TABLE user_connections (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    requester_id UUID REFERENCES users(id) ON DELETE CASCADE,
    receiver_id UUID REFERENCES users(id) ON DELETE CASCADE,
    status VARCHAR(20) DEFAULT 'pending' CHECK (status IN ('pending', 'accepted', 'declined', 'blocked')),
    shared_habits UUID[],
    created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP,
    UNIQUE(requester_id, receiver_id)
);

-- Groups table
CREATE TABLE groups (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    name VARCHAR(200) NOT NULL,
    description TEXT,
    category VARCHAR(50) NOT NULL CHECK (category IN ('fitness', 'wellness', 'productivity', 'learning', 'social', 'other')),
    creator_id UUID REFERENCES users(id) ON DELETE SET NULL,
    is_auto_generated BOOLEAN DEFAULT true,
    member_count INTEGER DEFAULT 0,
    privacy_level VARCHAR(20) DEFAULT 'public' CHECK (privacy_level IN ('public', 'private')),
    created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP
);

-- Group memberships
CREATE TABLE group_memberships (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    group_id UUID REFERENCES groups(id) ON DELETE CASCADE,
    user_id UUID REFERENCES users(id) ON DELETE CASCADE,
    role VARCHAR(20) DEFAULT 'member' CHECK (role IN ('member', 'moderator', 'admin')),
    joined_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP,
    UNIQUE(group_id, user_id)
);

-- Habit templates
CREATE TABLE habit_templates (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    name VARCHAR(200) NOT NULL,
    description TEXT NOT NULL,
    category VARCHAR(50) NOT NULL CHECK (category IN ('fitness', 'wellness', 'productivity', 'learning', 'social', 'other')),
    suggested_frequency VARCHAR(20) DEFAULT 'daily',
    difficulty_estimate VARCHAR(20) DEFAULT 'medium',
    usage_count INTEGER DEFAULT 0,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP
);

-- System analytics
CREATE TABLE habit_analytics (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    habit_name VARCHAR(200) NOT NULL,
    category VARCHAR(50) NOT NULL,
    total_users INTEGER DEFAULT 0,
    completion_rate DECIMAL(5,2) DEFAULT 0.0,
    avg_streak_length DECIMAL(8,2) DEFAULT 0.0,
    difficulty_rating VARCHAR(20) DEFAULT 'medium',
    last_calculated TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP,
    UNIQUE(habit_name, category)
);

-- Notifications table
CREATE TABLE notifications (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    user_id UUID REFERENCES users(id) ON DELETE CASCADE,
    type VARCHAR(50) NOT NULL,
    title VARCHAR(200) NOT NULL,
    message TEXT NOT NULL,
    data JSONB,
    read BOOLEAN DEFAULT false,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP
);

-- Indexes for performance
CREATE INDEX idx_users_email ON users(email);
CREATE INDEX idx_users_username ON users(username);
CREATE INDEX idx_users_location ON users(country, state, city);

CREATE INDEX idx_habits_user_active ON habits(user_id, is_active);
CREATE INDEX idx_habits_category ON habits(category);
CREATE INDEX idx_habits_user_category ON habits(user_id, category);

CREATE INDEX idx_completions_habit_date ON habit_completions(habit_id, completed_date);
CREATE INDEX idx_completions_user_date ON habit_completions(user_id, completed_date);
CREATE INDEX idx_completions_date ON habit_completions(completed_date);

CREATE INDEX idx_connections_requester ON user_connections(requester_id);
CREATE INDEX idx_connections_receiver ON user_connections(receiver_id);
CREATE INDEX idx_connections_status ON user_connections(status);

CREATE INDEX idx_group_memberships_user ON group_memberships(user_id);
CREATE INDEX idx_group_memberships_group ON group_memberships(group_id);

CREATE INDEX idx_habit_templates_category ON habit_templates(category);

CREATE INDEX idx_notifications_user_read ON notifications(user_id, read);
CREATE INDEX idx_notifications_created ON notifications(created_at);

-- Triggers for updating updated_at timestamps
CREATE OR REPLACE FUNCTION update_updated_at()
RETURNS TRIGGER AS $$
BEGIN
    NEW.updated_at = CURRENT_TIMESTAMP;
    RETURN NEW;
END;
$$ LANGUAGE plpgsql;

CREATE TRIGGER update_users_updated_at
    BEFORE UPDATE ON users
    FOR EACH ROW
    EXECUTE FUNCTION update_updated_at();

CREATE TRIGGER update_habits_updated_at
    BEFORE UPDATE ON habits
    FOR EACH ROW
    EXECUTE FUNCTION update_updated_at();

CREATE TRIGGER update_user_connections_updated_at
    BEFORE UPDATE ON user_connections
    FOR EACH ROW
    EXECUTE FUNCTION update_updated_at();

CREATE TRIGGER update_groups_updated_at
    BEFORE UPDATE ON groups
    FOR EACH ROW
    EXECUTE FUNCTION update_updated_at();

-- Row Level Security (RLS) policies
ALTER TABLE users ENABLE ROW LEVEL SECURITY;
ALTER TABLE habits ENABLE ROW LEVEL SECURITY;
ALTER TABLE habit_completions ENABLE ROW LEVEL SECURITY;
ALTER TABLE user_connections ENABLE ROW LEVEL SECURITY;
ALTER TABLE group_memberships ENABLE ROW LEVEL SECURITY;
ALTER TABLE notifications ENABLE ROW LEVEL SECURITY;

-- Users can view and edit their own data
CREATE POLICY users_policy ON users
    FOR ALL USING (auth.uid() = id);

-- Users can view their own habits and public habits of others
CREATE POLICY habits_select_policy ON habits
    FOR SELECT USING (
        user_id = auth.uid() OR 
        (is_public = true AND is_active = true)
    );

-- Users can only manage their own habits
CREATE POLICY habits_modify_policy ON habits
    FOR ALL USING (user_id = auth.uid());

-- Users can view their own completions and public completions
CREATE POLICY completions_select_policy ON habit_completions
    FOR SELECT USING (
        user_id = auth.uid() OR 
        EXISTS (
            SELECT 1 FROM habits 
            WHERE habits.id = habit_completions.habit_id 
            AND habits.is_public = true
        )
    );

-- Users can only manage their own completions
CREATE POLICY completions_modify_policy ON habit_completions
    FOR ALL USING (user_id = auth.uid());

-- Users can view connections they're part of
CREATE POLICY connections_policy ON user_connections
    FOR ALL USING (
        requester_id = auth.uid() OR 
        receiver_id = auth.uid()
    );

-- Users can view their own group memberships and public groups
CREATE POLICY memberships_policy ON group_memberships
    FOR ALL USING (
        user_id = auth.uid() OR
        EXISTS (
            SELECT 1 FROM groups 
            WHERE groups.id = group_memberships.group_id 
            AND groups.privacy_level = 'public'
        )
    );

-- Users can only view their own notifications
CREATE POLICY notifications_policy ON notifications
    FOR ALL USING (user_id = auth.uid());

-- Insert default habit templates
INSERT INTO habit_templates (name, description, category, suggested_frequency, difficulty_estimate) VALUES
('Drink 8 glasses of water', 'Stay hydrated throughout the day by drinking at least 8 glasses of water', 'wellness', 'daily', 'easy'),
('Exercise for 30 minutes', 'Get your body moving with 30 minutes of physical activity', 'fitness', 'daily', 'medium'),
('Read for 20 minutes', 'Expand your knowledge by reading for at least 20 minutes', 'learning', 'daily', 'easy'),
('Meditate for 10 minutes', 'Practice mindfulness with 10 minutes of daily meditation', 'wellness', 'daily', 'medium'),
('Write in journal', 'Reflect on your day by writing in a personal journal', 'wellness', 'daily', 'easy'),
('Take vitamins', 'Remember to take your daily vitamins and supplements', 'wellness', 'daily', 'easy'),
('Practice gratitude', 'Write down 3 things you are grateful for each day', 'wellness', 'daily', 'easy'),
('Learn a new language', 'Spend time learning a new language using apps or courses', 'learning', 'daily', 'medium'),
('Call family/friends', 'Stay connected by calling family or friends regularly', 'social', 'weekly', 'easy'),
('Clean/organize space', 'Keep your living space clean and organized', 'productivity', 'daily', 'medium'),
('Practice a musical instrument', 'Develop musical skills by practicing an instrument', 'learning', 'daily', 'hard'),
('Go for a walk', 'Take a refreshing walk outdoors for physical and mental health', 'fitness', 'daily', 'easy'),
('Limit screen time', 'Reduce recreational screen time to improve focus and well-being', 'wellness', 'daily', 'hard'),
('Eat a healthy breakfast', 'Start your day with a nutritious breakfast', 'wellness', 'daily', 'easy'),
('Complete work tasks early', 'Finish important work tasks ahead of deadlines', 'productivity', 'daily', 'medium');

-- Views for common queries
CREATE VIEW user_habit_stats AS
SELECT 
    u.id as user_id,
    u.display_name,
    COUNT(h.id) as total_habits,
    COUNT(CASE WHEN h.is_active THEN 1 END) as active_habits,
    u.points,
    COALESCE(recent_completions.completion_count, 0) as completions_last_7_days
FROM users u
LEFT JOIN habits h ON u.id = h.user_id
LEFT JOIN (
    SELECT 
        user_id,
        COUNT(*) as completion_count
    FROM habit_completions 
    WHERE completed_date >= CURRENT_DATE - INTERVAL '7 days'
    GROUP BY user_id
) recent_completions ON u.id = recent_completions.user_id
GROUP BY u.id, u.display_name, u.points, recent_completions.completion_count;

CREATE VIEW habit_streaks AS
WITH habit_completion_dates AS (
    SELECT 
        hc.habit_id,
        hc.user_id,
        hc.completed_date,
        ROW_NUMBER() OVER (PARTITION BY hc.habit_id ORDER BY hc.completed_date) as rn,
        hc.completed_date - (ROW_NUMBER() OVER (PARTITION BY hc.habit_id ORDER BY hc.completed_date) || ' days')::INTERVAL as group_date
    FROM habit_completions hc
    WHERE hc.completed_date >= CURRENT_DATE - INTERVAL '365 days'
),
streak_groups AS (
    SELECT 
        habit_id,
        user_id,
        group_date,
        COUNT(*) as streak_length,
        MIN(completed_date) as streak_start,
        MAX(completed_date) as streak_end
    FROM habit_completion_dates
    GROUP BY habit_id, user_id, group_date
)
SELECT 
    h.id as habit_id,
    h.name as habit_name,
    h.user_id,
    COALESCE(current_streak.streak_length, 0) as current_streak,
    COALESCE(MAX(sg.streak_length), 0) as longest_streak
FROM habits h
LEFT JOIN streak_groups sg ON h.id = sg.habit_id
LEFT JOIN (
    SELECT DISTINCT
        habit_id,
        streak_length
    FROM streak_groups
    WHERE streak_end = CURRENT_DATE - INTERVAL '1 day' OR streak_end = CURRENT_DATE
) current_streak ON h.id = current_streak.habit_id
WHERE h.is_active = true
GROUP BY h.id, h.name, h.user_id, current_streak.streak_length;

-- Database Functions
CREATE OR REPLACE FUNCTION increment_user_points(user_id UUID, points_to_add INTEGER)
RETURNS void AS $$
BEGIN
    UPDATE users 
    SET points = points + points_to_add,
        updated_at = CURRENT_TIMESTAMP
    WHERE id = user_id;
    
    -- Ensure the update happened
    IF NOT FOUND THEN
        RAISE EXCEPTION 'User not found with id: %', user_id;
    END IF;
END;
$$ LANGUAGE plpgsql;

-- Comment with schema version
COMMENT ON SCHEMA public IS 'HabitTracker Database Schema v1.0.0';