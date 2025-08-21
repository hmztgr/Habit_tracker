"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.AuthResponseSchema = exports.LoginRequestSchema = exports.ApiSuccessSchema = exports.ApiErrorSchema = exports.ProgressSummarySchema = exports.HabitCompletionRequestSchema = exports.HabitCreationSchema = exports.UserRegistrationSchema = exports.GroupSchema = exports.UserConnectionSchema = exports.ConnectionStatusSchema = exports.HabitCompletionSchema = exports.HabitSchema = exports.DifficultyLevelSchema = exports.FrequencyTypeSchema = exports.HabitCategorySchema = exports.UserSchema = void 0;
const zod_1 = require("zod");
// User types
exports.UserSchema = zod_1.z.object({
    id: zod_1.z.string().uuid(),
    email: zod_1.z.string().email(),
    username: zod_1.z.string().min(3).max(50),
    display_name: zod_1.z.string().min(1).max(100),
    avatar_url: zod_1.z.string().url().optional(),
    bio: zod_1.z.string().max(500).optional(),
    country: zod_1.z.string().optional(),
    state: zod_1.z.string().optional(),
    city: zod_1.z.string().optional(),
    points: zod_1.z.number().default(0),
    privacy_settings: zod_1.z.object({
        habits_public: zod_1.z.boolean().default(false),
        profile_public: zod_1.z.boolean().default(true),
    }).default({}),
    matching_preferences: zod_1.z.object({
        enabled: zod_1.z.boolean().default(false),
        max_distance: zod_1.z.enum(['city', 'state', 'country']).default('city'),
        categories: zod_1.z.array(zod_1.z.string()).default([]),
    }).default({}),
    notification_settings: zod_1.z.object({
        reminders: zod_1.z.boolean().default(true),
        social: zod_1.z.boolean().default(true),
        achievements: zod_1.z.boolean().default(true),
    }).default({}),
    created_at: zod_1.z.date(),
    updated_at: zod_1.z.date(),
});
// Habit types
exports.HabitCategorySchema = zod_1.z.enum(['fitness', 'wellness', 'productivity', 'learning', 'social', 'other']);
exports.FrequencyTypeSchema = zod_1.z.enum(['daily', 'weekly', 'custom']);
exports.DifficultyLevelSchema = zod_1.z.enum(['easy', 'medium', 'hard']);
exports.HabitSchema = zod_1.z.object({
    id: zod_1.z.string().uuid(),
    user_id: zod_1.z.string().uuid(),
    name: zod_1.z.string().min(3).max(200),
    description: zod_1.z.string().optional(),
    category: exports.HabitCategorySchema,
    frequency_type: exports.FrequencyTypeSchema,
    frequency_value: zod_1.z.number().default(1),
    frequency_unit: zod_1.z.enum(['days', 'weeks']).optional(),
    difficulty_level: exports.DifficultyLevelSchema.default('medium'),
    base_points: zod_1.z.number().default(10),
    is_public: zod_1.z.boolean().default(false),
    is_active: zod_1.z.boolean().default(true),
    reminder_time: zod_1.z.string().optional(),
    created_at: zod_1.z.date(),
    updated_at: zod_1.z.date(),
});
// Habit completion types
exports.HabitCompletionSchema = zod_1.z.object({
    id: zod_1.z.string().uuid(),
    habit_id: zod_1.z.string().uuid(),
    user_id: zod_1.z.string().uuid(),
    completed_date: zod_1.z.date(),
    completed_at: zod_1.z.date(),
    notes: zod_1.z.string().max(1000).optional(),
    points_earned: zod_1.z.number(),
    streak_count: zod_1.z.number().default(1),
});
// Connection types
exports.ConnectionStatusSchema = zod_1.z.enum(['pending', 'accepted', 'declined', 'blocked']);
exports.UserConnectionSchema = zod_1.z.object({
    id: zod_1.z.string().uuid(),
    requester_id: zod_1.z.string().uuid(),
    receiver_id: zod_1.z.string().uuid(),
    status: exports.ConnectionStatusSchema.default('pending'),
    shared_habits: zod_1.z.array(zod_1.z.string().uuid()),
    created_at: zod_1.z.date(),
    updated_at: zod_1.z.date(),
});
// Group types
exports.GroupSchema = zod_1.z.object({
    id: zod_1.z.string().uuid(),
    name: zod_1.z.string().min(1).max(200),
    description: zod_1.z.string().optional(),
    category: exports.HabitCategorySchema,
    creator_id: zod_1.z.string().uuid().optional(),
    is_auto_generated: zod_1.z.boolean().default(true),
    member_count: zod_1.z.number().default(0),
    privacy_level: zod_1.z.enum(['public', 'private']).default('public'),
    created_at: zod_1.z.date(),
    updated_at: zod_1.z.date(),
});
// API Request/Response schemas
exports.UserRegistrationSchema = zod_1.z.object({
    email: zod_1.z.string().email(),
    username: zod_1.z.string().min(3).max(50),
    display_name: zod_1.z.string().min(1).max(100),
    password: zod_1.z.string().min(8),
    bio: zod_1.z.string().max(500).optional(),
    country: zod_1.z.string().optional(),
    state: zod_1.z.string().optional(),
    city: zod_1.z.string().optional(),
});
exports.HabitCreationSchema = zod_1.z.object({
    name: zod_1.z.string().min(3).max(200),
    description: zod_1.z.string().optional(),
    category: exports.HabitCategorySchema,
    frequency_type: exports.FrequencyTypeSchema,
    frequency_value: zod_1.z.number().min(1).optional(),
    frequency_unit: zod_1.z.enum(['days', 'weeks']).optional(),
    is_public: zod_1.z.boolean().optional(),
    reminder_time: zod_1.z.string().optional(),
});
exports.HabitCompletionRequestSchema = zod_1.z.object({
    habit_id: zod_1.z.string().uuid(),
    completed_date: zod_1.z.string().regex(/^\d{4}-\d{2}-\d{2}$/),
    notes: zod_1.z.string().max(1000).optional(),
});
// Progress and analytics types
exports.ProgressSummarySchema = zod_1.z.object({
    total_points: zod_1.z.number(),
    habits_summary: zod_1.z.array(zod_1.z.object({
        habit_id: zod_1.z.string().uuid(),
        name: zod_1.z.string(),
        current_streak: zod_1.z.number(),
        longest_streak: zod_1.z.number(),
        completion_rate: zod_1.z.number(),
        total_completions: zod_1.z.number(),
    })),
    daily_progress: zod_1.z.array(zod_1.z.object({
        date: zod_1.z.string(),
        completed_habits: zod_1.z.number(),
        total_habits: zod_1.z.number(),
        points_earned: zod_1.z.number(),
    })),
    insights: zod_1.z.array(zod_1.z.string()),
});
// API Response types
exports.ApiErrorSchema = zod_1.z.object({
    error: zod_1.z.string(),
    message: zod_1.z.string(),
    details: zod_1.z.any().optional(),
});
exports.ApiSuccessSchema = zod_1.z.object({
    success: zod_1.z.boolean(),
    data: zod_1.z.any(),
    message: zod_1.z.string().optional(),
});
// Authentication types
exports.LoginRequestSchema = zod_1.z.object({
    email: zod_1.z.string().email(),
    password: zod_1.z.string().min(8),
});
exports.AuthResponseSchema = zod_1.z.object({
    user: exports.UserSchema,
    token: zod_1.z.string(),
    refresh_token: zod_1.z.string(),
});
// Schemas are already exported above with their definitions
