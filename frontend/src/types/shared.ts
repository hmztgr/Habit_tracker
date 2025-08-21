import { z } from 'zod';

// User types
export const UserSchema = z.object({
  id: z.string().uuid(),
  email: z.string().email(),
  username: z.string().min(3).max(50),
  display_name: z.string().min(1).max(100),
  avatar_url: z.string().url().optional(),
  bio: z.string().max(500).optional(),
  country: z.string().optional(),
  state: z.string().optional(),
  city: z.string().optional(),
  points: z.number().default(0),
  privacy_settings: z.object({
    habits_public: z.boolean().default(false),
    profile_public: z.boolean().default(true),
  }).default({}),
  matching_preferences: z.object({
    enabled: z.boolean().default(false),
    max_distance: z.enum(['city', 'state', 'country']).default('city'),
    categories: z.array(z.string()).default([]),
  }).default({}),
  notification_settings: z.object({
    reminders: z.boolean().default(true),
    social: z.boolean().default(true),
    achievements: z.boolean().default(true),
  }).default({}),
  created_at: z.date(),
  updated_at: z.date(),
});

export type User = z.infer<typeof UserSchema>;

// API Request/Response schemas
export const UserRegistrationSchema = z.object({
  email: z.string().email(),
  username: z.string().min(3).max(50),
  display_name: z.string().min(1).max(100),
  password: z.string().min(8),
  bio: z.string().max(500).optional(),
  country: z.string().optional(),
  state: z.string().optional(),
  city: z.string().optional(),
});

export type UserRegistrationRequest = z.infer<typeof UserRegistrationSchema>;

export const LoginRequestSchema = z.object({
  email: z.string().email(),
  password: z.string().min(8),
});

export type LoginRequest = z.infer<typeof LoginRequestSchema>;

export const AuthResponseSchema = z.object({
  user: UserSchema,
  token: z.string(),
  refresh_token: z.string(),
});

export type AuthResponse = z.infer<typeof AuthResponseSchema>;

// API Response types
export const ApiErrorSchema = z.object({
  error: z.string(),
  message: z.string(),
  details: z.any().optional(),
});

export type ApiError = z.infer<typeof ApiErrorSchema>;

export const ApiSuccessSchema = z.object({
  success: z.boolean(),
  data: z.any(),
  message: z.string().optional(),
});

export type ApiSuccess<T = any> = {
  success: boolean;
  data: T;
  message?: string;
};

// Habit types
export const HabitCategorySchema = z.enum(['fitness', 'wellness', 'productivity', 'learning', 'social', 'other']);
export type HabitCategory = z.infer<typeof HabitCategorySchema>;

export const FrequencyTypeSchema = z.enum(['daily', 'weekly', 'custom']);
export type FrequencyType = z.infer<typeof FrequencyTypeSchema>;

export const DifficultyLevelSchema = z.enum(['easy', 'medium', 'hard']);
export type DifficultyLevel = z.infer<typeof DifficultyLevelSchema>;

export const HabitSchema = z.object({
  id: z.string().uuid(),
  user_id: z.string().uuid(),
  name: z.string().min(3).max(200),
  description: z.string().optional(),
  category: HabitCategorySchema,
  frequency_type: FrequencyTypeSchema,
  frequency_value: z.number().default(1),
  frequency_unit: z.enum(['days', 'weeks']).optional(),
  difficulty_level: DifficultyLevelSchema.default('medium'),
  base_points: z.number().default(10),
  is_public: z.boolean().default(false),
  is_active: z.boolean().default(true),
  reminder_time: z.string().optional(),
  created_at: z.date(),
  updated_at: z.date(),
});

export type Habit = z.infer<typeof HabitSchema>;

export const HabitCreationSchema = z.object({
  name: z.string().min(3).max(200),
  description: z.string().optional(),
  category: HabitCategorySchema,
  frequency_type: FrequencyTypeSchema,
  frequency_value: z.number().min(1).optional(),
  frequency_unit: z.enum(['days', 'weeks']).optional(),
  is_public: z.boolean().optional(),
  reminder_time: z.string().optional(),
});

export type HabitCreationRequest = z.infer<typeof HabitCreationSchema>;

export const HabitCompletionRequestSchema = z.object({
  habit_id: z.string().uuid(),
  completed_date: z.string().regex(/^\d{4}-\d{2}-\d{2}$/),
  notes: z.string().max(1000).optional(),
});

export type HabitCompletionRequest = z.infer<typeof HabitCompletionRequestSchema>;

export const HabitCompletionSchema = z.object({
  id: z.string().uuid(),
  habit_id: z.string().uuid(),
  user_id: z.string().uuid(),
  completed_date: z.string(),
  notes: z.string().optional(),
  points_earned: z.number(),
  streak_count: z.number(),
  created_at: z.date(),
});

export type HabitCompletion = z.infer<typeof HabitCompletionSchema>;