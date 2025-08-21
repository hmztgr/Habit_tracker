# AI-Optimized Product Requirements Document (PRD) - HabitTracker

> **Purpose**: This PRD defines the complete specifications for building a comprehensive habit tracking application with social features and gamification.

---

## 1. METADATA
```yaml
product_name: "HabitTracker"
version: "1.0.0"
created_date: "2025-08-20"
last_updated: "2025-08-20"
priority: "high"
estimated_complexity: "8"
target_completion: "as soon as possible"
ai_model_requirements:
  - context_window_needed: "32k+"
  - specialized_capabilities: ["full-stack development", "database design", "mobile development"]
  - external_tools_required: ["supabase", "vercel", "expo", "electron"]
```

---

## 2. PRODUCT OVERVIEW

### 2.1 Product Definition
```yaml
what:
  description: "A cross-platform habit tracking application with social features, gamification, and intelligent user matching"
  category: "web_app|mobile_app|desktop_app"
  target_users: ["individual_users", "fitness_enthusiasts", "students", "professionals", "wellness_seekers"]
  
why:
  business_problem: "People struggle to stay motivated and consistent with their personal goals and habits"
  success_metrics: ["user_engagement_retention", "user_acquisition", "feature_adoption_usage", "qualitative_feedback"]
  
where:
  deployment_environment: "cloud"
  platforms: ["web", "ios", "android", "desktop"]
```

### 2.2 Core Functionality
```yaml
primary_features:
  - feature_id: "F001"
    name: "Habit Creation and Management"
    description: "Users can create, edit, and delete custom habits with categories and frequencies"
    priority: "must_have"
    user_story: "As a user I want to create custom habits with specific frequencies so that I can track my personal goals"
    acceptance_criteria: 
      - "User can create habit with name, description, category, and frequency"
      - "User can edit existing habits"
      - "User can delete habits with confirmation"
      - "Habits support daily, weekly, and custom frequencies"
    
  - feature_id: "F002"
    name: "Daily Habit Completion Tracking"
    description: "Users can mark habits as complete for each day with optional notes"
    priority: "must_have"
    user_story: "As a user I want to mark my habits as complete each day so that I can track my progress"
    acceptance_criteria:
      - "One-click habit completion marking"
      - "Optional notes when completing habits"
      - "Visual feedback for completed habits"
      - "Undo completion within 24 hours"
      
  - feature_id: "F003"
    name: "Progress Visualization"
    description: "Calendar view and streak counters showing user progress over time"
    priority: "must_have"
    user_story: "As a user I want to see my progress visually so that I stay motivated"
    acceptance_criteria:
      - "Calendar view showing completed/missed days"
      - "Current streak counter for each habit"
      - "Longest streak tracking"
      - "Completion statistics and percentages"
      
secondary_features:
  - feature_id: "F004"
    name: "Social Features and User Matching"
    description: "Users can connect with others tracking similar habits for accountability"
    priority: "should_have"
    dependencies: ["F001", "F002"]
    user_story: "As a user I want to connect with others tracking similar habits so that I have accountability partners"
    acceptance_criteria:
      - "Opt-in matching system based on habits and location"
      - "Automatic group matching for similar habits"
      - "1-on-1 buddy request system with accept/decline"
      - "Privacy controls for habit visibility"
      
  - feature_id: "F005"
    name: "Gamification and Points System"
    description: "Points, streaks, and rewards to motivate consistent habit completion with abuse prevention"
    priority: "must_have"
    dependencies: ["F002"]
    user_story: "As a user I want to earn points and rewards for completing habits so that I stay motivated"
    acceptance_criteria:
      - "Points earned for habit completion with difficulty multipliers"
      - "Diminishing returns system: 100%→50%→25%→12.5% points after every 5 completions"
      - "Minimum 1 point per completion, rounded to nearest integer"
      - "Streak bonuses and multipliers"
      - "Cosmetic rewards (themes, badges, avatars)"
      - "Anti-gaming detection for suspicious completion patterns"
      
  - feature_id: "F006"
    name: "Habit Categories and Templates"
    description: "Pre-defined categories and suggested habit templates"
    priority: "could_have"
    dependencies: ["F001"]
    user_story: "As a user I want habit suggestions and categories so that I can discover new habits to track"
    acceptance_criteria:
      - "Categories: fitness, wellness, productivity, learning, social"
      - "Popular habit templates with descriptions"
      - "Category-based filtering and organization"
      
  - feature_id: "F007"
    name: "Notifications and Reminders"
    description: "Customizable push notifications to remind users about their habits"
    priority: "should_have"
    dependencies: ["F001"]
    user_story: "As a user I want reminders for my habits so that I don't forget to complete them"
    acceptance_criteria:
      - "Customizable reminder times per habit"
      - "Cross-platform push notifications"
      - "Smart reminder scheduling based on completion patterns"
      
  - feature_id: "F008"
    name: "Analytics and Data Export"
    description: "Detailed statistics and ability to export personal data"
    priority: "should_have"
    dependencies: ["F002", "F003"]
    user_story: "As a user I want detailed analytics of my habits and ability to export my data"
    acceptance_criteria:
      - "Monthly and yearly progress reports"
      - "Habit success rate analytics"
      - "Data export in JSON/CSV format"
      - "Trend analysis and insights"

monetization_features:
  - feature_id: "F009"
    name: "Subscription Management System"
    description: "Freemium model with premium subscriptions and billing management"
    priority: "must_have"
    dependencies: ["F001", "F002", "F003"]
    user_story: "As a user I want to upgrade to premium for enhanced features and as a business we need sustainable revenue"
    acceptance_criteria:
      - "Free tier: unlimited habits, 30-day history, basic analytics, cloud sync"
      - "Premium tier: unlimited history, advanced analytics, data export, premium themes"
      - "30-day free trial for premium features"
      - "Stripe integration for secure payment processing"
      - "Subscription management dashboard"
      - "Automatic billing and renewal handling"
      - "Graceful downgrade when subscription expires"

  - feature_id: "F010"
    name: "User Feedback System"
    description: "Comprehensive feedback collection and support system"
    priority: "should_have"
    dependencies: ["F001"]
    user_story: "As a user I want to provide feedback and get support, and as a business we need user insights"
    acceptance_criteria:
      - "In-app feedback form with categorization"
      - "Feature request submission with voting"
      - "Contact support with priority levels (free: 48h, premium: 24h)"
      - "Rating prompts after meaningful milestones"
      - "Anonymous feedback option"
      - "Feedback analytics and trend tracking"

  - feature_id: "F011"
    name: "Points Abuse Prevention System"
    description: "Intelligent systems to prevent point farming while rewarding legitimate use"
    priority: "must_have"
    dependencies: ["F005"]
    user_story: "As a user I want fair point distribution and as a business we need to prevent system gaming"
    acceptance_criteria:
      - "Diminishing returns: 5 habits at 100%, next 5 at 50%, next 5 at 25%, etc."
      - "Suspicious pattern detection (20+ completions in 5 minutes)"
      - "Minimum 1 point per completion with integer rounding"
      - "Daily completion tracking per user"
      - "Points calculation: base_points × difficulty_multiplier × tier_multiplier"
      - "Real-time abuse detection and logging"

  - feature_id: "F012"
    name: "Brand Partnership Integration"
    description: "Platform for wellness brand partnerships and sponsored content"
    priority: "could_have"
    dependencies: ["F006", "F010"]
    user_story: "As a user I want relevant brand suggestions and as a business we need additional revenue streams"
    acceptance_criteria:
      - "Partner with us section in settings"
      - "Sponsored habit templates from wellness brands"
      - "Non-intrusive banner ad placements"
      - "Affiliate link tracking and management"
      - "Partner analytics dashboard"
      - "Content moderation for sponsored material"

  - feature_id: "F013"
    name: "Referral System & Token Economy"
    description: "Token-based referral system separate from habit points to drive user acquisition"
    priority: "should_have"
    dependencies: ["F001", "F009"]
    user_story: "As a user I want to invite friends and earn rewards, and as a business we need cost-effective user acquisition"
    acceptance_criteria:
      - "Token-based reward system separate from habit points"
      - "New user welcome bonus: 10 tokens upon email verification"
      - "Referral qualification: referee must complete same habit 5 times"
      - "Qualified referral reward: 5 tokens for referrer after referee meets threshold"
      - "Premium upgrade referral: 15 tokens for referrer (paid upgrades only, not token upgrades)"
      - "Token redemption: 1 token = 1 day premium OR 15 tokens = 1 month premium"
      - "Anti-abuse measures: one reward per unique email, email verification required"
      - "Referral tracking with unique codes and attribution"
      - "Token balance management and redemption interface"
```

---

## 3. TECHNICAL SPECIFICATIONS

### 3.1 Architecture Requirements
```yaml
system_architecture:
  pattern: "microservices"
  components:
    - name: "web_frontend"
      type: "frontend"
      technology_stack: ["react", "typescript", "tailwind_css", "zustand"]
      responsibilities: ["user_interface", "state_management", "api_calls"]
      
    - name: "mobile_frontend"
      type: "frontend"
      technology_stack: ["react_native", "expo", "typescript"]
      responsibilities: ["mobile_ui", "push_notifications", "offline_sync"]
      
    - name: "desktop_frontend"
      type: "frontend"
      technology_stack: ["electron", "react", "typescript"]
      responsibilities: ["desktop_ui", "system_notifications"]
      
    - name: "backend_api"
      type: "backend"
      technology_stack: ["node_js", "express", "typescript", "prisma"]
      responsibilities: ["api_endpoints", "business_logic", "authentication"]
      
    - name: "database"
      type: "database"
      technology_stack: ["postgresql", "supabase"]
      responsibilities: ["data_storage", "real_time_sync", "authentication"]
      
    - name: "notification_service"
      type: "backend"
      technology_stack: ["expo_push", "web_push_api"]
      responsibilities: ["push_notifications", "reminder_scheduling"]
      
    - name: "payment_service"
      type: "backend"
      technology_stack: ["stripe", "webhook_handlers"]
      responsibilities: ["subscription_management", "billing", "payment_processing"]
      
    - name: "analytics_service"
      type: "backend"
      technology_stack: ["custom_analytics", "data_aggregation"]
      responsibilities: ["user_metrics", "business_intelligence", "abuse_detection"]
      
technology_constraints:
  required_languages: ["typescript", "javascript"]
  required_frameworks: ["react", "react_native", "express", "prisma"]
  forbidden_technologies: []
  existing_systems_to_integrate: ["supabase_auth", "expo_push_notifications"]
```

### 3.2 Data Requirements
```yaml
data_storage:
  databases:
    - type: "sql"
      purpose: "primary_data_storage"
      schema_required: true
      technology: "postgresql"
      
data_flow:
  inputs: ["user_registration", "habit_creation", "completion_tracking", "social_interactions", "payments", "feedback"]
  processing: ["streak_calculation", "points_calculation", "matching_algorithm", "analytics_generation", "abuse_detection", "subscription_management"]
  outputs: ["progress_visualization", "notifications", "social_feeds", "export_data", "billing_invoices", "abuse_alerts"]
  persistence: ["user_data", "habits", "completions", "social_connections", "system_analytics", "subscriptions", "feedback", "abuse_logs"]
```

---

## 4. DATA SCHEMAS

### 4.1 Database Schemas
```sql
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
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Habits table
CREATE TABLE habits (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    user_id UUID REFERENCES users(id) ON DELETE CASCADE,
    name VARCHAR(200) NOT NULL,
    description TEXT,
    category VARCHAR(50) NOT NULL,
    frequency_type VARCHAR(20) NOT NULL, -- 'daily', 'weekly', 'custom'
    frequency_value INTEGER DEFAULT 1, -- for custom frequencies
    frequency_unit VARCHAR(10), -- 'days', 'weeks' for custom
    difficulty_level VARCHAR(20) DEFAULT 'medium', -- 'easy', 'medium', 'hard'
    base_points INTEGER DEFAULT 10,
    is_public BOOLEAN DEFAULT false,
    is_active BOOLEAN DEFAULT true,
    reminder_time TIME,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Habit completions table
CREATE TABLE habit_completions (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    habit_id UUID REFERENCES habits(id) ON DELETE CASCADE,
    user_id UUID REFERENCES users(id) ON DELETE CASCADE,
    completed_date DATE NOT NULL,
    completed_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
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
    status VARCHAR(20) DEFAULT 'pending', -- 'pending', 'accepted', 'declined', 'blocked'
    shared_habits UUID[], -- array of habit IDs they share
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    UNIQUE(requester_id, receiver_id)
);

-- Groups table
CREATE TABLE groups (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    name VARCHAR(200) NOT NULL,
    description TEXT,
    category VARCHAR(50) NOT NULL,
    creator_id UUID REFERENCES users(id) ON DELETE SET NULL,
    is_auto_generated BOOLEAN DEFAULT true,
    member_count INTEGER DEFAULT 0,
    privacy_level VARCHAR(20) DEFAULT 'public', -- 'public', 'private'
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Group memberships
CREATE TABLE group_memberships (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    group_id UUID REFERENCES groups(id) ON DELETE CASCADE,
    user_id UUID REFERENCES users(id) ON DELETE CASCADE,
    role VARCHAR(20) DEFAULT 'member', -- 'member', 'moderator', 'admin'
    joined_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    UNIQUE(group_id, user_id)
);

-- Habit templates
CREATE TABLE habit_templates (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    name VARCHAR(200) NOT NULL,
    description TEXT NOT NULL,
    category VARCHAR(50) NOT NULL,
    suggested_frequency VARCHAR(20) DEFAULT 'daily',
    difficulty_estimate VARCHAR(20) DEFAULT 'medium',
    usage_count INTEGER DEFAULT 0,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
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
    last_calculated TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    UNIQUE(habit_name, category)
);

-- Subscriptions table
CREATE TABLE subscriptions (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    user_id UUID REFERENCES users(id) ON DELETE CASCADE,
    stripe_customer_id VARCHAR(255) UNIQUE,
    stripe_subscription_id VARCHAR(255) UNIQUE,
    plan_type VARCHAR(20) NOT NULL, -- 'free', 'premium'
    status VARCHAR(20) DEFAULT 'active', -- 'active', 'canceled', 'past_due', 'unpaid'
    current_period_start TIMESTAMP,
    current_period_end TIMESTAMP,
    trial_start TIMESTAMP,
    trial_end TIMESTAMP,
    canceled_at TIMESTAMP,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- User feedback table
CREATE TABLE user_feedback (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    user_id UUID REFERENCES users(id) ON DELETE CASCADE,
    feedback_type VARCHAR(50) NOT NULL, -- 'bug_report', 'feature_request', 'general', 'support'
    title VARCHAR(200),
    message TEXT NOT NULL,
    rating INTEGER CHECK (rating >= 1 AND rating <= 5),
    contact_email VARCHAR(255),
    is_anonymous BOOLEAN DEFAULT FALSE,
    status VARCHAR(20) DEFAULT 'open', -- 'open', 'in_progress', 'resolved', 'closed'
    admin_response TEXT,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Daily completion tracking for abuse prevention
CREATE TABLE daily_completion_stats (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    user_id UUID REFERENCES users(id) ON DELETE CASCADE,
    date DATE NOT NULL,
    completion_count INTEGER DEFAULT 0,
    points_earned INTEGER DEFAULT 0,
    suspicious_activity BOOLEAN DEFAULT FALSE,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    UNIQUE(user_id, date)
);

-- Brand partnerships table
CREATE TABLE brand_partnerships (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    brand_name VARCHAR(200) NOT NULL,
    contact_email VARCHAR(255) NOT NULL,
    partnership_type VARCHAR(50) NOT NULL, -- 'sponsored_content', 'affiliate', 'integration'
    status VARCHAR(20) DEFAULT 'pending', -- 'pending', 'active', 'paused', 'ended'
    revenue_model VARCHAR(50), -- 'flat_fee', 'revenue_share', 'cpm'
    monthly_value DECIMAL(10,2),
    contract_start DATE,
    contract_end DATE,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- User tokens table for referral system
CREATE TABLE user_tokens (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    user_id UUID REFERENCES users(id) ON DELETE CASCADE,
    token_balance INTEGER DEFAULT 0,
    lifetime_tokens_earned INTEGER DEFAULT 0,
    lifetime_tokens_spent INTEGER DEFAULT 0,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Referral codes and tracking
CREATE TABLE referral_codes (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    user_id UUID REFERENCES users(id) ON DELETE CASCADE,
    referral_code VARCHAR(50) UNIQUE NOT NULL,
    usage_count INTEGER DEFAULT 0,
    max_uses INTEGER DEFAULT NULL, -- NULL = unlimited
    expires_at TIMESTAMP DEFAULT NULL, -- NULL = never expires
    is_active BOOLEAN DEFAULT true,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Referral relationships and rewards
CREATE TABLE referrals (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    referrer_id UUID REFERENCES users(id) ON DELETE CASCADE,
    referee_id UUID REFERENCES users(id) ON DELETE CASCADE,
    referral_code_id UUID REFERENCES referral_codes(id) ON DELETE CASCADE,
    status VARCHAR(20) DEFAULT 'pending', -- 'pending', 'qualified', 'rewarded'
    qualification_date TIMESTAMP DEFAULT NULL,
    reward_date TIMESTAMP DEFAULT NULL,
    tokens_awarded INTEGER DEFAULT 0,
    qualification_habit_id UUID REFERENCES habits(id) ON DELETE SET NULL,
    qualification_completions INTEGER DEFAULT 0,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Token transactions log
CREATE TABLE token_transactions (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    user_id UUID REFERENCES users(id) ON DELETE CASCADE,
    transaction_type VARCHAR(50) NOT NULL, -- 'earned_welcome', 'earned_referral', 'earned_upgrade_referral', 'spent_premium_day', 'spent_premium_month'
    amount INTEGER NOT NULL, -- positive for earned, negative for spent
    description TEXT NOT NULL,
    reference_id UUID DEFAULT NULL, -- referral_id, subscription_id, etc.
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Indexes for performance
CREATE INDEX idx_users_location ON users(country, state, city);
CREATE INDEX idx_habits_user_active ON habits(user_id, is_active);
CREATE INDEX idx_habits_category ON habits(category);
CREATE INDEX idx_completions_habit_date ON habit_completions(habit_id, completed_date);
CREATE INDEX idx_completions_user_date ON habit_completions(user_id, completed_date);
CREATE INDEX idx_connections_users ON user_connections(requester_id, receiver_id);
CREATE INDEX idx_group_memberships_user ON group_memberships(user_id);
CREATE INDEX idx_habit_templates_category ON habit_templates(category);
CREATE INDEX idx_subscriptions_user ON subscriptions(user_id);
CREATE INDEX idx_subscriptions_stripe ON subscriptions(stripe_customer_id);
CREATE INDEX idx_feedback_type_status ON user_feedback(feedback_type, status);
CREATE INDEX idx_daily_stats_user_date ON daily_completion_stats(user_id, date);
CREATE INDEX idx_partnerships_status ON brand_partnerships(status);
CREATE INDEX idx_user_tokens_user ON user_tokens(user_id);
CREATE INDEX idx_referral_codes_user ON referral_codes(user_id);
CREATE INDEX idx_referral_codes_code ON referral_codes(referral_code);
CREATE INDEX idx_referrals_referrer ON referrals(referrer_id);
CREATE INDEX idx_referrals_referee ON referrals(referee_id);
CREATE INDEX idx_referrals_status ON referrals(status);
CREATE INDEX idx_token_transactions_user ON token_transactions(user_id);
CREATE INDEX idx_token_transactions_type ON token_transactions(transaction_type);
```

### 4.2 API Request/Response Schemas
```yaml
# User Registration
user_registration_schema:
  type: "object"
  required: ["email", "username", "display_name", "password"]
  properties:
    email:
      type: "string"
      format: "email"
      example: "user@example.com"
    username:
      type: "string"
      minLength: 3
      maxLength: 50
      example: "habitlover123"
    display_name:
      type: "string"
      minLength: 1
      maxLength: 100
      example: "John Doe"
    password:
      type: "string"
      minLength: 8
      example: "SecurePass123!"
    bio:
      type: "string"
      maxLength: 500
      example: "Trying to build better habits every day!"
    country:
      type: "string"
      example: "United States"
    state:
      type: "string"
      example: "California"
    city:
      type: "string"
      example: "San Francisco"

# Habit Creation
habit_creation_schema:
  type: "object"
  required: ["name", "category", "frequency_type"]
  properties:
    name:
      type: "string"
      maxLength: 200
      example: "Drink 8 glasses of water"
    description:
      type: "string"
      example: "Stay hydrated throughout the day"
    category:
      type: "string"
      enum: ["fitness", "wellness", "productivity", "learning", "social", "other"]
      example: "wellness"
    frequency_type:
      type: "string"
      enum: ["daily", "weekly", "custom"]
      example: "daily"
    frequency_value:
      type: "integer"
      minimum: 1
      example: 1
    frequency_unit:
      type: "string"
      enum: ["days", "weeks"]
      example: "days"
    is_public:
      type: "boolean"
      example: false
    reminder_time:
      type: "string"
      format: "time"
      example: "08:00"

# Habit Completion
habit_completion_schema:
  type: "object"
  required: ["habit_id", "completed_date"]
  properties:
    habit_id:
      type: "string"
      format: "uuid"
      example: "123e4567-e89b-12d3-a456-426614174000"
    completed_date:
      type: "string"
      format: "date"
      example: "2025-08-20"
    notes:
      type: "string"
      maxLength: 1000
      example: "Felt great today, had extra energy!"

# Subscription Management
subscription_creation_schema:
  type: "object"
  required: ["plan_type", "payment_method_id"]
  properties:
    plan_type:
      type: "string"
      enum: ["premium"]
      example: "premium"
    payment_method_id:
      type: "string"
      example: "pm_1234567890"
    trial_days:
      type: "integer"
      default: 30
      example: 30

# Feedback Submission
feedback_submission_schema:
  type: "object"
  required: ["feedback_type", "message"]
  properties:
    feedback_type:
      type: "string"
      enum: ["bug_report", "feature_request", "general", "support"]
      example: "feature_request"
    title:
      type: "string"
      maxLength: 200
      example: "Add dark mode theme"
    message:
      type: "string"
      maxLength: 2000
      example: "Would love to see a dark mode option for better nighttime usage"
    rating:
      type: "integer"
      minimum: 1
      maximum: 5
      example: 4
    contact_email:
      type: "string"
      format: "email"
      example: "user@example.com"
    is_anonymous:
      type: "boolean"
      default: false
      example: false

# Referral Code Creation
referral_code_creation_schema:
  type: "object"
  properties:
    custom_code:
      type: "string"
      minLength: 6
      maxLength: 20
      pattern: "^[A-Za-z0-9_-]+$"
      example: "FitnessWithJohn"
    max_uses:
      type: "integer"
      minimum: 1
      example: 100
    expires_at:
      type: "string"
      format: "date-time"
      example: "2025-12-31T23:59:59Z"

# Token Redemption
token_redemption_schema:
  type: "object"
  required: ["redemption_type", "tokens_to_spend"]
  properties:
    redemption_type:
      type: "string"
      enum: ["premium_day", "premium_month"]
      example: "premium_month"
    tokens_to_spend:
      type: "integer"
      minimum: 1
      example: 15

# Referral Registration
referral_registration_schema:
  type: "object"
  required: ["email", "username", "display_name", "password"]
  properties:
    email:
      type: "string"
      format: "email"
      example: "newuser@example.com"
    username:
      type: "string"
      minLength: 3
      maxLength: 50
      example: "newhabituser"
    display_name:
      type: "string"
      minLength: 1
      maxLength: 100
      example: "Sarah Wilson"
    password:
      type: "string"
      minLength: 8
      example: "SecurePass123!"
    referral_code:
      type: "string"
      minLength: 6
      maxLength: 50
      example: "FitnessWithJohn"
```

---

## 5. API SPECIFICATIONS

### 5.1 REST Endpoints
```yaml
endpoints:
  - path: "/api/v1/auth/register"
    method: "POST"
    description: "Register new user account"
    request:
      headers:
        Content-Type: "application/json"
      body_schema: "#/components/schemas/UserRegistrationRequest"
    responses:
      201:
        description: "User created successfully"
        schema: "#/components/schemas/UserResponse"
      400:
        description: "Validation errors"
        schema: "#/components/schemas/ErrorResponse"
      409:
        description: "Email or username already exists"
        
  - path: "/api/v1/habits"
    method: "POST"
    description: "Create new habit"
    request:
      headers:
        Authorization: "Bearer {token}"
        Content-Type: "application/json"
      body_schema: "#/components/schemas/HabitCreationRequest"
    responses:
      201:
        description: "Habit created successfully"
        schema: "#/components/schemas/HabitResponse"
      401:
        description: "Unauthorized"
        
  - path: "/api/v1/habits/{habitId}/complete"
    method: "POST"
    description: "Mark habit as completed for a specific date"
    request:
      headers:
        Authorization: "Bearer {token}"
        Content-Type: "application/json"
      body_schema: "#/components/schemas/HabitCompletionRequest"
    responses:
      201:
        description: "Habit marked as complete"
        schema: "#/components/schemas/CompletionResponse"
      400:
        description: "Already completed for this date"
        
  - path: "/api/v1/users/me/progress"
    method: "GET"
    description: "Get user's habit progress and statistics"
    request:
      headers:
        Authorization: "Bearer {token}"
      query_params:
        start_date: "2025-01-01"
        end_date: "2025-08-20"
        habit_id: "optional-habit-id"
    responses:
      200:
        description: "Progress data retrieved"
        schema: "#/components/schemas/ProgressResponse"
        
  - path: "/api/v1/social/match-suggestions"
    method: "GET"
    description: "Get suggested users for habit buddy matching"
    request:
      headers:
        Authorization: "Bearer {token}"
    responses:
      200:
        description: "Match suggestions retrieved"
        schema: "#/components/schemas/MatchSuggestionsResponse"
        
    rate_limits:
      requests_per_minute: 100
      burst_limit: 10

  - path: "/api/v1/subscriptions"
    method: "POST"
    description: "Create premium subscription"
    request:
      headers:
        Authorization: "Bearer {token}"
        Content-Type: "application/json"
      body_schema: "#/components/schemas/SubscriptionCreationRequest"
    responses:
      201:
        description: "Subscription created successfully"
        schema: "#/components/schemas/SubscriptionResponse"
      400:
        description: "Payment failed or validation errors"
        
  - path: "/api/v1/subscriptions/cancel"
    method: "POST"
    description: "Cancel user's premium subscription"
    request:
      headers:
        Authorization: "Bearer {token}"
    responses:
      200:
        description: "Subscription canceled successfully"
      404:
        description: "No active subscription found"
        
  - path: "/api/v1/feedback"
    method: "POST"
    description: "Submit user feedback or support request"
    request:
      headers:
        Authorization: "Bearer {token}"
        Content-Type: "application/json"
      body_schema: "#/components/schemas/FeedbackSubmissionRequest"
    responses:
      201:
        description: "Feedback submitted successfully"
        schema: "#/components/schemas/FeedbackResponse"
      400:
        description: "Validation errors"
        
  - path: "/api/v1/users/me/subscription"
    method: "GET"
    description: "Get current user's subscription status"
    request:
      headers:
        Authorization: "Bearer {token}"
    responses:
      200:
        description: "Subscription details retrieved"
        schema: "#/components/schemas/SubscriptionStatusResponse"
        
  - path: "/api/v1/referrals/codes"
    method: "POST"
    description: "Create or update user's referral code"
    request:
      headers:
        Authorization: "Bearer {token}"
        Content-Type: "application/json"
      body_schema: "#/components/schemas/ReferralCodeCreationRequest"
    responses:
      201:
        description: "Referral code created/updated successfully"
        schema: "#/components/schemas/ReferralCodeResponse"
      400:
        description: "Invalid code or code already taken"
        
  - path: "/api/v1/referrals/codes/me"
    method: "GET"
    description: "Get user's referral code and statistics"
    request:
      headers:
        Authorization: "Bearer {token}"
    responses:
      200:
        description: "Referral code details retrieved"
        schema: "#/components/schemas/ReferralCodeStatsResponse"
        
  - path: "/api/v1/tokens/balance"
    method: "GET"
    description: "Get user's current token balance and transaction history"
    request:
      headers:
        Authorization: "Bearer {token}"
    responses:
      200:
        description: "Token balance and history retrieved"
        schema: "#/components/schemas/TokenBalanceResponse"
        
  - path: "/api/v1/tokens/redeem"
    method: "POST"
    description: "Redeem tokens for premium access"
    request:
      headers:
        Authorization: "Bearer {token}"
        Content-Type: "application/json"
      body_schema: "#/components/schemas/TokenRedemptionRequest"
    responses:
      200:
        description: "Tokens redeemed successfully"
        schema: "#/components/schemas/TokenRedemptionResponse"
      400:
        description: "Insufficient tokens or invalid redemption type"
        
  - path: "/api/v1/referrals/status"
    method: "GET"
    description: "Get user's referral statistics and pending rewards"
    request:
      headers:
        Authorization: "Bearer {token}"
    responses:
      200:
        description: "Referral status retrieved"
        schema: "#/components/schemas/ReferralStatusResponse"
```

---

## 6. BUSINESS LOGIC & ALGORITHMS

### 6.1 Core Business Rules
```yaml
business_rules:
  - rule_id: "BR001"
    description: "Points calculation with diminishing returns and abuse prevention"
    trigger: "When user marks habit as complete"
    condition: "Habit completion is valid and not duplicate"
    action: "Calculate points with tier-based diminishing returns to prevent abuse"
    validation: "Points awarded match diminishing returns formula"
    pseudo_code: |
      base_points = habit.base_points (default: 10)
      difficulty_multiplier = get_difficulty_multiplier(habit.difficulty_level)
      daily_completion_count = get_user_daily_completions(user_id, today)
      
      # Tier-based diminishing returns
      tier = Math.floor(daily_completion_count / 5)
      tier_multiplier = Math.max(0.5 ** tier, 1.0 / base_points) # Ensures minimum 1 point
      
      total_points = Math.max(1, Math.round(base_points * difficulty_multiplier * tier_multiplier))
      
      # Difficulty multipliers
      difficulty_multipliers = {
        easy: 1.0,
        medium: 1.2,
        hard: 1.5
      }
      
  - rule_id: "BR002"
    description: "Dynamic difficulty calculation"
    trigger: "Daily system job or when habit analytics are updated"
    condition: "Habit has sufficient user data (>10 users)"
    action: "Update difficulty based on community success rate"
    pseudo_code: |
      success_rate = completed_attempts / total_attempts
      IF success_rate > 0.8 THEN
        difficulty = "easy" (1.0x multiplier)
      ELSE IF success_rate >= 0.5 THEN
        difficulty = "medium" (1.2x multiplier)
      ELSE
        difficulty = "hard" (1.5x multiplier)
        
  - rule_id: "BR003"
    description: "User matching algorithm"
    trigger: "When user opts into matching system"
    condition: "User has enabled matching and has trackable habits"
    action: "Find compatible users based on priority factors"
    pseudo_code: |
      FOR each potential_match IN users_with_matching_enabled:
        score = 0
        # Priority 1: Similar habits/categories (40% weight)
        score += calculate_habit_similarity(user, potential_match) * 0.4
        # Priority 2: Geographic proximity (30% weight)
        score += calculate_location_similarity(user, potential_match) * 0.3
        # Priority 3: Profile compatibility (20% weight)
        score += calculate_profile_compatibility(user, potential_match) * 0.2
        # Priority 4: Activity level similarity (10% weight)
        score += calculate_activity_similarity(user, potential_match) * 0.1
      RETURN top_matches_above_threshold(0.6)
      
  - rule_id: "BR004"
    description: "Streak calculation with flexible rules"
    trigger: "When habit is completed or missed"
    condition: "Valid habit completion or date passes without completion"
    action: "Update streak based on user's streak preservation settings"
    pseudo_code: |
      IF habit_completed_today THEN
        current_streak += 1
        consecutive_misses = 0
      ELSE IF date_passed_without_completion THEN
        IF user_has_freeze_available AND user_chooses_freeze THEN
          # Preserve streak using freeze
          freeze_days_used += 1
        ELSE IF within_24_hour_catchup_window AND user_completes THEN
          # Allow catch-up completion
          current_streak += 1
        ELSE
          # Break streak
          current_streak = 0
          consecutive_misses += 1
          
  - rule_id: "BR005"
    description: "Subscription tier access control"
    trigger: "When user accesses premium features or data"
    condition: "User requests feature or data beyond free tier limits"
    action: "Validate subscription status and enforce tier restrictions"
    pseudo_code: |
      user_subscription = get_user_subscription(user_id)
      
      IF user_subscription.plan_type == "premium" AND subscription_active(user_subscription) THEN
        allow_access = true
      ELSE IF user_subscription.trial_active AND within_trial_period(user_subscription) THEN
        allow_access = true
      ELSE
        # Free tier restrictions
        IF request_type == "history_data" AND date_range > 30_days THEN
          allow_access = false
        ELSE IF request_type == "data_export" THEN
          allow_access = false
        ELSE IF request_type == "premium_themes" THEN
          allow_access = false
        ELSE
          allow_access = true
          
  - rule_id: "BR006"
    description: "Abuse detection and prevention"
    trigger: "When user completes habits or shows suspicious patterns"
    condition: "System detects potential abuse or gaming behavior"
    action: "Flag suspicious activity and apply appropriate measures"
    pseudo_code: |
      user_daily_stats = get_user_daily_stats(user_id, today)
      completion_timestamps = get_recent_completion_timestamps(user_id, last_hour)
      
      # Check for suspicious patterns
      IF user_daily_stats.completion_count > 20 THEN
        flag_suspicious_activity(user_id, "excessive_daily_completions")
      
      IF completion_timestamps.length > 20 AND time_range < 5_minutes THEN
        flag_suspicious_activity(user_id, "rapid_fire_completions")
        
      # Apply diminishing returns (handled in BR001)
      # Log for review but don't block legitimate users
      
  - rule_id: "BR007"
    description: "Referral qualification and reward processing"
    trigger: "When user completes habits or when referred user reaches activity threshold"
    condition: "Referral relationship exists and qualification criteria met"
    action: "Award tokens to referrer and track referral progression"
    pseudo_code: |
      # Check if user was referred
      referral_record = get_referral_by_referee(user_id)
      
      IF referral_record AND referral_record.status == 'pending' THEN
        # Check qualification progress
        IF habit_completion_event THEN
          habit_completions = count_user_habit_completions(user_id, habit_id)
          
          IF habit_completions >= 5 AND referral_record.qualification_completions < 5 THEN
            # Update qualification progress
            UPDATE referrals SET 
              qualification_completions = habit_completions,
              status = 'qualified',
              qualification_date = NOW(),
              qualification_habit_id = habit_id
            WHERE id = referral_record.id
            
            # Award tokens to referrer
            award_tokens(referral_record.referrer_id, 5, 'earned_referral', referral_record.id)
            
            # Send notification to referrer
            send_notification(referral_record.referrer_id, "Your referral earned you 5 tokens!")
      
  - rule_id: "BR008"
    description: "Token redemption and premium access granting"
    trigger: "When user redeems tokens for premium features"
    condition: "User has sufficient token balance and valid redemption request"
    action: "Deduct tokens and grant premium access"
    pseudo_code: |
      user_tokens = get_user_token_balance(user_id)
      redemption_cost = get_redemption_cost(redemption_type)
      
      IF user_tokens.token_balance >= redemption_cost THEN
        # Calculate premium duration
        premium_days = redemption_type == 'premium_month' ? 30 : 1
        
        # Deduct tokens
        deduct_tokens(user_id, redemption_cost, 'spent_' + redemption_type)
        
        # Grant premium access
        extend_premium_access(user_id, premium_days)
        
        # Log transaction
        log_token_transaction(user_id, -redemption_cost, 'Token redemption for ' + redemption_type)
      ELSE
        THROW insufficient_tokens_error
        
  - rule_id: "BR009"
    description: "Welcome token bonus for new users"
    trigger: "When new user verifies email address"
    condition: "User has completed email verification and hasn't received welcome bonus"
    action: "Award 10 welcome tokens to new user"
    pseudo_code: |
      user_tokens = get_user_tokens(user_id)
      
      IF user_tokens.lifetime_tokens_earned == 0 THEN
        # Award welcome bonus
        award_tokens(user_id, 10, 'earned_welcome', NULL)
        
        # Check if user was referred
        referral_record = get_referral_by_referee(user_id)
        IF referral_record THEN
          # Update referral status to active
          UPDATE referrals SET status = 'pending' WHERE id = referral_record.id
          
        # Send welcome notification
        send_notification(user_id, "Welcome! You've earned 10 tokens to get started!")
        
  - rule_id: "BR010"
    description: "Premium upgrade referral bonus (paid upgrades only)"
    trigger: "When referred user upgrades to premium with paid subscription"
    condition: "User upgrade is via paid method (not token redemption) and referral relationship exists"
    action: "Award 15 tokens to referrer for successful premium conversion"
    pseudo_code: |
      referral_record = get_referral_by_referee(user_id)
      
      IF referral_record AND subscription_payment_method == 'stripe' THEN
        # Award upgrade referral bonus
        award_tokens(referral_record.referrer_id, 15, 'earned_upgrade_referral', referral_record.id)
        
        # Update referral record
        UPDATE referrals SET reward_date = NOW() WHERE id = referral_record.id
        
        # Send notification to referrer
        send_notification(referral_record.referrer_id, "Your referral upgraded to premium! You earned 15 tokens!")
```

### 6.2 Algorithms & Calculations
```yaml
algorithms:
  - name: "calculate_habit_similarity"
    description: "Determines similarity between two users based on their habits"
    inputs:
      - name: "user1_habits"
        type: "array"
        required: true
      - name: "user2_habits"
        type: "array"
        required: true
    outputs:
      - name: "similarity_score"
        type: "number"
        range: "0-1"
    logic: |
      common_categories = intersection(user1.habit_categories, user2.habit_categories)
      exact_habit_matches = intersection(user1.habit_names, user2.habit_names)
      
      category_score = common_categories.length / max(user1.categories.length, user2.categories.length)
      exact_match_score = exact_habit_matches.length / max(user1.habits.length, user2.habits.length)
      
      similarity_score = (category_score * 0.6) + (exact_match_score * 0.4)
      RETURN min(max(similarity_score, 0), 1)
      
  - name: "calculate_location_similarity"
    description: "Determines geographic compatibility between users"
    inputs:
      - name: "user1_location"
        type: "object"
        required: true
      - name: "user2_location"
        type: "object"
        required: true
    outputs:
      - name: "location_score"
        type: "number"
        range: "0-1"
    logic: |
      IF user1.country != user2.country THEN RETURN 0.1
      IF user1.state != user2.state THEN RETURN 0.4
      IF user1.city != user2.city THEN RETURN 0.7
      ELSE RETURN 1.0
      
  - name: "generate_progress_insights"
    description: "Creates personalized insights based on user's habit data"
    inputs:
      - name: "user_completions"
        type: "array"
        required: true
      - name: "time_period"
        type: "string"
        required: true
    outputs:
      - name: "insights"
        type: "array"
        description: "Array of insight messages"
    logic: |
      insights = []
      
      # Best performing day analysis
      day_performance = analyze_completion_by_weekday(user_completions)
      best_day = max(day_performance)
      insights.push("You're most successful on " + best_day + "s!")
      
      # Streak analysis
      longest_streak = calculate_longest_streak(user_completions)
      IF longest_streak > 7 THEN
        insights.push("Great job! Your longest streak was " + longest_streak + " days.")
      
      # Category performance
      category_stats = analyze_by_category(user_completions)
      best_category = max(category_stats.success_rate)
      insights.push("You excel at " + best_category + " habits!")
      
      RETURN insights
      
  - name: "calculate_points_with_diminishing_returns"
    description: "Applies tier-based diminishing returns to prevent point farming"
    inputs:
      - name: "base_points"
        type: "number"
        required: true
      - name: "difficulty_level"
        type: "string"
        required: true
      - name: "daily_completion_count"
        type: "number"
        required: true
    outputs:
      - name: "final_points"
        type: "number"
        description: "Points awarded with diminishing returns applied"
    logic: |
      difficulty_multipliers = {
        "easy": 1.0,
        "medium": 1.2, 
        "hard": 1.5
      }
      
      difficulty_multiplier = difficulty_multipliers[difficulty_level] || 1.2
      tier = Math.floor(daily_completion_count / 5)
      tier_multiplier = Math.max(Math.pow(0.5, tier), 1.0 / base_points)
      
      final_points = Math.max(1, Math.round(base_points * difficulty_multiplier * tier_multiplier))
      RETURN final_points
      
  - name: "generate_referral_code"
    description: "Generates unique referral codes for users"
    inputs:
      - name: "user_id"
        type: "string"
        required: true
      - name: "custom_code"
        type: "string"
        required: false
      - name: "username"
        type: "string"
        required: true
    outputs:
      - name: "referral_code"
        type: "string"
        description: "Generated unique referral code"
    logic: |
      IF custom_code AND custom_code.length >= 6 THEN
        # Validate custom code format
        IF custom_code.match(/^[A-Za-z0-9_-]+$/) AND !code_exists(custom_code) THEN
          RETURN custom_code
        ELSE
          THROW "Custom code invalid or already taken"
      ELSE
        # Generate automatic code
        base_code = username.replace(/[^A-Za-z0-9]/g, '').substring(0, 10)
        
        # Try base code first
        IF !code_exists(base_code) AND base_code.length >= 6 THEN
          RETURN base_code
        
        # Add suffix if needed
        FOR suffix = 1 TO 999:
          candidate = base_code + suffix
          IF !code_exists(candidate) THEN
            RETURN candidate
            
        # Fallback to random code
        RETURN generate_random_code(12)
        
  - name: "calculate_referral_qualification_progress"
    description: "Tracks progress toward referral qualification"
    inputs:
      - name: "referee_id"
        type: "string"
        required: true
      - name: "habit_completions"
        type: "array"
        required: true
    outputs:
      - name: "qualification_status"
        type: "object"
        description: "Progress toward qualification and qualification status"
    logic: |
      # Find the habit with most completions
      habit_completion_counts = {}
      FOR completion IN habit_completions:
        IF !habit_completion_counts[completion.habit_id] THEN
          habit_completion_counts[completion.habit_id] = 0
        habit_completion_counts[completion.habit_id] += 1
      
      max_completions = Math.max(...Object.values(habit_completion_counts))
      qualifying_habit_id = Object.keys(habit_completion_counts).find(
        habit_id => habit_completion_counts[habit_id] === max_completions
      )
      
      qualification_status = {
        is_qualified: max_completions >= 5,
        completions_needed: Math.max(0, 5 - max_completions),
        qualifying_habit_id: qualifying_habit_id,
        current_completions: max_completions,
        progress_percentage: Math.min(100, (max_completions / 5) * 100)
      }
      
      RETURN qualification_status
      
  - name: "calculate_token_redemption_value"
    description: "Calculates optimal token redemption suggestions"
    inputs:
      - name: "current_token_balance"
        type: "number"
        required: true
      - name: "user_subscription_status"
        type: "object"
        required: true
    outputs:
      - name: "redemption_options"
        type: "array"
        description: "Available redemption options with recommendations"
    logic: |
      redemption_options = []
      
      # Daily premium redemption
      IF current_token_balance >= 1 THEN
        redemption_options.push({
          type: "premium_day",
          cost: 1,
          value: "1 day premium access",
          recommended: current_token_balance < 15 AND !user_subscription_status.is_premium
        })
      
      # Monthly premium redemption (bulk discount)
      IF current_token_balance >= 15 THEN
        redemption_options.push({
          type: "premium_month",
          cost: 15,
          value: "30 days premium access",
          savings: "50% savings vs daily redemption",
          recommended: !user_subscription_status.is_premium OR user_subscription_status.expires_soon
        })
      
      # Sort by recommendation
      redemption_options.sort((a, b) => b.recommended - a.recommended)
      
      RETURN redemption_options
```

---

## 7. INTEGRATION REQUIREMENTS

### 7.1 External Dependencies
```yaml
external_services:
  - service_name: "supabase"
    purpose: "Database and authentication backend"
    api_endpoint: "https://your-project.supabase.co"
    authentication_method: "api_key"
    rate_limits: "Generous free tier limits"
    fallback_strategy: "Local storage for offline mode"
    required_credentials: ["supabase_url", "supabase_anon_key", "supabase_service_role_key"]
    
  - service_name: "expo_push_notifications"
    purpose: "Mobile push notifications"
    api_endpoint: "https://exp.host/--/api/v2/push/send"
    authentication_method: "expo_access_token"
    rate_limits: "600 notifications per hour"
    fallback_strategy: "In-app notifications only"
    required_credentials: ["expo_access_token"]
    
  - service_name: "web_push_api"
    purpose: "Browser push notifications"
    api_endpoint: "Browser native API"
    authentication_method: "vapid_keys"
    rate_limits: "Browser dependent"
    fallback_strategy: "Email notifications"
    required_credentials: ["vapid_public_key", "vapid_private_key"]
    
  - service_name: "vercel"
    purpose: "Web app hosting and deployment"
    api_endpoint: "https://vercel.com/api"
    authentication_method: "api_token"
    rate_limits: "Generous free tier"
    fallback_strategy: "Alternative hosting platform"
    required_credentials: ["vercel_token"]
    
  - service_name: "stripe"
    purpose: "Payment processing and subscription management"
    api_endpoint: "https://api.stripe.com"
    authentication_method: "api_keys"
    rate_limits: "100 requests per second"
    fallback_strategy: "Queue payment processing, email notifications"
    required_credentials: ["stripe_publishable_key", "stripe_secret_key", "stripe_webhook_secret"]
```

---

## 8. VALIDATION & TESTING

### 8.1 Acceptance Criteria
```yaml
feature_acceptance:
  - feature_id: "F001"
    criteria:
      - id: "AC001"
        description: "User can create a new habit with all required fields"
        given: "User is logged in and on habit creation page"
        when: "User fills out habit form and submits"
        then: "Habit is created and appears in user's habit list"
        verification_method: "automated_test"
        
      - id: "AC002"
        description: "User can set different frequencies for habits"
        given: "User is creating a new habit"
        when: "User selects weekly frequency with custom value"
        then: "Habit tracking adjusts to weekly schedule"
        verification_method: "automated_test"
        
  - feature_id: "F002"
    criteria:
      - id: "AC003"
        description: "User can mark habit as complete for current day"
        given: "User has active habits and is on main dashboard"
        when: "User clicks complete button on a habit"
        then: "Habit shows as completed and streak updates"
        verification_method: "automated_test"
        
      - id: "AC004"
        description: "User can add notes when completing habits"
        given: "User is marking a habit as complete"
        when: "User adds optional notes and submits"
        then: "Notes are saved and visible in completion history"
        verification_method: "automated_test"
```

### 8.2 Test Cases
```yaml
unit_tests:
  - test_name: "points_calculation_basic"
    function_under_test: "calculateHabitPoints"
    input: {base_points: 10, difficulty: "medium", streak: 0}
    expected_output: 12
    edge_cases: ["zero_streak", "max_streak", "negative_input"]
    
  - test_name: "streak_calculation_with_freeze"
    function_under_test: "updateStreakWithRules"
    input: {current_streak: 5, missed_today: true, has_freeze: true}
    expected_output: {streak: 5, freeze_used: true}
    edge_cases: ["no_freeze_available", "multiple_consecutive_misses"]
    
integration_tests:
  - test_name: "habit_creation_to_completion_flow"
    components: ["frontend", "api", "database"]
    scenario: "Complete user journey from habit creation to first completion"
    steps: 
      - "Create new habit via API"
      - "Verify habit appears in database"
      - "Mark habit complete via API"
      - "Verify completion record and points update"
    expected_outcome: "Full flow works without errors"
    
e2e_tests:
  - test_name: "new_user_onboarding"
    user_journey: "New user signs up and creates first habit"
    steps:
      - "Navigate to registration page"
      - "Fill out registration form"
      - "Verify email and complete onboarding"
      - "Create first habit"
      - "Complete habit and see progress"
    success_criteria: ["User account created", "First habit tracked", "Points awarded"]
```

---

## 9. ERROR HANDLING

### 9.1 Error Scenarios
```yaml
error_handling:
  - error_type: "validation_error"
    trigger: "Invalid user input in forms"
    response_code: 400
    response_message: "Detailed field-level validation errors"
    user_action: "Correct highlighted fields and resubmit"
    logging_level: "info"
    
  - error_type: "authentication_error"
    trigger: "Invalid or expired token"
    response_code: 401
    response_message: "Authentication required"
    user_action: "Re-login to continue"
    logging_level: "warning"
    
  - error_type: "duplicate_completion"
    trigger: "User tries to complete same habit twice in one day"
    response_code: 409
    response_message: "Habit already completed today"
    user_action: "Habit completion is already recorded"
    logging_level: "info"
    
  - error_type: "database_connection_error"
    trigger: "Database unavailable or timeout"
    response_code: 503
    response_message: "Service temporarily unavailable"
    user_action: "Try again in a few moments"
    fallback_strategy: "Use cached data and queue writes"
    logging_level: "error"
```

### 9.2 Recovery Strategies
```yaml
recovery_mechanisms:
  - scenario: "offline_mobile_app"
    detection: "network_unavailable"
    immediate_action: "enable_offline_mode"
    retry_strategy: "queue_actions_for_sync"
    max_retries: "infinite_until_online"
    fallback: "local_storage_only"
    
  - scenario: "push_notification_failure"
    detection: "notification_service_error"
    immediate_action: "log_failed_notification"
    retry_strategy: "exponential_backoff"
    max_retries: 3
    fallback: "in_app_notification_banner"
```

---

## 10. PERFORMANCE REQUIREMENTS

### 10.1 Quantitative Metrics
```yaml
performance_targets:
  latency:
    api_response_time: "< 500ms (95th percentile)"
    page_load_time: "< 3 seconds"
    database_query_time: "< 100ms"
    
  throughput:
    api_requests: "> 500 RPS"
    concurrent_users: "> 1000"
    habit_completions_per_minute: "> 10000"
    
  availability:
    uptime: "99.5%"
    recovery_time: "< 5 minutes"
    
  scalability:
    horizontal_scaling: "auto-scale based on CPU > 70%"
    data_growth: "support 100x current user base"
```

### 10.2 Resource Constraints
```yaml
resource_limits:
  memory: "< 1GB per service instance"
  cpu: "< 2 cores per service instance"
  storage: "< 50GB per database initially"
  network: "< 100Mbps bandwidth"
  cost: "< $25/month for infrastructure (startup phase)"
```

---

## 11. SECURITY REQUIREMENTS

### 11.1 Authentication & Authorization
```yaml
security_requirements:
  authentication:
    method: "JWT tokens + OAuth2"
    token_expiry: "15 minutes"
    refresh_token_expiry: "7 days"
    multi_factor: false
    social_login: ["google", "apple", "facebook"]
    
  authorization:
    model: "RBAC"
    roles: ["user", "moderator", "admin"]
    permissions: 
      user: ["read_own_data", "write_own_data", "join_groups"]
      moderator: ["moderate_groups", "moderate_content"]
      admin: ["manage_users", "manage_system", "view_analytics"]
    
  data_protection:
    encryption_at_rest: "AES-256"
    encryption_in_transit: "TLS 1.3"
    pii_handling: "hash_with_salt"
    data_retention: "delete_on_user_request"
```

### 11.2 Security Controls
```yaml
security_controls:
  input_validation:
    - type: "sql_injection_prevention"
      method: "parameterized_queries_with_prisma"
    - type: "xss_prevention"
      method: "output_encoding_and_csp"
    - type: "content_moderation"
      method: "automated_filtering_for_inappropriate_content"
      
  rate_limiting:
    - endpoint: "/api/v1/auth/login"
      limit: "5 attempts per 15 minutes per IP"
      lockout_duration: "15 minutes"
    - endpoint: "/api/v1/habits"
      limit: "100 requests per hour per user"
      
  privacy_controls:
    - feature: "habit_visibility"
      options: ["public", "friends_only", "private"]
      default: "private"
    - feature: "location_sharing"
      granularity: "city_level_only"
      user_consent_required: true
      
  monitoring:
    - event: "failed_login_attempts"
      threshold: "5 in 15 minutes"
      action: "temporary_ip_block"
    - event: "suspicious_api_usage"
      threshold: "unusual_request_patterns"
      action: "alert_security_team"
```

---

## 12. DEPLOYMENT CONFIGURATION

### 12.1 Environment Specifications
```yaml
environments:
  development:
    infrastructure: "local_development"
    database: "local_postgresql"
    external_services: "development_credentials"
    logging_level: "debug"
    
  staging:
    infrastructure: "vercel_preview"
    database: "supabase_staging"
    external_services: "staging_apis"
    logging_level: "info"
    
  production:
    infrastructure: "vercel_production"
    database: "supabase_production"
    external_services: "production_apis"
    logging_level: "warning"
    backup_strategy: "automated_daily"
    monitoring: "sentry_error_tracking"
```

### 12.2 Configuration Management
```yaml
configuration:
  environment_variables:
    - name: "DATABASE_URL"
      description: "Supabase database connection string"
      required: true
      secret: true
      
    - name: "SUPABASE_SERVICE_ROLE_KEY"
      description: "Supabase service role key for backend operations"
      required: true
      secret: true
      
    - name: "JWT_SECRET"
      description: "Secret key for JWT token signing"
      required: true
      secret: true
      
    - name: "EXPO_PUSH_TOKEN"
      description: "Expo push notification service token"
      required: false
      secret: true
      
  feature_flags:
    - name: "enable_social_matching"
      description: "Toggle for user matching and social features"
      default_value: true
      environments: ["staging", "production"]
      
    - name: "enable_gamification"
      description: "Toggle for points and rewards system"
      default_value: true
      environments: ["production"]
```

---

## 13. MONITORING & OBSERVABILITY

### 13.1 Metrics Collection
```yaml
metrics:
  business_metrics:
    - name: "daily_active_users"
      type: "gauge"
      description: "Number of users who completed at least one habit today"
      labels: ["date", "user_segment"]
      
    - name: "habit_completion_rate"
      type: "histogram"
      description: "Percentage of habits completed vs created"
      labels: ["category", "difficulty", "user_cohort"]
      
    - name: "user_retention"
      type: "gauge"
      description: "Percentage of users active after N days"
      labels: ["signup_cohort", "days_since_signup"]
      
  technical_metrics:
    - name: "api_request_duration"
      type: "histogram"
      description: "API endpoint response time"
      labels: ["method", "endpoint", "status_code"]
      buckets: [50, 100, 200, 500, 1000]
      
    - name: "database_query_performance"
      type: "histogram"
      description: "Database query execution time"
      labels: ["query_type", "table"]
      
    - name: "user_session_duration"
      type: "histogram"
      description: "How long users spend in the app per session"
      labels: ["platform", "user_type"]
```

### 13.2 Alerting Rules
```yaml
alerts:
  - name: "high_api_error_rate"
    condition: "error_rate > 5% for 5 minutes"
    severity: "critical"
    notification: ["email", "slack"]
    
  - name: "database_performance_degradation"
    condition: "avg_query_time > 500ms for 10 minutes"
    severity: "warning"
    notification: ["slack"]
    
  - name: "low_daily_active_users"
    condition: "daily_active_users < 50% of 7-day average"
    severity: "warning"
    notification: ["email"]
```

---

## 14. EXAMPLES & USE CASES

### 14.1 Complete User Journeys
```yaml
user_journey_examples:
  - name: "new_user_complete_onboarding"
    description: "New user signs up and completes their first habit"
    steps:
      - step: 1
        action: "visit_app_homepage"
        input: "https://habittracker.com"
        expected_response: "Registration form displayed"
        
      - step: 2
        action: "submit_registration"
        input:
          email: "newuser@example.com"
          username: "healthyhabits"
          display_name: "Alex Johnson"
          password: "SecurePass123!"
          country: "United States"
          city: "Denver"
          state: "Colorado"
        expected_response: "Account created, email verification sent"
        
      - step: 3
        action: "verify_email_and_login"
        input: "click verification link, then login"
        expected_response: "User logged in, dashboard displayed"
        
      - step: 4
        action: "create_first_habit"
        input:
          name: "Drink 8 glasses of water"
          category: "wellness"
          frequency_type: "daily"
          reminder_time: "09:00"
        expected_response: "Habit created, appears in habit list"
        
      - step: 5
        action: "complete_habit_first_time"
        input:
          habit_id: "created_habit_id"
          notes: "Feeling refreshed!"
        expected_response: "Habit marked complete, 12 points earned, streak: 1"
        
  - name: "social_feature_user_matching"
    description: "User opts into social features and gets matched with habit buddy"
    steps:
      - step: 1
        action: "enable_social_matching"
        input: "opt_in_to_matching: true, categories: ['fitness', 'wellness']"
        expected_response: "Matching preferences saved"
        
      - step: 2
        action: "system_finds_matches"
        input: "background_matching_algorithm_runs"
        expected_response: "Compatible users identified"
        
      - step: 3
        action: "view_match_suggestions"
        input: "navigate_to_social_tab"
        expected_response: "List of suggested habit buddies displayed"
        
      - step: 4
        action: "send_buddy_request"
        input: 
          target_user_id: "matched_user_id"
          message: "Let's stay accountable together!"
        expected_response: "Buddy request sent notification"
        
      - step: 5
        action: "receive_buddy_acceptance"
        input: "other_user_accepts_request"
        expected_response: "Buddy connection established, shared habits visible"
```

### 14.2 API Usage Examples
```yaml
api_examples:
  - endpoint: "POST /api/v1/habits"
    description: "Create new daily water drinking habit"
    request:
      headers:
        Content-Type: "application/json"
        Authorization: "Bearer eyJ0eXAiOiJKV1QiLCJhbGciOiJIUzI1NiJ9..."
      body:
        name: "Drink 8 glasses of water"
        description: "Stay hydrated throughout the day for better health"
        category: "wellness"
        frequency_type: "daily"
        is_public: false
        reminder_time: "08:00"
    response:
      status: 201
      body:
        id: "123e4567-e89b-12d3-a456-426614174000"
        name: "Drink 8 glasses of water"
        description: "Stay hydrated throughout the day for better health"
        category: "wellness"
        frequency_type: "daily"
        base_points: 10
        difficulty_level: "medium"
        is_public: false
        reminder_time: "08:00"
        created_at: "2025-08-20T10:30:00Z"
        
  - endpoint: "POST /api/v1/habits/{habitId}/complete"
    description: "Mark habit as completed for today"
    request:
      headers:
        Authorization: "Bearer eyJ0eXAiOiJKV1QiLCJhbGciOiJIUzI1NiJ9..."
        Content-Type: "application/json"
      body:
        completed_date: "2025-08-20"
        notes: "Felt great today, had more energy than usual!"
    response:
      status: 201
      body:
        id: "completion-uuid"
        habit_id: "123e4567-e89b-12d3-a456-426614174000"
        completed_date: "2025-08-20"
        points_earned: 12
        streak_count: 7
        notes: "Felt great today, had more energy than usual!"
        completed_at: "2025-08-20T14:30:00Z"
        
  - endpoint: "GET /api/v1/users/me/progress"
    description: "Get user's habit progress and analytics"
    request:
      headers:
        Authorization: "Bearer eyJ0eXAiOiJKV1QiLCJhbGciOiJIUzI1NiJ9..."
      query_params:
        start_date: "2025-08-01"
        end_date: "2025-08-20"
    response:
      status: 200
      body:
        total_points: 2450
        habits_summary:
          - habit_id: "123e4567-e89b-12d3-a456-426614174000"
            name: "Drink 8 glasses of water"
            current_streak: 7
            longest_streak: 12
            completion_rate: 0.85
            total_completions: 17
        daily_progress:
          - date: "2025-08-20"
            completed_habits: 3
            total_habits: 4
            points_earned: 38
        insights:
          - "You're most successful on Mondays!"
          - "Great job! Your longest streak was 12 days."
          - "You excel at wellness habits!"
```

---

## 15. IMPLEMENTATION CHECKLIST

### 15.1 Development Phases
```yaml
implementation_phases:
  phase_1:
    name: "MVP Core Features + Monetization Foundation"
    duration: "4-6 weeks"
    deliverables:
      - "User authentication system"
      - "Basic habit CRUD operations"
      - "Daily completion tracking with points diminishing system"
      - "Simple progress visualization (30-day free limit)"
      - "Basic responsive web interface"
      - "User feedback system implementation"
      - "Points abuse prevention system"
    success_criteria:
      - "Users can register, login, and manage habits"
      - "Habit completion and streak tracking works"
      - "Points system with diminishing returns active"
      - "Feedback system collecting user input"
      - "Basic calendar view shows progress (30-day limit)"
      - "All core APIs functional with tests"
      
  phase_2:
    name: "Premium Subscription & Referral System"
    duration: "4-5 weeks"
    dependencies: ["phase_1"]
    deliverables:
      - "Stripe integration for payments"
      - "Subscription management system"
      - "Premium analytics dashboard (unlimited history)"
      - "30-day free trial implementation"
      - "Premium themes and customization"
      - "Data export functionality (CSV/JSON)"
      - "Token-based referral system implementation"
      - "Referral code generation and tracking"
      - "Welcome token bonus and qualification tracking"
      - "Token redemption for premium access"
    success_criteria:
      - "Users can subscribe to premium plans"
      - "Free trial converts to paid subscriptions"
      - "Premium features restricted to subscribers"
      - "Billing and subscription management works"
      - "Advanced analytics provide meaningful insights"
      - "Referral system drives user acquisition cost-effectively"
      - "Token economy prevents abuse while rewarding users"
      
  phase_3:
    name: "Mobile App & Social Features"
    duration: "4-5 weeks"
    dependencies: ["phase_2"]
    deliverables:
      - "Mobile app (React Native)"
      - "Push notifications system"
      - "User matching algorithm"
      - "Social connections and buddy system"
      - "Group functionality"
      - "Brand partnership integration"
    success_criteria:
      - "Mobile app fully functional on iOS/Android"
      - "Push notifications work across platforms"
      - "User matching works with good suggestions"
      - "Buddy requests and connections functional"
      - "Brand partnerships generate additional revenue"
      
  phase_4:
    name: "Scale & Enterprise Features"
    duration: "4-6 weeks"
    dependencies: ["phase_3"]
    deliverables:
      - "Desktop app (Electron)"
      - "Corporate/Team plans (B2B features)"
      - "Advanced security and compliance"
      - "Performance optimizations for scale"
      - "Comprehensive testing and bug fixes"
      - "Advanced partnership portal"
    success_criteria:
      - "All platforms (web, mobile, desktop) fully functional"
      - "B2B revenue stream operational"
      - "Performance targets met for 50K+ users"
      - "Security audit passed"
      - "Enterprise customers onboarded"
```

### 15.2 Quality Gates
```yaml
quality_gates:
  code_quality:
    - "All unit tests pass (>90% coverage)"
    - "No critical security vulnerabilities (Snyk scan)"
    - "Code review approved by lead developer"
    - "TypeScript compilation with no errors"
    - "ESLint and Prettier formatting passed"
    
  performance:
    - "API endpoints respond under 500ms (95th percentile)"
    - "Web app loads under 3 seconds on 3G connection"
    - "Mobile app performs smoothly on older devices"
    - "Database queries optimized and indexed"
    
  security:
    - "Authentication system penetration tested"
    - "Input validation covers all user inputs"
    - "SQL injection and XSS prevention verified"
    - "HTTPS/TLS properly configured"
    - "Secrets management properly implemented"
    
  user_experience:
    - "Responsive design works on all screen sizes"
    - "Accessibility standards met (WCAG 2.1 AA)"
    - "User testing shows >4/5 satisfaction rating"
    - "Error states and loading indicators implemented"
```

### 15.3 Definition of Done
```yaml
definition_of_done:
  feature_complete:
    - "All acceptance criteria implemented and tested"
    - "Unit tests written and passing (>90% coverage)"
    - "Integration tests written and passing"
    - "API documentation updated"
    - "Frontend components properly typed"
    - "Error handling implemented for all edge cases"
    - "Loading states and user feedback implemented"
    - "Mobile responsiveness verified"
    - "Cross-browser compatibility tested"
    - "Performance requirements verified"
    - "Security requirements implemented"
    - "Accessibility guidelines followed"
    - "Code reviewed and approved"
    - "Feature tested on staging environment"
    - "Documentation updated"
```

---

## 16. VALIDATION FRAMEWORK

### 16.1 Automated Validation
```yaml
validation_rules:
  data_validation:
    - rule: "email_format"
      regex: "^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\\.[a-zA-Z]{2,}$"
      error_message: "Please enter a valid email address"
      
    - rule: "password_strength"
      criteria:
        - "minimum 8 characters"
        - "at least 1 uppercase letter"
        - "at least 1 lowercase letter" 
        - "at least 1 number"
      error_message: "Password must be at least 8 characters with uppercase, lowercase, and number"
      
    - rule: "habit_name_length"
      condition: "name.length >= 3 && name.length <= 200"
      error_message: "Habit name must be between 3 and 200 characters"
      
    - rule: "completion_date_validity"
      condition: "date <= today && date >= habit_created_date"
      error_message: "Cannot complete habit for future dates or before habit was created"
      
  business_validation:
    - rule: "habit_completion_frequency"
      condition: "check frequency limits based on habit settings"
      error_message: "This habit can only be completed once per [frequency period]"
      
    - rule: "social_matching_eligibility"
      condition: "user.has_active_habits && user.matching_enabled"
      error_message: "You need at least one active habit to use social matching"
      
    - rule: "buddy_request_limits"
      condition: "pending_requests < 10 && not_already_connected"
      error_message: "Too many pending requests or users already connected"
```

### 16.2 Success Verification
```yaml
success_verification:
  automated_checks:
    - check: "core_functionality"
      method: "run_e2e_tests"
      frequency: "every_deployment"
      coverage: ["user_registration", "habit_crud", "completion_tracking", "progress_display"]
      
    - check: "performance_baseline"
      method: "load_testing"
      frequency: "weekly"
      targets: ["api_response_time", "concurrent_users", "database_performance"]
      
    - check: "security_compliance"
      method: "automated_security_scan"
      frequency: "daily"
      tools: ["snyk", "npm_audit", "custom_security_tests"]
      
  manual_checks:
    - check: "user_experience_quality"
      method: "usability_testing"
      frequency: "per_major_release"
      participants: "5-8 target users"
      
    - check: "feature_adoption_metrics"
      method: "analytics_review"
      frequency: "weekly"
      metrics: ["feature_usage", "user_retention", "completion_rates"]
      
    - check: "business_value_assessment"
      method: "kpi_analysis"
      frequency: "monthly"
      metrics: ["user_growth", "engagement", "retention", "satisfaction"]
```

---

## IMPLEMENTATION NOTES

This PRD is designed for immediate development start. Key technical decisions have been made to optimize for:

1. **Rapid Development**: Using proven tech stack (React, Node.js, PostgreSQL)
2. **Cost Efficiency**: Free tiers for development, low-cost scaling
3. **Cross-Platform**: Single codebase strategy where possible
4. **Scalability**: Architecture supports growth to 10k+ users
5. **User Privacy**: GDPR-compliant by design
6. **Social Features**: Built for community and accountability
7. **Gamification**: Points and rewards to drive engagement

The phased rollout strategy allows for iterative development and user feedback incorporation while building toward the full vision of a comprehensive habit tracking platform with social features.

---

**Total Estimated Development Time**: 15-20 weeks
**Estimated Initial Hosting Cost**: $0-10/month (free tiers + Stripe fees)
**Estimated Scaling Cost**: $25-150/month (10k+ users + payment processing)
**Target Platforms**: Web, iOS, Android, Desktop
**Core Technology**: TypeScript, React, Node.js, PostgreSQL, Supabase, Stripe
**Revenue Target**: $10K MRR by month 12
**Business Model**: Freemium with premium subscriptions ($4.99/month)