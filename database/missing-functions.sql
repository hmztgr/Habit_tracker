-- Missing database functions needed by the application

-- Function to increment user points
CREATE OR REPLACE FUNCTION increment_user_points(user_id UUID, points_to_add INTEGER)
RETURNS VOID
LANGUAGE plpgsql
SECURITY DEFINER
AS $$
BEGIN
    UPDATE users 
    SET points = COALESCE(points, 0) + points_to_add,
        updated_at = CURRENT_TIMESTAMP
    WHERE id = user_id;
END;
$$;

-- Function to calculate current streak for a habit
CREATE OR REPLACE FUNCTION calculate_current_streak(habit_id UUID)
RETURNS INTEGER
LANGUAGE plpgsql
SECURITY DEFINER
AS $$
DECLARE
    current_streak INTEGER := 0;
    check_date DATE;
    completion_exists BOOLEAN;
BEGIN
    -- Start from yesterday and count backwards
    check_date := CURRENT_DATE - INTERVAL '1 day';
    
    LOOP
        -- Check if habit was completed on this date
        SELECT EXISTS(
            SELECT 1 FROM habit_completions 
            WHERE habit_completions.habit_id = calculate_current_streak.habit_id 
            AND completed_date = check_date
        ) INTO completion_exists;
        
        -- If not completed, break the streak
        IF NOT completion_exists THEN
            EXIT;
        END IF;
        
        -- If completed, increment streak and check previous day
        current_streak := current_streak + 1;
        check_date := check_date - INTERVAL '1 day';
        
        -- Safety check to prevent infinite loops (max 365 days)
        IF current_streak >= 365 THEN
            EXIT;
        END IF;
    END LOOP;
    
    RETURN current_streak;
END;
$$;

-- Function to get user statistics
CREATE OR REPLACE FUNCTION get_user_statistics(user_id UUID)
RETURNS JSON
LANGUAGE plpgsql
SECURITY DEFINER
AS $$
DECLARE
    result JSON;
BEGIN
    SELECT json_build_object(
        'total_habits', (
            SELECT COUNT(*) 
            FROM habits 
            WHERE habits.user_id = get_user_statistics.user_id 
            AND is_active = true
        ),
        'total_completions', (
            SELECT COUNT(*) 
            FROM habit_completions 
            WHERE habit_completions.user_id = get_user_statistics.user_id
        ),
        'total_points', (
            SELECT COALESCE(points, 0) 
            FROM users 
            WHERE id = get_user_statistics.user_id
        ),
        'completions_this_week', (
            SELECT COUNT(*) 
            FROM habit_completions 
            WHERE habit_completions.user_id = get_user_statistics.user_id
            AND completed_date >= CURRENT_DATE - INTERVAL '7 days'
        ),
        'longest_streak', (
            SELECT COALESCE(MAX(streak_count), 0)
            FROM habit_completions
            WHERE habit_completions.user_id = get_user_statistics.user_id
        )
    ) INTO result;
    
    RETURN result;
END;
$$;

-- Add RLS policy for the functions
-- These functions are SECURITY DEFINER so they run with the definer's privileges
-- But we should still ensure they can only be called with appropriate user context