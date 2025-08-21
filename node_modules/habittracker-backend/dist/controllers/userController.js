"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.exportUserData = exports.getUserAnalytics = exports.getUserProgress = exports.deleteCurrentUser = exports.updateCurrentUser = exports.getCurrentUser = void 0;
const database_1 = require("../config/database");
const errorHandler_1 = require("../middleware/errorHandler");
const getCurrentUser = async (req, res) => {
    try {
        const { data: user, error } = await database_1.supabase
            .from('users')
            .select('*')
            .eq('id', req.user.id)
            .single();
        if (error || !user) {
            throw (0, errorHandler_1.createError)('User not found', 404);
        }
        res.json({
            success: true,
            data: user,
        });
    }
    catch (error) {
        throw error;
    }
};
exports.getCurrentUser = getCurrentUser;
const updateCurrentUser = async (req, res) => {
    try {
        const updateData = req.body;
        // Remove sensitive fields that shouldn't be updated via this endpoint
        delete updateData.id;
        delete updateData.email;
        delete updateData.points;
        delete updateData.created_at;
        const { data: user, error } = await database_1.supabase
            .from('users')
            .update({
            ...updateData,
            updated_at: new Date().toISOString(),
        })
            .eq('id', req.user.id)
            .select()
            .single();
        if (error) {
            throw (0, errorHandler_1.createError)('Failed to update user profile', 500);
        }
        res.json({
            success: true,
            data: user,
            message: 'Profile updated successfully',
        });
    }
    catch (error) {
        throw error;
    }
};
exports.updateCurrentUser = updateCurrentUser;
const deleteCurrentUser = async (req, res) => {
    try {
        // In a real app, you might want to soft delete or anonymize data
        const { error } = await database_1.supabase
            .from('users')
            .delete()
            .eq('id', req.user.id);
        if (error) {
            throw (0, errorHandler_1.createError)('Failed to delete user account', 500);
        }
        res.json({
            success: true,
            message: 'Account deleted successfully',
        });
    }
    catch (error) {
        throw error;
    }
};
exports.deleteCurrentUser = deleteCurrentUser;
const getUserProgress = async (req, res) => {
    try {
        const { start_date, end_date, habit_id } = req.query;
        // Get user's habits
        let habitsQuery = database_1.supabase
            .from('habits')
            .select('id, name, category, base_points')
            .eq('user_id', req.user.id)
            .eq('is_active', true);
        if (habit_id) {
            habitsQuery = habitsQuery.eq('id', habit_id);
        }
        const { data: habits, error: habitsError } = await habitsQuery;
        if (habitsError) {
            throw (0, errorHandler_1.createError)('Failed to fetch user habits', 500);
        }
        // Get completions for the date range
        let completionsQuery = database_1.supabase
            .from('habit_completions')
            .select(`
        *,
        habits!inner(name, category)
      `)
            .eq('user_id', req.user.id);
        if (start_date) {
            completionsQuery = completionsQuery.gte('completed_date', start_date);
        }
        if (end_date) {
            completionsQuery = completionsQuery.lte('completed_date', end_date);
        }
        if (habit_id) {
            completionsQuery = completionsQuery.eq('habit_id', habit_id);
        }
        const { data: completions, error: completionsError } = await completionsQuery;
        if (completionsError) {
            throw (0, errorHandler_1.createError)('Failed to fetch completion data', 500);
        }
        // Calculate habit summaries
        const habitsSummary = habits.map(habit => {
            const habitCompletions = completions.filter(c => c.habit_id === habit.id);
            const currentStreak = habitCompletions[habitCompletions.length - 1]?.streak_count || 0;
            const longestStreak = Math.max(...habitCompletions.map(c => c.streak_count), 0);
            return {
                habit_id: habit.id,
                name: habit.name,
                current_streak: currentStreak,
                longest_streak: longestStreak,
                completion_rate: habitCompletions.length > 0 ? 1.0 : 0.0, // Simplified calculation
                total_completions: habitCompletions.length,
            };
        });
        // Calculate daily progress
        const dailyProgress = completions.reduce((acc, completion) => {
            const date = completion.completed_date;
            const existingDay = acc.find(d => d.date === date);
            if (existingDay) {
                existingDay.completed_habits += 1;
                existingDay.points_earned += completion.points_earned;
            }
            else {
                acc.push({
                    date: date,
                    completed_habits: 1,
                    total_habits: habits.length,
                    points_earned: completion.points_earned,
                });
            }
            return acc;
        }, []);
        // Get current user for total points
        const { data: user } = await database_1.supabase
            .from('users')
            .select('points')
            .eq('id', req.user.id)
            .single();
        res.json({
            success: true,
            data: {
                total_points: user?.points || 0,
                habits_summary: habitsSummary,
                daily_progress: dailyProgress,
                insights: [
                    "You're doing great! Keep up the good work.",
                    "Consistency is key to building lasting habits.",
                ],
            },
        });
    }
    catch (error) {
        throw error;
    }
};
exports.getUserProgress = getUserProgress;
const getUserAnalytics = async (req, res) => {
    try {
        // This is a placeholder for more advanced analytics
        res.json({
            success: true,
            data: {
                message: 'Advanced analytics coming soon',
            },
        });
    }
    catch (error) {
        throw error;
    }
};
exports.getUserAnalytics = getUserAnalytics;
const exportUserData = async (req, res) => {
    try {
        const { format = 'json' } = req.query;
        // Get all user data
        const { data: user, error: userError } = await database_1.supabase
            .from('users')
            .select('*')
            .eq('id', req.user.id)
            .single();
        const { data: habits, error: habitsError } = await database_1.supabase
            .from('habits')
            .select('*')
            .eq('user_id', req.user.id);
        const { data: completions, error: completionsError } = await database_1.supabase
            .from('habit_completions')
            .select('*')
            .eq('user_id', req.user.id);
        if (userError || habitsError || completionsError) {
            throw (0, errorHandler_1.createError)('Failed to export user data', 500);
        }
        const exportData = {
            user: user,
            habits: habits,
            completions: completions,
            exported_at: new Date().toISOString(),
        };
        if (format === 'csv') {
            // Basic CSV export for completions
            let csv = 'Date,Habit,Points,Streak,Notes\n';
            completions.forEach(completion => {
                const habit = habits.find(h => h.id === completion.habit_id);
                csv += `${completion.completed_date},"${habit?.name || 'Unknown'}",${completion.points_earned},${completion.streak_count},"${completion.notes || ''}"\n`;
            });
            res.setHeader('Content-Type', 'text/csv');
            res.setHeader('Content-Disposition', 'attachment; filename="habittracker-data.csv"');
            res.send(csv);
        }
        else {
            res.setHeader('Content-Type', 'application/json');
            res.setHeader('Content-Disposition', 'attachment; filename="habittracker-data.json"');
            res.json(exportData);
        }
    }
    catch (error) {
        throw error;
    }
};
exports.exportUserData = exportUserData;
