import { z } from 'zod';
export declare const UserSchema: z.ZodObject<{
    id: z.ZodString;
    email: z.ZodString;
    username: z.ZodString;
    display_name: z.ZodString;
    avatar_url: z.ZodOptional<z.ZodString>;
    bio: z.ZodOptional<z.ZodString>;
    country: z.ZodOptional<z.ZodString>;
    state: z.ZodOptional<z.ZodString>;
    city: z.ZodOptional<z.ZodString>;
    points: z.ZodDefault<z.ZodNumber>;
    privacy_settings: z.ZodDefault<z.ZodObject<{
        habits_public: z.ZodDefault<z.ZodBoolean>;
        profile_public: z.ZodDefault<z.ZodBoolean>;
    }, "strip", z.ZodTypeAny, {
        habits_public: boolean;
        profile_public: boolean;
    }, {
        habits_public?: boolean | undefined;
        profile_public?: boolean | undefined;
    }>>;
    matching_preferences: z.ZodDefault<z.ZodObject<{
        enabled: z.ZodDefault<z.ZodBoolean>;
        max_distance: z.ZodDefault<z.ZodEnum<["city", "state", "country"]>>;
        categories: z.ZodDefault<z.ZodArray<z.ZodString, "many">>;
    }, "strip", z.ZodTypeAny, {
        enabled: boolean;
        max_distance: "country" | "state" | "city";
        categories: string[];
    }, {
        enabled?: boolean | undefined;
        max_distance?: "country" | "state" | "city" | undefined;
        categories?: string[] | undefined;
    }>>;
    notification_settings: z.ZodDefault<z.ZodObject<{
        reminders: z.ZodDefault<z.ZodBoolean>;
        social: z.ZodDefault<z.ZodBoolean>;
        achievements: z.ZodDefault<z.ZodBoolean>;
    }, "strip", z.ZodTypeAny, {
        reminders: boolean;
        social: boolean;
        achievements: boolean;
    }, {
        reminders?: boolean | undefined;
        social?: boolean | undefined;
        achievements?: boolean | undefined;
    }>>;
    created_at: z.ZodDate;
    updated_at: z.ZodDate;
}, "strip", z.ZodTypeAny, {
    id: string;
    email: string;
    username: string;
    display_name: string;
    points: number;
    privacy_settings: {
        habits_public: boolean;
        profile_public: boolean;
    };
    matching_preferences: {
        enabled: boolean;
        max_distance: "country" | "state" | "city";
        categories: string[];
    };
    notification_settings: {
        reminders: boolean;
        social: boolean;
        achievements: boolean;
    };
    created_at: Date;
    updated_at: Date;
    avatar_url?: string | undefined;
    bio?: string | undefined;
    country?: string | undefined;
    state?: string | undefined;
    city?: string | undefined;
}, {
    id: string;
    email: string;
    username: string;
    display_name: string;
    created_at: Date;
    updated_at: Date;
    avatar_url?: string | undefined;
    bio?: string | undefined;
    country?: string | undefined;
    state?: string | undefined;
    city?: string | undefined;
    points?: number | undefined;
    privacy_settings?: {
        habits_public?: boolean | undefined;
        profile_public?: boolean | undefined;
    } | undefined;
    matching_preferences?: {
        enabled?: boolean | undefined;
        max_distance?: "country" | "state" | "city" | undefined;
        categories?: string[] | undefined;
    } | undefined;
    notification_settings?: {
        reminders?: boolean | undefined;
        social?: boolean | undefined;
        achievements?: boolean | undefined;
    } | undefined;
}>;
export type User = z.infer<typeof UserSchema>;
export declare const HabitCategorySchema: z.ZodEnum<["fitness", "wellness", "productivity", "learning", "social", "other"]>;
export type HabitCategory = z.infer<typeof HabitCategorySchema>;
export declare const FrequencyTypeSchema: z.ZodEnum<["daily", "weekly", "custom"]>;
export type FrequencyType = z.infer<typeof FrequencyTypeSchema>;
export declare const DifficultyLevelSchema: z.ZodEnum<["easy", "medium", "hard"]>;
export type DifficultyLevel = z.infer<typeof DifficultyLevelSchema>;
export declare const HabitSchema: z.ZodObject<{
    id: z.ZodString;
    user_id: z.ZodString;
    name: z.ZodString;
    description: z.ZodOptional<z.ZodString>;
    category: z.ZodEnum<["fitness", "wellness", "productivity", "learning", "social", "other"]>;
    frequency_type: z.ZodEnum<["daily", "weekly", "custom"]>;
    frequency_value: z.ZodDefault<z.ZodNumber>;
    frequency_unit: z.ZodOptional<z.ZodEnum<["days", "weeks"]>>;
    difficulty_level: z.ZodDefault<z.ZodEnum<["easy", "medium", "hard"]>>;
    base_points: z.ZodDefault<z.ZodNumber>;
    is_public: z.ZodDefault<z.ZodBoolean>;
    is_active: z.ZodDefault<z.ZodBoolean>;
    reminder_time: z.ZodOptional<z.ZodString>;
    created_at: z.ZodDate;
    updated_at: z.ZodDate;
}, "strip", z.ZodTypeAny, {
    id: string;
    created_at: Date;
    updated_at: Date;
    user_id: string;
    name: string;
    category: "social" | "fitness" | "wellness" | "productivity" | "learning" | "other";
    frequency_type: "daily" | "weekly" | "custom";
    frequency_value: number;
    difficulty_level: "easy" | "medium" | "hard";
    base_points: number;
    is_public: boolean;
    is_active: boolean;
    description?: string | undefined;
    frequency_unit?: "days" | "weeks" | undefined;
    reminder_time?: string | undefined;
}, {
    id: string;
    created_at: Date;
    updated_at: Date;
    user_id: string;
    name: string;
    category: "social" | "fitness" | "wellness" | "productivity" | "learning" | "other";
    frequency_type: "daily" | "weekly" | "custom";
    description?: string | undefined;
    frequency_value?: number | undefined;
    frequency_unit?: "days" | "weeks" | undefined;
    difficulty_level?: "easy" | "medium" | "hard" | undefined;
    base_points?: number | undefined;
    is_public?: boolean | undefined;
    is_active?: boolean | undefined;
    reminder_time?: string | undefined;
}>;
export type Habit = z.infer<typeof HabitSchema>;
export declare const HabitCompletionSchema: z.ZodObject<{
    id: z.ZodString;
    habit_id: z.ZodString;
    user_id: z.ZodString;
    completed_date: z.ZodDate;
    completed_at: z.ZodDate;
    notes: z.ZodOptional<z.ZodString>;
    points_earned: z.ZodNumber;
    streak_count: z.ZodDefault<z.ZodNumber>;
}, "strip", z.ZodTypeAny, {
    id: string;
    user_id: string;
    habit_id: string;
    completed_date: Date;
    completed_at: Date;
    points_earned: number;
    streak_count: number;
    notes?: string | undefined;
}, {
    id: string;
    user_id: string;
    habit_id: string;
    completed_date: Date;
    completed_at: Date;
    points_earned: number;
    notes?: string | undefined;
    streak_count?: number | undefined;
}>;
export type HabitCompletion = z.infer<typeof HabitCompletionSchema>;
export declare const ConnectionStatusSchema: z.ZodEnum<["pending", "accepted", "declined", "blocked"]>;
export type ConnectionStatus = z.infer<typeof ConnectionStatusSchema>;
export declare const UserConnectionSchema: z.ZodObject<{
    id: z.ZodString;
    requester_id: z.ZodString;
    receiver_id: z.ZodString;
    status: z.ZodDefault<z.ZodEnum<["pending", "accepted", "declined", "blocked"]>>;
    shared_habits: z.ZodArray<z.ZodString, "many">;
    created_at: z.ZodDate;
    updated_at: z.ZodDate;
}, "strip", z.ZodTypeAny, {
    id: string;
    status: "pending" | "accepted" | "declined" | "blocked";
    created_at: Date;
    updated_at: Date;
    requester_id: string;
    receiver_id: string;
    shared_habits: string[];
}, {
    id: string;
    created_at: Date;
    updated_at: Date;
    requester_id: string;
    receiver_id: string;
    shared_habits: string[];
    status?: "pending" | "accepted" | "declined" | "blocked" | undefined;
}>;
export type UserConnection = z.infer<typeof UserConnectionSchema>;
export declare const GroupSchema: z.ZodObject<{
    id: z.ZodString;
    name: z.ZodString;
    description: z.ZodOptional<z.ZodString>;
    category: z.ZodEnum<["fitness", "wellness", "productivity", "learning", "social", "other"]>;
    creator_id: z.ZodOptional<z.ZodString>;
    is_auto_generated: z.ZodDefault<z.ZodBoolean>;
    member_count: z.ZodDefault<z.ZodNumber>;
    privacy_level: z.ZodDefault<z.ZodEnum<["public", "private"]>>;
    created_at: z.ZodDate;
    updated_at: z.ZodDate;
}, "strip", z.ZodTypeAny, {
    id: string;
    created_at: Date;
    updated_at: Date;
    name: string;
    category: "social" | "fitness" | "wellness" | "productivity" | "learning" | "other";
    is_auto_generated: boolean;
    member_count: number;
    privacy_level: "public" | "private";
    description?: string | undefined;
    creator_id?: string | undefined;
}, {
    id: string;
    created_at: Date;
    updated_at: Date;
    name: string;
    category: "social" | "fitness" | "wellness" | "productivity" | "learning" | "other";
    description?: string | undefined;
    creator_id?: string | undefined;
    is_auto_generated?: boolean | undefined;
    member_count?: number | undefined;
    privacy_level?: "public" | "private" | undefined;
}>;
export type Group = z.infer<typeof GroupSchema>;
export declare const UserRegistrationSchema: z.ZodObject<{
    email: z.ZodString;
    username: z.ZodString;
    display_name: z.ZodString;
    password: z.ZodString;
    bio: z.ZodOptional<z.ZodString>;
    country: z.ZodOptional<z.ZodString>;
    state: z.ZodOptional<z.ZodString>;
    city: z.ZodOptional<z.ZodString>;
}, "strip", z.ZodTypeAny, {
    email: string;
    username: string;
    display_name: string;
    password: string;
    bio?: string | undefined;
    country?: string | undefined;
    state?: string | undefined;
    city?: string | undefined;
}, {
    email: string;
    username: string;
    display_name: string;
    password: string;
    bio?: string | undefined;
    country?: string | undefined;
    state?: string | undefined;
    city?: string | undefined;
}>;
export type UserRegistrationRequest = z.infer<typeof UserRegistrationSchema>;
export declare const HabitCreationSchema: z.ZodObject<{
    name: z.ZodString;
    description: z.ZodOptional<z.ZodString>;
    category: z.ZodEnum<["fitness", "wellness", "productivity", "learning", "social", "other"]>;
    frequency_type: z.ZodEnum<["daily", "weekly", "custom"]>;
    frequency_value: z.ZodOptional<z.ZodNumber>;
    frequency_unit: z.ZodOptional<z.ZodEnum<["days", "weeks"]>>;
    is_public: z.ZodOptional<z.ZodBoolean>;
    reminder_time: z.ZodOptional<z.ZodString>;
}, "strip", z.ZodTypeAny, {
    name: string;
    category: "social" | "fitness" | "wellness" | "productivity" | "learning" | "other";
    frequency_type: "daily" | "weekly" | "custom";
    description?: string | undefined;
    frequency_value?: number | undefined;
    frequency_unit?: "days" | "weeks" | undefined;
    is_public?: boolean | undefined;
    reminder_time?: string | undefined;
}, {
    name: string;
    category: "social" | "fitness" | "wellness" | "productivity" | "learning" | "other";
    frequency_type: "daily" | "weekly" | "custom";
    description?: string | undefined;
    frequency_value?: number | undefined;
    frequency_unit?: "days" | "weeks" | undefined;
    is_public?: boolean | undefined;
    reminder_time?: string | undefined;
}>;
export type HabitCreationRequest = z.infer<typeof HabitCreationSchema>;
export declare const HabitCompletionRequestSchema: z.ZodObject<{
    habit_id: z.ZodString;
    completed_date: z.ZodString;
    notes: z.ZodOptional<z.ZodString>;
}, "strip", z.ZodTypeAny, {
    habit_id: string;
    completed_date: string;
    notes?: string | undefined;
}, {
    habit_id: string;
    completed_date: string;
    notes?: string | undefined;
}>;
export type HabitCompletionRequest = z.infer<typeof HabitCompletionRequestSchema>;
export declare const ProgressSummarySchema: z.ZodObject<{
    total_points: z.ZodNumber;
    habits_summary: z.ZodArray<z.ZodObject<{
        habit_id: z.ZodString;
        name: z.ZodString;
        current_streak: z.ZodNumber;
        longest_streak: z.ZodNumber;
        completion_rate: z.ZodNumber;
        total_completions: z.ZodNumber;
    }, "strip", z.ZodTypeAny, {
        name: string;
        habit_id: string;
        current_streak: number;
        longest_streak: number;
        completion_rate: number;
        total_completions: number;
    }, {
        name: string;
        habit_id: string;
        current_streak: number;
        longest_streak: number;
        completion_rate: number;
        total_completions: number;
    }>, "many">;
    daily_progress: z.ZodArray<z.ZodObject<{
        date: z.ZodString;
        completed_habits: z.ZodNumber;
        total_habits: z.ZodNumber;
        points_earned: z.ZodNumber;
    }, "strip", z.ZodTypeAny, {
        points_earned: number;
        date: string;
        completed_habits: number;
        total_habits: number;
    }, {
        points_earned: number;
        date: string;
        completed_habits: number;
        total_habits: number;
    }>, "many">;
    insights: z.ZodArray<z.ZodString, "many">;
}, "strip", z.ZodTypeAny, {
    total_points: number;
    habits_summary: {
        name: string;
        habit_id: string;
        current_streak: number;
        longest_streak: number;
        completion_rate: number;
        total_completions: number;
    }[];
    daily_progress: {
        points_earned: number;
        date: string;
        completed_habits: number;
        total_habits: number;
    }[];
    insights: string[];
}, {
    total_points: number;
    habits_summary: {
        name: string;
        habit_id: string;
        current_streak: number;
        longest_streak: number;
        completion_rate: number;
        total_completions: number;
    }[];
    daily_progress: {
        points_earned: number;
        date: string;
        completed_habits: number;
        total_habits: number;
    }[];
    insights: string[];
}>;
export type ProgressSummary = z.infer<typeof ProgressSummarySchema>;
export declare const ApiErrorSchema: z.ZodObject<{
    error: z.ZodString;
    message: z.ZodString;
    details: z.ZodOptional<z.ZodAny>;
}, "strip", z.ZodTypeAny, {
    message: string;
    error: string;
    details?: any;
}, {
    message: string;
    error: string;
    details?: any;
}>;
export type ApiError = z.infer<typeof ApiErrorSchema>;
export declare const ApiSuccessSchema: z.ZodObject<{
    success: z.ZodBoolean;
    data: z.ZodAny;
    message: z.ZodOptional<z.ZodString>;
}, "strip", z.ZodTypeAny, {
    success: boolean;
    message?: string | undefined;
    data?: any;
}, {
    success: boolean;
    message?: string | undefined;
    data?: any;
}>;
export type ApiSuccess = z.infer<typeof ApiSuccessSchema>;
export declare const LoginRequestSchema: z.ZodObject<{
    email: z.ZodString;
    password: z.ZodString;
}, "strip", z.ZodTypeAny, {
    email: string;
    password: string;
}, {
    email: string;
    password: string;
}>;
export type LoginRequest = z.infer<typeof LoginRequestSchema>;
export declare const AuthResponseSchema: z.ZodObject<{
    user: z.ZodObject<{
        id: z.ZodString;
        email: z.ZodString;
        username: z.ZodString;
        display_name: z.ZodString;
        avatar_url: z.ZodOptional<z.ZodString>;
        bio: z.ZodOptional<z.ZodString>;
        country: z.ZodOptional<z.ZodString>;
        state: z.ZodOptional<z.ZodString>;
        city: z.ZodOptional<z.ZodString>;
        points: z.ZodDefault<z.ZodNumber>;
        privacy_settings: z.ZodDefault<z.ZodObject<{
            habits_public: z.ZodDefault<z.ZodBoolean>;
            profile_public: z.ZodDefault<z.ZodBoolean>;
        }, "strip", z.ZodTypeAny, {
            habits_public: boolean;
            profile_public: boolean;
        }, {
            habits_public?: boolean | undefined;
            profile_public?: boolean | undefined;
        }>>;
        matching_preferences: z.ZodDefault<z.ZodObject<{
            enabled: z.ZodDefault<z.ZodBoolean>;
            max_distance: z.ZodDefault<z.ZodEnum<["city", "state", "country"]>>;
            categories: z.ZodDefault<z.ZodArray<z.ZodString, "many">>;
        }, "strip", z.ZodTypeAny, {
            enabled: boolean;
            max_distance: "country" | "state" | "city";
            categories: string[];
        }, {
            enabled?: boolean | undefined;
            max_distance?: "country" | "state" | "city" | undefined;
            categories?: string[] | undefined;
        }>>;
        notification_settings: z.ZodDefault<z.ZodObject<{
            reminders: z.ZodDefault<z.ZodBoolean>;
            social: z.ZodDefault<z.ZodBoolean>;
            achievements: z.ZodDefault<z.ZodBoolean>;
        }, "strip", z.ZodTypeAny, {
            reminders: boolean;
            social: boolean;
            achievements: boolean;
        }, {
            reminders?: boolean | undefined;
            social?: boolean | undefined;
            achievements?: boolean | undefined;
        }>>;
        created_at: z.ZodDate;
        updated_at: z.ZodDate;
    }, "strip", z.ZodTypeAny, {
        id: string;
        email: string;
        username: string;
        display_name: string;
        points: number;
        privacy_settings: {
            habits_public: boolean;
            profile_public: boolean;
        };
        matching_preferences: {
            enabled: boolean;
            max_distance: "country" | "state" | "city";
            categories: string[];
        };
        notification_settings: {
            reminders: boolean;
            social: boolean;
            achievements: boolean;
        };
        created_at: Date;
        updated_at: Date;
        avatar_url?: string | undefined;
        bio?: string | undefined;
        country?: string | undefined;
        state?: string | undefined;
        city?: string | undefined;
    }, {
        id: string;
        email: string;
        username: string;
        display_name: string;
        created_at: Date;
        updated_at: Date;
        avatar_url?: string | undefined;
        bio?: string | undefined;
        country?: string | undefined;
        state?: string | undefined;
        city?: string | undefined;
        points?: number | undefined;
        privacy_settings?: {
            habits_public?: boolean | undefined;
            profile_public?: boolean | undefined;
        } | undefined;
        matching_preferences?: {
            enabled?: boolean | undefined;
            max_distance?: "country" | "state" | "city" | undefined;
            categories?: string[] | undefined;
        } | undefined;
        notification_settings?: {
            reminders?: boolean | undefined;
            social?: boolean | undefined;
            achievements?: boolean | undefined;
        } | undefined;
    }>;
    token: z.ZodString;
    refresh_token: z.ZodString;
}, "strip", z.ZodTypeAny, {
    user: {
        id: string;
        email: string;
        username: string;
        display_name: string;
        points: number;
        privacy_settings: {
            habits_public: boolean;
            profile_public: boolean;
        };
        matching_preferences: {
            enabled: boolean;
            max_distance: "country" | "state" | "city";
            categories: string[];
        };
        notification_settings: {
            reminders: boolean;
            social: boolean;
            achievements: boolean;
        };
        created_at: Date;
        updated_at: Date;
        avatar_url?: string | undefined;
        bio?: string | undefined;
        country?: string | undefined;
        state?: string | undefined;
        city?: string | undefined;
    };
    token: string;
    refresh_token: string;
}, {
    user: {
        id: string;
        email: string;
        username: string;
        display_name: string;
        created_at: Date;
        updated_at: Date;
        avatar_url?: string | undefined;
        bio?: string | undefined;
        country?: string | undefined;
        state?: string | undefined;
        city?: string | undefined;
        points?: number | undefined;
        privacy_settings?: {
            habits_public?: boolean | undefined;
            profile_public?: boolean | undefined;
        } | undefined;
        matching_preferences?: {
            enabled?: boolean | undefined;
            max_distance?: "country" | "state" | "city" | undefined;
            categories?: string[] | undefined;
        } | undefined;
        notification_settings?: {
            reminders?: boolean | undefined;
            social?: boolean | undefined;
            achievements?: boolean | undefined;
        } | undefined;
    };
    token: string;
    refresh_token: string;
}>;
export type AuthResponse = z.infer<typeof AuthResponseSchema>;
export type CreateHabitData = Omit<Habit, 'id' | 'user_id' | 'created_at' | 'updated_at'>;
export type UpdateHabitData = Partial<CreateHabitData>;
export type CreateUserData = Omit<User, 'id' | 'points' | 'created_at' | 'updated_at'>;
export type UpdateUserData = Partial<CreateUserData>;
