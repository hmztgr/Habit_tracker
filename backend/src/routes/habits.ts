import express from 'express';
import { asyncHandler } from '../middleware/errorHandler';
import {
  createHabit,
  getHabits,
  getHabit,
  updateHabit,
  deleteHabit,
  completeHabit,
  getHabitProgress,
} from '../controllers/habitController';

const router = express.Router();

// GET /api/v1/habits
router.get('/', asyncHandler(getHabits));

// POST /api/v1/habits
router.post('/', asyncHandler(createHabit));

// GET /api/v1/habits/:id
router.get('/:id', asyncHandler(getHabit));

// PUT /api/v1/habits/:id
router.put('/:id', asyncHandler(updateHabit));

// DELETE /api/v1/habits/:id
router.delete('/:id', asyncHandler(deleteHabit));

// POST /api/v1/habits/:id/complete
router.post('/:id/complete', asyncHandler(completeHabit));

// GET /api/v1/habits/:id/progress
router.get('/:id/progress', asyncHandler(getHabitProgress));

export default router;