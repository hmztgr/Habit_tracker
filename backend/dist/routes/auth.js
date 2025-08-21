"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = __importDefault(require("express"));
const errorHandler_1 = require("../middleware/errorHandler");
const authController_1 = require("../controllers/authController");
const router = express_1.default.Router();
// POST /api/v1/auth/register
router.post('/register', (0, errorHandler_1.asyncHandler)(authController_1.register));
// POST /api/v1/auth/login
router.post('/login', (0, errorHandler_1.asyncHandler)(authController_1.login));
// POST /api/v1/auth/logout
router.post('/logout', (0, errorHandler_1.asyncHandler)(authController_1.logout));
// POST /api/v1/auth/refresh
router.post('/refresh', (0, errorHandler_1.asyncHandler)(authController_1.refreshToken));
// POST /api/v1/auth/forgot-password
router.post('/forgot-password', (0, errorHandler_1.asyncHandler)(authController_1.forgotPassword));
// POST /api/v1/auth/reset-password
router.post('/reset-password', (0, errorHandler_1.asyncHandler)(authController_1.resetPassword));
exports.default = router;
