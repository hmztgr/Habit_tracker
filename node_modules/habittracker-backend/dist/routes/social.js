"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = __importDefault(require("express"));
const errorHandler_1 = require("../middleware/errorHandler");
const socialController_1 = require("../controllers/socialController");
const router = express_1.default.Router();
// GET /api/v1/social/match-suggestions
router.get('/match-suggestions', (0, errorHandler_1.asyncHandler)(socialController_1.getMatchSuggestions));
// POST /api/v1/social/buddy-request
router.post('/buddy-request', (0, errorHandler_1.asyncHandler)(socialController_1.sendBuddyRequest));
// PUT /api/v1/social/buddy-request/:id
router.put('/buddy-request/:id', (0, errorHandler_1.asyncHandler)(socialController_1.respondToBuddyRequest));
// GET /api/v1/social/connections
router.get('/connections', (0, errorHandler_1.asyncHandler)(socialController_1.getConnections));
// GET /api/v1/social/groups
router.get('/groups', (0, errorHandler_1.asyncHandler)(socialController_1.getGroups));
// POST /api/v1/social/groups/:id/join
router.post('/groups/:id/join', (0, errorHandler_1.asyncHandler)(socialController_1.joinGroup));
// POST /api/v1/social/groups/:id/leave
router.post('/groups/:id/leave', (0, errorHandler_1.asyncHandler)(socialController_1.leaveGroup));
// POST /api/v1/social/groups
router.post('/groups', (0, errorHandler_1.asyncHandler)(socialController_1.createGroup));
exports.default = router;
