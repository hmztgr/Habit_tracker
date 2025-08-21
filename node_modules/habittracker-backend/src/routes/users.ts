import express from 'express';
import { asyncHandler } from '../middleware/errorHandler';
import {
  getCurrentUser,
  updateCurrentUser,
  deleteCurrentUser,
  getUserProgress,
  getUserAnalytics,
  exportUserData,
} from '../controllers/userController';

const router = express.Router();

// GET /api/v1/users/me
router.get('/me', asyncHandler(getCurrentUser));

// PUT /api/v1/users/me
router.put('/me', asyncHandler(updateCurrentUser));

// DELETE /api/v1/users/me
router.delete('/me', asyncHandler(deleteCurrentUser));

// GET /api/v1/users/me/progress
router.get('/me/progress', asyncHandler(getUserProgress));

// GET /api/v1/users/me/analytics
router.get('/me/analytics', asyncHandler(getUserAnalytics));

// GET /api/v1/users/me/export
router.get('/me/export', asyncHandler(exportUserData));

export default router;