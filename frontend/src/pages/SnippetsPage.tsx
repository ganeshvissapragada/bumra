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
import { getSnippets, deleteSnippet, updateSnippet } from '../services/snippetService';

const SnippetsPage: React.FC = () => {
    const navigate = useNavigate();
    const { isAuthenticated, isLoading: authLoading } = useAuth();

    const [snippets, setSnippets] = useState<Snippet[]>([]);
    const [isLoading, setIsLoading] = useState(true);
    const [deletingId, setDeletingId] = useState<string | undefined>();
    const [toasts, setToasts] = useState<Toast[]>([]);

    // Edit details state
    const [editingSnippet, setEditingSnippet] = useState<Snippet | null>(null);
    const [newTitle, setNewTitle] = useState('');
    const [newIsPublic, setNewIsPublic] = useState(false);
    const [isUpdating, setIsUpdating] = useState(false);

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

    const handleEditDetails = useCallback((snippet: Snippet) => {
        setEditingSnippet(snippet);
        setNewTitle(snippet.title);
        setNewIsPublic(snippet.isPublic);
    }, []);

    const handleUpdateDetails = useCallback(async () => {
        if (!editingSnippet) return;
        if (!newTitle.trim()) {
            addToast('error', 'Title is required');
            return;
        }

        setIsUpdating(true);
        try {
            const response = await updateSnippet(editingSnippet._id, {
                title: newTitle,
                isPublic: newIsPublic,
            });

            setSnippets((prev) =>
                prev.map((s) => (s._id === editingSnippet._id ? response.snippet : s))
            );
            addToast('success', 'Snippet updated successfully');
            setEditingSnippet(null);
        } catch (error) {
            addToast('error', 'Failed to update snippet');
        } finally {
            setIsUpdating(false);
        }
    }, [editingSnippet, newTitle, newIsPublic, addToast]);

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
                    onEditDetails={handleEditDetails}
                    onDelete={handleDelete}
                    deletingId={deletingId}
                />
            </div>

            {/* Edit Modal */}
            {editingSnippet && (
                <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
                    <div className="bg-dark-200 rounded-xl border border-dark-400 p-6 max-w-md w-full animate-fade-in text-left">
                        <h2 className="text-xl font-semibold text-white mb-4">Edit Snippet Details</h2>
                        <div className="mb-4 text-left">
                            <label htmlFor="editTitle" className="block text-sm font-medium text-gray-300 mb-2">
                                Title
                            </label>
                            <input
                                type="text"
                                id="editTitle"
                                value={newTitle}
                                onChange={(e) => setNewTitle(e.target.value)}
                                className="w-full px-4 py-3 bg-dark-300 border border-dark-500 rounded-lg text-gray-200 focus:outline-none focus:ring-2 focus:ring-primary-500"
                            />
                        </div>
                        <div className="mb-6 flex items-center justify-between text-left">
                            <div>
                                <h4 className="text-sm font-medium text-white">Public Snippet</h4>
                                <p className="text-xs text-gray-400">Anyone with the link can view</p>
                            </div>
                            <button
                                type="button"
                                onClick={() => setNewIsPublic(!newIsPublic)}
                                className={`relative inline-flex h-6 w-11 items-center rounded-full transition-colors focus:outline-none ${newIsPublic ? 'bg-primary-500' : 'bg-dark-500'
                                    }`}
                            >
                                <span
                                    className={`inline-block h-4 w-4 transform rounded-full bg-white transition-transform ${newIsPublic ? 'translate-x-6' : 'translate-x-1'
                                        }`}
                                />
                            </button>
                        </div>
                        <div className="flex gap-3">
                            <Button
                                variant="secondary"
                                onClick={() => setEditingSnippet(null)}
                                className="flex-1"
                            >
                                Cancel
                            </Button>
                            <Button
                                variant="primary"
                                onClick={handleUpdateDetails}
                                isLoading={isUpdating}
                                className="flex-1"
                            >
                                Update
                            </Button>
                        </div>
                    </div>
                </div>
            )}

            {/* Toast Container */}
            <ToastContainer toasts={toasts} onClose={removeToast} />
        </MainLayout>
    );
};

export default SnippetsPage;
