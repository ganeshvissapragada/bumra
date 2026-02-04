/**
 * Authentication Context
 * Provides authentication state and methods to the application
 */

import React, { createContext, useContext, useState, useEffect, useCallback } from 'react';
import { User, LoginCredentials, RegisterCredentials } from '../types';
import * as authService from '../services/authService';

interface AuthContextType {
    user: User | null;
    isAuthenticated: boolean;
    isLoading: boolean;
    login: (credentials: LoginCredentials) => Promise<void>;
    register: (credentials: RegisterCredentials) => Promise<void>;
    logout: () => void;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export const AuthProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
    const [user, setUser] = useState<User | null>(null);
    const [isLoading, setIsLoading] = useState(true);

    // Check for existing session on mount
    useEffect(() => {
        const initAuth = async () => {
            const storedUser = authService.getStoredUser();
            const token = authService.getStoredToken();

            if (token && storedUser) {
                try {
                    // Verify token is still valid
                    const response = await authService.getMe();
                    setUser(response.user);
                } catch {
                    // Token invalid, clear auth data
                    authService.clearAuthData();
                    setUser(null);
                }
            }
            setIsLoading(false);
        };

        initAuth();
    }, []);

    const login = useCallback(async (credentials: LoginCredentials) => {
        const response = await authService.login(credentials);

        if (response.success && response.token && response.user) {
            authService.saveAuthData(response.token, response.user);
            setUser(response.user);
        } else {
            throw new Error(response.message || 'Login failed');
        }
    }, []);

    const register = useCallback(async (credentials: RegisterCredentials) => {
        const response = await authService.register(credentials);

        if (response.success && response.token && response.user) {
            authService.saveAuthData(response.token, response.user);
            setUser(response.user);
        } else {
            throw new Error(response.message || 'Registration failed');
        }
    }, []);

    const logout = useCallback(() => {
        authService.clearAuthData();
        setUser(null);
    }, []);

    const value: AuthContextType = {
        user,
        isAuthenticated: !!user,
        isLoading,
        login,
        register,
        logout,
    };

    return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
};

export const useAuth = (): AuthContextType => {
    const context = useContext(AuthContext);
    if (context === undefined) {
        throw new Error('useAuth must be used within an AuthProvider');
    }
    return context;
};

export default AuthContext;
