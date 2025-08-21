"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.getHabitProgress = exports.completeHabit = exports.deleteHabit = exports.updateHabit = exports.getHabit = exports.getHabits = exports.createHabit = void 0;
const database_1 = require("../config/database");
const errorHandler_1 = require("../middleware/errorHandler");
const shared_1 = require("../types/shared");
const createHabit = async (req, res) => {
    try {
        // Validate request body
        const validatedData = shared_1.HabitCreationSchema.parse(req.body);
        const habitData = {
            user_id: req.user.id,
            name: validatedData.name,
            description: validatedData.description,
            category: validatedData.category,
            frequency_type: validatedData.frequency_type,
            frequency_value: validatedData.frequency_value,
            frequency_unit: validatedData.frequency_unit,
            is_public: validatedData.is_public || false,
            reminder_time: validatedData.reminder_time,
            created_at: new Date().toISOString(),
            updated_at: new Date().toISOString(),
        };
        const { data: habit, error } = await database_1.supabase
            .from('habits')
            .insert(habitData)
            .select()
            .single();
        if (error) {
            throw (0, errorHandler_1.createError)('Failed to create habit', 500);
        }
        res.status(201).json({
            success: true,
            data: habit,
            message: 'Habit created successfully',
        });
    }
    catch (error) {
        throw error;
    }
};
exports.createHabit = createHabit;
const getHabits = async (req, res) => {
    try {
        const { data: habits, error } = await database_1.supabase
            .from('habits')
            .select(`
        *,
        habit_completions (
          id,
          completed_date,
          points_earned,
          streak_count
        )
      `)
            .eq('user_id', req.user.id)
            .eq('is_active', true)
            .order('created_at', { ascending: false });
        if (error) {
            throw (0, errorHandler_1.createError)('Failed to fetch habits', 500);
        }
        res.json({
            success: true,
            data: habits,
        });
    }
    catch (error) {
        throw error;
    }
};
exports.getHabits = getHabits;
const getHabit = async (req, res) => {
    try {
        const habitId = req.params.id;
        const { data: habit, error } = await database_1.supabase
            .from('habits')
            .select(`
        *,
        habit_completions (
          id,
          completed_date,
          points_earned,
          streak_count,
          notes
        )
      `)
            .eq('id', habitId)
            .eq('user_id', req.user.id)
            .single();
        if (error || !habit) {
            throw (0, errorHandler_1.createError)('Habit not found', 404);
        }
        res.json({
            success: true,
            data: habit,
        });
    }
    catch (error) {
        throw error;
    }
};
exports.getHabit = getHabit;
const updateHabit = async (req, res) => {
    try {
        const habitId = req.params.id;
        const updateData = req.body;
        // Validate that the habit belongs to the user
        const { data: existingHabit, error: fetchError } = await database_1.supabase
            .from('habits')
            .select('id')
            .eq('id', habitId)
            .eq('user_id', req.user.id)
            .single();
        if (fetchError || !existingHabit) {
            throw (0, errorHandler_1.createError)('Habit not found', 404);
        }
        const { data: habit, error } = await database_1.supabase
            .from('habits')
            .update({
            ...updateData,
            updated_at: new Date().toISOString(),
        })
            .eq('id', habitId)
            .eq('user_id', req.user.id)
            .select()
            .single();
        if (error) {
            throw (0, errorHandler_1.createError)('Failed to update habit', 500);
        }
        res.json({
            success: true,
            data: habit,
            message: 'Habit updated successfully',
        });
    }
    catch (error) {
        throw error;
    }
};
exports.updateHabit = updateHabit;
const deleteHabit = async (req, res) => {
    try {
        const habitId = req.params.id;
        // Soft delete by setting is_active to false
        const { data: habit, error } = await database_1.supabase
            .from('habits')
            .update({
            is_active: false,
            updated_at: new Date().toISOString(),
        })
            .eq('id', habitId)
            .eq('user_id', req.user.id)
            .select()
            .single();
        if (error || !habit) {
            throw (0, errorHandler_1.createError)('Habit not found', 404);
        }
        res.json({
            success: true,
            message: 'Habit deleted successfully',
        });
    }
    catch (error) {
        throw error;
    }
};
exports.deleteHabit = deleteHabit;
const completeHabit = async (req, res) => {
    try {
        const habitId = req.params.id;
        const validatedData = shared_1.HabitCompletionRequestSchema.parse(req.body);
        // Check if habit exists and belongs to user
        const { data: habit, error: habitError } = await database_1.supabase
            .from('habits')
            .select('id, base_points, difficulty_level')
            .eq('id', habitId)
            .eq('user_id', req.user.id)
            .eq('is_active', true)
            .single();
        if (habitError || !habit) {
            throw (0, errorHandler_1.createError)('Habit not found', 404);
        }
        // Check if already completed for this date
        const { data: existingCompletion } = await database_1.supabase
            .from('habit_completions')
            .select('id')
            .eq('habit_id', habitId)
            .eq('completed_date', validatedData.completed_date)
            .single();
        if (existingCompletion) {
            throw (0, errorHandler_1.createError)('Habit already completed for this date', 409);
        }
        // Calculate points (simplified calculation for now)
        const difficultyMultiplier = {
            easy: 1.0,
            medium: 1.2,
            hard: 1.5,
        };
        const pointsEarned = Math.round(habit.base_points * (difficultyMultiplier[habit.difficulty_level] || 1.0));
        // Calculate current streak (simplified - just increment for now)
        const { data: lastCompletion } = await database_1.supabase
            .from('habit_completions')
            .select('streak_count, completed_date')
            .eq('habit_id', habitId)
            .order('completed_date', { ascending: false })
            .limit(1)
            .single();
        const yesterday = new Date(validatedData.completed_date);
        yesterday.setDate(yesterday.getDate() - 1);
        let streakCount = 1;
        if (lastCompletion && lastCompletion.completed_date === yesterday.toISOString().split('T')[0]) {
            streakCount = lastCompletion.streak_count + 1;
        }
        // Create completion record
        const { data: completion, error: completionError } = await database_1.supabase
            .from('habit_completions')
            .insert({
            habit_id: habitId,
            user_id: req.user.id,
            completed_date: validatedData.completed_date,
            notes: validatedData.notes,
            points_earned: pointsEarned,
            streak_count: streakCount,
        })
            .select()
            .single();
        if (completionError) {
            throw (0, errorHandler_1.createError)('Failed to record habit completion', 500);
        }
        // Update user points
        const { error: pointsError } = await database_1.supabase.rpc('increment_user_points', {
            user_id: req.user.id,
            points_to_add: pointsEarned,
        });
        if (pointsError) {
            console.error('Failed to update user points:', pointsError);
            // Don't fail the request if points update fails
        }
        res.status(201).json({
            success: true,
            data: completion,
            message: `Habit completed! You earned ${pointsEarned} points.`,
        });
    }
    catch (error) {
        throw error;
    }
};
exports.completeHabit = completeHabit;
const getHabitProgress = async (req, res) => {
    try {
        const habitId = req.params.id;
        const { start_date, end_date } = req.query;
        // Validate habit ownership
        const { data: habit, error: habitError } = await database_1.supabase
            .from('habits')
            .select('id, name')
            .eq('id', habitId)
            .eq('user_id', req.user.id)
            .single();
        if (habitError || !habit) {
            throw (0, errorHandler_1.createError)('Habit not found', 404);
        }
        // Get completions for the date range
        let query = database_1.supabase
            .from('habit_completions')
            .select('*')
            .eq('habit_id', habitId)
            .order('completed_date', { ascending: true });
        if (start_date) {
            query = query.gte('completed_date', start_date);
        }
        if (end_date) {
            query = query.lte('completed_date', end_date);
        }
        const { data: completions, error } = await query;
        if (error) {
            throw (0, errorHandler_1.createError)('Failed to fetch habit progress', 500);
        }
        // Calculate statistics
        const totalCompletions = completions.length;
        const totalPoints = completions.reduce((sum, c) => sum + c.points_earned, 0);
        const currentStreak = completions[completions.length - 1]?.streak_count || 0;
        const longestStreak = Math.max(...completions.map(c => c.streak_count), 0);
        res.json({
            success: true,
            data: {
                habit: habit,
                completions: completions,
                statistics: {
                    total_completions: totalCompletions,
                    total_points: totalPoints,
                    current_streak: currentStreak,
                    longest_streak: longestStreak,
                },
            },
        });
    }
    catch (error) {
        throw error;
    }
};
exports.getHabitProgress = getHabitProgress;
