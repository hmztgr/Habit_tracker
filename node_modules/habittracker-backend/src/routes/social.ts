import express from 'express';
import { asyncHandler } from '../middleware/errorHandler';
import {
  getMatchSuggestions,
  sendBuddyRequest,
  respondToBuddyRequest,
  getConnections,
  getGroups,
  joinGroup,
  leaveGroup,
  createGroup,
} from '../controllers/socialController';

const router = express.Router();

// GET /api/v1/social/match-suggestions
router.get('/match-suggestions', asyncHandler(getMatchSuggestions));

// POST /api/v1/social/buddy-request
router.post('/buddy-request', asyncHandler(sendBuddyRequest));

// PUT /api/v1/social/buddy-request/:id
router.put('/buddy-request/:id', asyncHandler(respondToBuddyRequest));

// GET /api/v1/social/connections
router.get('/connections', asyncHandler(getConnections));

// GET /api/v1/social/groups
router.get('/groups', asyncHandler(getGroups));

// POST /api/v1/social/groups/:id/join
router.post('/groups/:id/join', asyncHandler(joinGroup));

// POST /api/v1/social/groups/:id/leave
router.post('/groups/:id/leave', asyncHandler(leaveGroup));

// POST /api/v1/social/groups
router.post('/groups', asyncHandler(createGroup));

export default router;