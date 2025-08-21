import { Request, Response } from 'express';
import * as jwt from 'jsonwebtoken';
import { supabase } from '../config/database';
import { createError } from '../middleware/errorHandler';
import { 
  UserRegistrationSchema, 
  LoginRequestSchema,
  type UserRegistrationRequest,
  type LoginRequest 
} from '../types/shared';

// Helper function to generate JWT tokens
const generateTokens = (userId: string) => {
  const jwtSecret = process.env.JWT_SECRET;
  const refreshSecret = process.env.REFRESH_TOKEN_SECRET;
  
  if (!jwtSecret || !refreshSecret) {
    throw new Error('JWT secrets not configured');
  }

  const payload = { userId };
  const accessTokenOptions: any = { expiresIn: process.env.JWT_EXPIRES_IN || '15m' };
  const refreshTokenOptions: any = { expiresIn: process.env.REFRESH_TOKEN_EXPIRES_IN || '7d' };

  const accessToken = jwt.sign(payload, jwtSecret, accessTokenOptions);
  const refreshToken = jwt.sign(payload, refreshSecret, refreshTokenOptions);

  return { accessToken, refreshToken };
};

export const register = async (req: Request, res: Response) => {
  try {
    // Validate request body
    const validatedData = UserRegistrationSchema.parse(req.body);
    
    // Check if username already exists in our users table
    const { data: existingUsername } = await supabase
      .from('users')
      .select('id')
      .eq('username', validatedData.username)
      .single();

    if (existingUsername) {
      throw createError('Username already exists', 409);
    }

    // Register user with Supabase Auth Admin (auto-confirmed)
    const { data: authData, error: signUpError } = await supabase.auth.admin.createUser({
      email: validatedData.email,
      password: validatedData.password,
      email_confirm: true, // Auto-confirm email
      user_metadata: {
        username: validatedData.username,
        display_name: validatedData.display_name,
      },
    });

    if (signUpError) {
      if (signUpError.message.includes('already registered')) {
        throw createError('Email already exists', 409);
      }
      console.error('Supabase auth error:', signUpError);
      throw createError(`Failed to create account: ${signUpError.message}`, 500);
    }

    if (!authData.user) {
      throw createError('Failed to create user account', 500);
    }

    // Create user profile in our users table
    const userData = {
      id: authData.user.id, // Use Supabase Auth user ID
      email: validatedData.email,
      username: validatedData.username,
      display_name: validatedData.display_name,
      bio: validatedData.bio,
      country: validatedData.country,
      state: validatedData.state,
      city: validatedData.city,
      points: 0,
      privacy_settings: {
        habits_public: false,
        profile_public: true,
      },
      matching_preferences: {
        enabled: false,
        max_distance: 'city',
        categories: [],
      },
      notification_settings: {
        reminders: true,
        social: true,
        achievements: true,
      },
      created_at: new Date().toISOString(),
      updated_at: new Date().toISOString(),
    };

    const { data: user, error: userError } = await supabase
      .from('users')
      .insert(userData)
      .select()
      .single();

    if (userError) {
      console.error('Supabase user profile creation error:', userError);
      throw createError(`Failed to create user profile: ${userError.message}`, 500);
    }

    // Generate tokens using the Supabase Auth user ID
    const { accessToken, refreshToken } = generateTokens(authData.user.id);

    // Return user data and tokens (excluding sensitive info)
    const { ...userResponse } = user;
    
    res.status(201).json({
      success: true,
      data: {
        user: userResponse,
        token: accessToken,
        refresh_token: refreshToken,
      },
      message: 'User registered successfully',
    });
  } catch (error) {
    throw error;
  }
};

export const login = async (req: Request, res: Response) => {
  try {
    // Validate request body
    const validatedData = LoginRequestSchema.parse(req.body);

    // Find user by email
    const { data: user, error: userError } = await supabase
      .from('users')
      .select('*')
      .eq('email', validatedData.email)
      .single();

    if (userError || !user) {
      throw createError('Invalid email or password', 401);
    }

    // Verify password using Supabase auth
    const { data: authData, error: authError } = await supabase.auth.signInWithPassword({
      email: validatedData.email,
      password: validatedData.password,
    });

    if (authError || !authData.user) {
      console.error('Supabase auth login error:', authError);
      throw createError('Invalid email or password', 401);
    }

    // Generate new tokens
    const { accessToken, refreshToken } = generateTokens(user.id);

    // Update last login time
    await supabase
      .from('users')
      .update({ updated_at: new Date().toISOString() })
      .eq('id', user.id);

    res.json({
      success: true,
      data: {
        user,
        token: accessToken,
        refresh_token: refreshToken,
      },
      message: 'Login successful',
    });
  } catch (error) {
    throw error;
  }
};

export const logout = async (req: Request, res: Response) => {
  try {
    // In a production app, you might want to blacklist the token
    // For now, we'll just return success since JWTs are stateless
    res.json({
      success: true,
      message: 'Logout successful',
    });
  } catch (error) {
    throw error;
  }
};

export const refreshToken = async (req: Request, res: Response) => {
  try {
    const { refresh_token } = req.body;

    if (!refresh_token) {
      throw createError('Refresh token is required', 400);
    }

    const refreshSecret = process.env.REFRESH_TOKEN_SECRET;
    if (!refreshSecret) {
      throw new Error('Refresh token secret not configured');
    }

    // Verify refresh token
    const decoded = jwt.verify(refresh_token, refreshSecret) as { userId: string };

    // Check if user still exists
    const { data: user, error: userError } = await supabase
      .from('users')
      .select('id, email, username')
      .eq('id', decoded.userId)
      .single();

    if (userError || !user) {
      throw createError('Invalid refresh token', 401);
    }

    // Generate new tokens
    const { accessToken, refreshToken: newRefreshToken } = generateTokens(user.id);

    res.json({
      success: true,
      data: {
        token: accessToken,
        refresh_token: newRefreshToken,
      },
    });
  } catch (error) {
    if (error instanceof jwt.JsonWebTokenError) {
      throw createError('Invalid refresh token', 401);
    }
    throw error;
  }
};

export const forgotPassword = async (req: Request, res: Response) => {
  try {
    const { email } = req.body;

    if (!email) {
      throw createError('Email is required', 400);
    }

    // Check if user exists
    const { data: user } = await supabase
      .from('users')
      .select('id')
      .eq('email', email)
      .single();

    // Always return success for security (don't reveal if email exists)
    if (user) {
      // Send password reset email via Supabase auth
      const { error } = await supabase.auth.resetPasswordForEmail(email, {
        redirectTo: `${process.env.FRONTEND_URL || 'http://localhost:3000'}/reset-password`,
      });

      if (error) {
        console.error('Password reset email error:', error);
      }
    }

    res.json({
      success: true,
      message: 'Password reset email sent if account exists',
    });
  } catch (error) {
    throw error;
  }
};

export const resetPassword = async (req: Request, res: Response) => {
  try {
    const { token, password } = req.body;

    if (!token || !password) {
      throw createError('Token and new password are required', 400);
    }

    if (password.length < 8) {
      throw createError('Password must be at least 8 characters long', 400);
    }

    // Update password via Supabase auth
    const { error } = await supabase.auth.updateUser({
      password: password,
    });

    if (error) {
      throw createError('Failed to reset password', 400);
    }

    res.json({
      success: true,
      message: 'Password reset successful',
    });
  } catch (error) {
    throw error;
  }
};