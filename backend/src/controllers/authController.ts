/**
 * Auth Controller
 * Handles HTTP requests for authentication endpoints
 */

import { Request, Response } from 'express';
import { registerUser, loginUser } from '../services/authService';
import { RegisterInput, LoginInput, AuthRequest } from '../types';

/**
 * Register a new user
 * POST /api/auth/register
 */
export const register = async (req: Request, res: Response): Promise<void> => {
    try {
        const { email, password, name } = req.body as RegisterInput;

        // Validate required fields
        if (!email || !password || !name) {
            res.status(400).json({
                success: false,
                message: 'Please provide email, password, and name',
            });
            return;
        }

        // Validate email format
        const emailRegex = /^\S+@\S+\.\S+$/;
        if (!emailRegex.test(email)) {
            res.status(400).json({
                success: false,
                message: 'Please provide a valid email address',
            });
            return;
        }

        const result = await registerUser({ email, password, name });

        res.status(201).json(result);
    } catch (error) {
        const message = error instanceof Error ? error.message : 'Registration failed';
        const statusCode = message.includes('already exists') ? 400 : 500;

        res.status(statusCode).json({
            success: false,
            message,
        });
    }
};

/**
 * Login a user
 * POST /api/auth/login
 */
export const login = async (req: Request, res: Response): Promise<void> => {
    try {
        const { email, password } = req.body as LoginInput;

        // Validate required fields
        if (!email || !password) {
            res.status(400).json({
                success: false,
                message: 'Please provide email and password',
            });
            return;
        }

        const result = await loginUser({ email, password });

        res.status(200).json(result);
    } catch (error) {
        const message = error instanceof Error ? error.message : 'Login failed';
        const statusCode = message.includes('Invalid') ? 401 : 500;

        res.status(statusCode).json({
            success: false,
            message,
        });
    }
};

/**
 * Get current user profile
 * GET /api/auth/me
 */
export const getMe = async (req: AuthRequest, res: Response): Promise<void> => {
    try {
        if (!req.user) {
            res.status(401).json({
                success: false,
                message: 'Not authenticated',
            });
            return;
        }

        res.status(200).json({
            success: true,
            user: {
                id: req.user.id,
                email: req.user.email,
                name: req.user.name,
            },
        });
    } catch (error) {
        res.status(500).json({
            success: false,
            message: 'Failed to get user profile',
        });
    }
};
