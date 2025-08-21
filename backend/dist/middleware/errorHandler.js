"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.asyncHandler = exports.createError = exports.errorHandler = void 0;
const zod_1 = require("zod");
const errorHandler = (error, req, res, next) => {
    let statusCode = 500;
    let message = 'Internal Server Error';
    let details = undefined;
    // Log error for debugging
    console.error('Error occurred:', {
        message: error.message,
        stack: error.stack,
        url: req.url,
        method: req.method,
        timestamp: new Date().toISOString(),
    });
    // Handle Zod validation errors
    if (error instanceof zod_1.ZodError) {
        statusCode = 400;
        message = 'Validation Error';
        details = error.errors.map(err => ({
            field: err.path.join('.'),
            message: err.message,
            code: err.code,
        }));
    }
    // Handle custom app errors
    else if (error instanceof Error && 'statusCode' in error) {
        statusCode = error.statusCode || 500;
        message = error.message;
    }
    // Handle specific error types
    else if (error.message.includes('duplicate key value')) {
        statusCode = 409;
        message = 'Resource already exists';
        // Extract field name from PostgreSQL error
        const match = error.message.match(/Key \(([^)]+)\)/);
        if (match) {
            details = { field: match[1] };
        }
    }
    else if (error.message.includes('foreign key constraint')) {
        statusCode = 400;
        message = 'Invalid reference to related resource';
    }
    else if (error.message.includes('not found')) {
        statusCode = 404;
        message = 'Resource not found';
    }
    else {
        message = error.message;
    }
    // Don't expose internal errors in production
    if (process.env.NODE_ENV === 'production' && statusCode === 500) {
        message = 'Internal Server Error';
        details = undefined;
    }
    res.status(statusCode).json({
        error: getErrorName(statusCode),
        message,
        ...(details && { details }),
        ...(process.env.NODE_ENV === 'development' && {
            stack: error.stack,
            timestamp: new Date().toISOString(),
        }),
    });
};
exports.errorHandler = errorHandler;
function getErrorName(statusCode) {
    switch (statusCode) {
        case 400:
            return 'Bad Request';
        case 401:
            return 'Unauthorized';
        case 403:
            return 'Forbidden';
        case 404:
            return 'Not Found';
        case 409:
            return 'Conflict';
        case 422:
            return 'Unprocessable Entity';
        case 429:
            return 'Too Many Requests';
        case 500:
            return 'Internal Server Error';
        default:
            return 'Error';
    }
}
// Helper function to create custom errors
const createError = (message, statusCode = 500) => {
    const error = new Error(message);
    error.statusCode = statusCode;
    error.isOperational = true;
    return error;
};
exports.createError = createError;
// Async error wrapper for route handlers
const asyncHandler = (fn) => {
    return (req, res, next) => {
        Promise.resolve(fn(req, res, next)).catch(next);
    };
};
exports.asyncHandler = asyncHandler;
