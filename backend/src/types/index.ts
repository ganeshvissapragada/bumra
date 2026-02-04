/**
 * TypeScript type definitions for the Online Compiler Backend
 */

import { Request } from 'express';

// Supported programming languages
export type Language = 'c' | 'cpp' | 'java' | 'python' | 'javascript';

// User-related types
export interface IUser {
    _id: string;
    email: string;
    password: string;
    name: string;
    createdAt: Date;
    updatedAt: Date;
}

export interface UserPayload {
    id: string;
    email: string;
    name: string;
}

export interface AuthRequest extends Request {
    user?: UserPayload;
}

// Authentication types
export interface RegisterInput {
    email: string;
    password: string;
    name: string;
}

export interface LoginInput {
    email: string;
    password: string;
}

export interface AuthResponse {
    success: boolean;
    message: string;
    token?: string;
    user?: {
        id: string;
        email: string;
        name: string;
    };
}

// Code execution types
export interface ExecutionRequest {
    code: string;
    language: Language;
    input?: string;
}

export interface ExecutionResult {
    success: boolean;
    output: string;
    error: string;
    executionTime: number;
    status: 'success' | 'error' | 'timeout' | 'compilation_error';
}

// Language configuration type
export interface LanguageConfig {
    extension: string;
    compile?: {
        command: string;
        args: (filename: string, outputFile: string) => string[];
    };
    run: {
        command: string;
        args: (filename: string) => string[];
    };
    needsCompilation: boolean;
}

// Snippet types
export interface ISnippet {
    _id: string;
    userId: string;
    title: string;
    code: string;
    language: Language;
    input?: string;
    isPublic: boolean;
    createdAt: Date;
    updatedAt: Date;
}

export interface CreateSnippetInput {
    title: string;
    code: string;
    language: Language;
    input?: string;
    isPublic?: boolean;
}

export interface UpdateSnippetInput {
    title?: string;
    code?: string;
    language?: Language;
    input?: string;
    isPublic?: boolean;
}

// API Response types
export interface ApiResponse<T = unknown> {
    success: boolean;
    message: string;
    data?: T;
    error?: string;
}

// Error types
export class AppError extends Error {
    statusCode: number;
    isOperational: boolean;

    constructor(message: string, statusCode: number) {
        super(message);
        this.statusCode = statusCode;
        this.isOperational = true;

        Error.captureStackTrace(this, this.constructor);
    }
}
