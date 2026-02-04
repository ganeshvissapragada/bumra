/**
 * Snippets Page Component
 * Displays user's saved code snippets
 */

import React, { useState, useEffect, useCallback } from 'react';
import { useNavigate } from 'react-router-dom';
import MainLayout from '../components/Layout/MainLayout';
import SnippetList from '../components/Snippets/SnippetList';
import { ToastContainer } from '../components/common/Toast';
import Button from '../components/common/Button';
import { useAuth } from '../hooks/useAuth';
import { Snippet, Toast } from '../types';
import { getSnippets, deleteSnippet } from '../services/snippetService';

const SnippetsPage: React.FC = () => {
    const navigate = useNavigate();
    const { isAuthenticated, isLoading: authLoading } = useAuth();

    const [snippets, setSnippets] = useState<Snippet[]>([]);
    const [isLoading, setIsLoading] = useState(true);
    const [deletingId, setDeletingId] = useState<string | undefined>();
    const [toasts, setToasts] = useState<Toast[]>([]);

    // Redirect if not authenticated
    useEffect(() => {
        if (!authLoading && !isAuthenticated) {
            navigate('/login');
        }
    }, [isAuthenticated, authLoading, navigate]);

    // Fetch snippets
    useEffect(() => {
        const fetchSnippets = async () => {
            if (!isAuthenticated) return;

            try {
                const response = await getSnippets();
                setSnippets(response.snippets);
            } catch (error) {
                addToast('error', 'Failed to load snippets');
            } finally {
                setIsLoading(false);
            }
        };

        if (isAuthenticated) {
            fetchSnippets();
        }
    }, [isAuthenticated]);

    const addToast = useCallback((type: Toast['type'], message: string) => {
        const id = Date.now().toString();
        setToasts((prev) => [...prev, { id, type, message }]);
    }, []);

    const removeToast = useCallback((id: string) => {
        setToasts((prev) => prev.filter((t) => t.id !== id));
    }, []);

    const handleLoad = useCallback((snippet: Snippet) => {
        navigate('/', { state: { snippet } });
    }, [navigate]);

    const handleEdit = useCallback((snippet: Snippet) => {
        navigate('/', { state: { snippet } });
    }, [navigate]);

    const handleDelete = useCallback(async (id: string) => {
        setDeletingId(id);
        try {
            await deleteSnippet(id);
            setSnippets((prev) => prev.filter((s) => s._id !== id));
            addToast('success', 'Snippet deleted successfully');
        } catch (error) {
            addToast('error', 'Failed to delete snippet');
        } finally {
            setDeletingId(undefined);
        }
    }, [addToast]);

    if (authLoading) {
        return (
            <MainLayout>
                <div className="flex items-center justify-center h-full">
                    <div className="animate-spin rounded-full h-8 w-8 border-t-2 border-b-2 border-primary-500"></div>
                </div>
            </MainLayout>
        );
    }

    return (
        <MainLayout>
            <div className="max-w-7xl mx-auto px-4 py-8">
                {/* Header */}
                <div className="flex items-center justify-between mb-8">
                    <div>
                        <h1 className="text-3xl font-bold text-white mb-2">My Snippets</h1>
                        <p className="text-gray-400">
                            {snippets.length === 0
                                ? 'No snippets saved yet'
                                : `${snippets.length} snippet${snippets.length !== 1 ? 's' : ''} saved`}
                        </p>
                    </div>
                    <Button
                        variant="primary"
                        onClick={() => navigate('/')}
                        leftIcon={
                            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
                            </svg>
                        }
                    >
                        New Code
                    </Button>
                </div>

                {/* Snippet List */}
                <SnippetList
                    snippets={snippets}
                    isLoading={isLoading}
                    onLoad={handleLoad}
                    onEdit={handleEdit}
                    onDelete={handleDelete}
                    deletingId={deletingId}
                />
            </div>

            {/* Toast Container */}
            <ToastContainer toasts={toasts} onClose={removeToast} />
        </MainLayout>
    );
};

export default SnippetsPage;
