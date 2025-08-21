"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = __importDefault(require("express"));
const errorHandler_1 = require("../middleware/errorHandler");
const habitController_1 = require("../controllers/habitController");
const router = express_1.default.Router();
// GET /api/v1/habits
router.get('/', (0, errorHandler_1.asyncHandler)(habitController_1.getHabits));
// POST /api/v1/habits
router.post('/', (0, errorHandler_1.asyncHandler)(habitController_1.createHabit));
// GET /api/v1/habits/:id
router.get('/:id', (0, errorHandler_1.asyncHandler)(habitController_1.getHabit));
// PUT /api/v1/habits/:id
router.put('/:id', (0, errorHandler_1.asyncHandler)(habitController_1.updateHabit));
// DELETE /api/v1/habits/:id
router.delete('/:id', (0, errorHandler_1.asyncHandler)(habitController_1.deleteHabit));
// POST /api/v1/habits/:id/complete
router.post('/:id/complete', (0, errorHandler_1.asyncHandler)(habitController_1.completeHabit));
// GET /api/v1/habits/:id/progress
router.get('/:id/progress', (0, errorHandler_1.asyncHandler)(habitController_1.getHabitProgress));
exports.default = router;
