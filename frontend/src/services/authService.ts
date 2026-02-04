/**
 * Authentication Service
 * Handles API calls for user authentication
 */

import api from '../api/axios';
import { AuthResponse, LoginCredentials, RegisterCredentials, User } from '../types';
import { STORAGE_KEYS } from '../utils/constants';

/**
 * Register a new user
 */
export const register = async (
    credentials: RegisterCredentials
): Promise<AuthResponse> => {
    const response = await api.post<AuthResponse>('/auth/register', credentials);
    return response.data;
};

/**
 * Login a user
 */
export const login = async (
    credentials: LoginCredentials
): Promise<AuthResponse> => {
    const response = await api.post<AuthResponse>('/auth/login', credentials);
    return response.data;
};

/**
 * Get current user profile
 */
export const getMe = async (): Promise<{ success: boolean; user: User }> => {
    const response = await api.get<{ success: boolean; user: User }>('/auth/me');
    return response.data;
};

/**
 * Save auth data to local storage
 */
export const saveAuthData = (token: string, user: User): void => {
    localStorage.setItem(STORAGE_KEYS.TOKEN, token);
    localStorage.setItem(STORAGE_KEYS.USER, JSON.stringify(user));
};

/**
 * Clear auth data from local storage
 */
export const clearAuthData = (): void => {
    localStorage.removeItem(STORAGE_KEYS.TOKEN);
    localStorage.removeItem(STORAGE_KEYS.USER);
};

/**
 * Get stored auth token
 */
export const getStoredToken = (): string | null => {
    return localStorage.getItem(STORAGE_KEYS.TOKEN);
};

/**
 * Get stored user data
 */
export const getStoredUser = (): User | null => {
    const userData = localStorage.getItem(STORAGE_KEYS.USER);
    if (userData) {
        try {
            return JSON.parse(userData) as User;
        } catch {
            return null;
        }
    }
    return null;
};

/**
 * Check if user is authenticated
 */
export const isAuthenticated = (): boolean => {
    return !!getStoredToken();
};
