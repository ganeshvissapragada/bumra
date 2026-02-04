/**
 * Authentication Middleware
 * Verifies JWT tokens and protects routes
 */

import { Response, NextFunction } from 'express';
import jwt from 'jsonwebtoken';
import { AuthRequest, UserPayload, AppError } from '../types';

/**
 * Middleware to verify JWT token and attach user to request
 */
export const authMiddleware = async (
    req: AuthRequest,
    res: Response,
    next: NextFunction
): Promise<void> => {
    try {
        // Get token from Authorization header
        const authHeader = req.headers.authorization;

        if (!authHeader || !authHeader.startsWith('Bearer ')) {
            throw new AppError('Access denied. No token provided.', 401);
        }

        const token = authHeader.split(' ')[1];

        if (!token) {
            throw new AppError('Access denied. Invalid token format.', 401);
        }

        // Verify token
        const jwtSecret = process.env.JWT_SECRET || 'default-secret';
        const decoded = jwt.verify(token, jwtSecret) as UserPayload;

        // Attach user to request
        req.user = decoded;

        next();
    } catch (error) {
        if (error instanceof jwt.JsonWebTokenError) {
            res.status(401).json({
                success: false,
                message: 'Invalid token.',
                error: 'Token verification failed',
            });
            return;
        }

        if (error instanceof jwt.TokenExpiredError) {
            res.status(401).json({
                success: false,
                message: 'Token has expired.',
                error: 'Token expired',
            });
            return;
        }

        if (error instanceof AppError) {
            res.status(error.statusCode).json({
                success: false,
                message: error.message,
            });
            return;
        }

        res.status(500).json({
            success: false,
            message: 'Authentication error.',
            error: 'Internal server error',
        });
    }
};

/**
 * Optional auth middleware - attaches user if token exists but doesn't require it
 */
export const optionalAuthMiddleware = async (
    req: AuthRequest,
    _res: Response,
    next: NextFunction
): Promise<void> => {
    try {
        const authHeader = req.headers.authorization;

        if (authHeader && authHeader.startsWith('Bearer ')) {
            const token = authHeader.split(' ')[1];

            if (token) {
                const jwtSecret = process.env.JWT_SECRET || 'default-secret';
                const decoded = jwt.verify(token, jwtSecret) as UserPayload;
                req.user = decoded;
            }
        }
    } catch {
        // Silently ignore token errors for optional auth
    }

    next();
};
