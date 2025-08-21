"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = __importDefault(require("express"));
const errorHandler_1 = require("../middleware/errorHandler");
const userController_1 = require("../controllers/userController");
const router = express_1.default.Router();
// GET /api/v1/users/me
router.get('/me', (0, errorHandler_1.asyncHandler)(userController_1.getCurrentUser));
// PUT /api/v1/users/me
router.put('/me', (0, errorHandler_1.asyncHandler)(userController_1.updateCurrentUser));
// DELETE /api/v1/users/me
router.delete('/me', (0, errorHandler_1.asyncHandler)(userController_1.deleteCurrentUser));
// GET /api/v1/users/me/progress
router.get('/me/progress', (0, errorHandler_1.asyncHandler)(userController_1.getUserProgress));
// GET /api/v1/users/me/analytics
router.get('/me/analytics', (0, errorHandler_1.asyncHandler)(userController_1.getUserAnalytics));
// GET /api/v1/users/me/export
router.get('/me/export', (0, errorHandler_1.asyncHandler)(userController_1.exportUserData));
exports.default = router;
