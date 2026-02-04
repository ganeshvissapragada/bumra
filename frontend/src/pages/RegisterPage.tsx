/**
 * Register Page Component
 */

import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import RegisterForm from '../components/Auth/RegisterForm';
import { useAuth } from '../hooks/useAuth';

const RegisterPage: React.FC = () => {
    const navigate = useNavigate();
    const { register, isAuthenticated, isLoading: authLoading } = useAuth();
    const [error, setError] = useState<string>('');
    const [isLoading, setIsLoading] = useState(false);

    // Redirect if already authenticated
    useEffect(() => {
        if (!authLoading && isAuthenticated) {
            navigate('/');
        }
    }, [isAuthenticated, authLoading, navigate]);

    const handleSubmit = async (name: string, email: string, password: string) => {
        setError('');
        setIsLoading(true);

        try {
            await register({ name, email, password });
            navigate('/');
        } catch (err) {
            setError(err instanceof Error ? err.message : 'Registration failed. Please try again.');
        } finally {
            setIsLoading(false);
        }
    };

    if (authLoading) {
        return (
            <div className="min-h-screen bg-dark-100 flex items-center justify-center">
                <div className="animate-spin rounded-full h-8 w-8 border-t-2 border-b-2 border-primary-500"></div>
            </div>
        );
    }

    return (
        <div className="min-h-screen bg-dark-100 flex items-center justify-center p-4">
            {/* Background decoration */}
            <div className="absolute inset-0 overflow-hidden pointer-events-none">
                <div className="absolute top-1/4 right-1/4 w-96 h-96 bg-primary-500/10 rounded-full blur-3xl"></div>
                <div className="absolute bottom-1/4 left-1/4 w-96 h-96 bg-purple-500/10 rounded-full blur-3xl"></div>
            </div>

            {/* Form Container */}
            <div className="relative z-10 w-full max-w-md">
                <div className="bg-dark-200/80 backdrop-blur-xl rounded-2xl border border-dark-400 p-8 shadow-2xl">
                    <RegisterForm
                        onSubmit={handleSubmit}
                        error={error}
                        isLoading={isLoading}
                    />
                </div>
            </div>
        </div>
    );
};

export default RegisterPage;
