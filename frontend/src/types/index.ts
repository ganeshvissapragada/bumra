/**
 * TypeScript type definitions for the Online Compiler Frontend
 */

// Supported programming languages
export type Language = 'c' | 'cpp' | 'java' | 'python' | 'javascript';

// Language information
export interface LanguageInfo {
    id: Language;
    name: string;
    extension: string;
    monacoLanguage: string;
}

// User types
export interface User {
    id: string;
    email: string;
    name: string;
}

// Authentication types
export interface AuthResponse {
    success: boolean;
    message: string;
    token?: string;
    user?: User;
}

export interface LoginCredentials {
    email: string;
    password: string;
}

export interface RegisterCredentials {
    email: string;
    password: string;
    name: string;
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

// Snippet types
export interface Snippet {
    _id: string;
    userId: string;
    title: string;
    code: string;
    language: Language;
    input?: string;
    isPublic: boolean;
    createdAt: string;
    updatedAt: string;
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

// Theme type
export type Theme = 'dark' | 'light';

// Editor state
export interface EditorState {
    code: string;
    language: Language;
    input: string;
    output: string;
    error: string;
    isRunning: boolean;
    executionTime: number | null;
    status: ExecutionResult['status'] | null;
}

// Toast notification types
export type ToastType = 'success' | 'error' | 'info' | 'warning';

export interface Toast {
    id: string;
    type: ToastType;
    message: string;
    duration?: number;
}
