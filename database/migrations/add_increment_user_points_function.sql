-- Migration: Add increment_user_points function
-- Date: 2025-08-21
-- Description: Adds the missing increment_user_points function needed by the backend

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