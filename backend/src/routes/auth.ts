import express from 'express';
import { asyncHandler } from '../middleware/errorHandler';
import { 
  register, 
  login, 
  logout, 
  refreshToken, 
  forgotPassword, 
  resetPassword 
} from '../controllers/authController';

const router = express.Router();

// POST /api/v1/auth/register
router.post('/register', asyncHandler(register));

// POST /api/v1/auth/login
router.post('/login', asyncHandler(login));

// POST /api/v1/auth/logout
router.post('/logout', asyncHandler(logout));

// POST /api/v1/auth/refresh
router.post('/refresh', asyncHandler(refreshToken));

// POST /api/v1/auth/forgot-password
router.post('/forgot-password', asyncHandler(forgotPassword));

// POST /api/v1/auth/reset-password
router.post('/reset-password', asyncHandler(resetPassword));

export default router;