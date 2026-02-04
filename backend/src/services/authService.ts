/**
 * Authentication Service
 * Handles user registration, login, and JWT token generation
 */

import jwt from 'jsonwebtoken';
import User, { IUserDocument } from '../models/User';
import { RegisterInput, LoginInput, AuthResponse, UserPayload, AppError } from '../types';

/**
 * Generate JWT token for a user
 * @param user - The user document
 * @returns JWT token string
 */
const generateToken = (user: IUserDocument): string => {
    const payload: UserPayload = {
        id: user._id.toString(),
        email: user.email,
        name: user.name,
    };

    const secret = process.env.JWT_SECRET || 'default-secret';
    const expiresIn = process.env.JWT_EXPIRES_IN || '7d';

    return jwt.sign(payload, secret, { expiresIn });
};

/**
 * Register a new user
 * @param input - Registration input (email, password, name)
 * @returns AuthResponse with token and user info
 */
export const registerUser = async (input: RegisterInput): Promise<AuthResponse> => {
    const { email, password, name } = input;

    // Check if user already exists
    const existingUser = await User.findOne({ email: email.toLowerCase() });

    if (existingUser) {
        throw new AppError('User with this email already exists', 400);
    }

    // Validate password length
    if (password.length < 6) {
        throw new AppError('Password must be at least 6 characters long', 400);
    }

    // Create new user
    const user = await User.create({
        email: email.toLowerCase(),
        password,
        name,
    });

    // Generate token
    const token = generateToken(user);

    return {
        success: true,
        message: 'User registered successfully',
        token,
        user: {
            id: user._id.toString(),
            email: user.email,
            name: user.name,
        },
    };
};

/**
 * Login a user
 * @param input - Login input (email, password)
 * @returns AuthResponse with token and user info
 */
export const loginUser = async (input: LoginInput): Promise<AuthResponse> => {
    const { email, password } = input;

    // Find user by email and include password field
    const user = await User.findOne({ email: email.toLowerCase() }).select('+password');

    if (!user) {
        throw new AppError('Invalid email or password', 401);
    }

    // Compare passwords
    const isMatch = await user.comparePassword(password);

    if (!isMatch) {
        throw new AppError('Invalid email or password', 401);
    }

    // Generate token
    const token = generateToken(user);

    return {
        success: true,
        message: 'Login successful',
        token,
        user: {
            id: user._id.toString(),
            email: user.email,
            name: user.name,
        },
    };
};

/**
 * Get user by ID
 * @param userId - The user's ID
 * @returns User document or null
 */
export const getUserById = async (userId: string): Promise<IUserDocument | null> => {
    return User.findById(userId);
};

/**
 * Verify JWT token and return user payload
 * @param token - JWT token string
 * @returns UserPayload or null
 */
export const verifyToken = (token: string): UserPayload | null => {
    try {
        const secret = process.env.JWT_SECRET || 'default-secret';
        const decoded = jwt.verify(token, secret) as UserPayload;
        return decoded;
    } catch {
        return null;
    }
};
