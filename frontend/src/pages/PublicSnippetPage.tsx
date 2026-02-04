/**
 * Public Snippet Page Component
 * Allows anyone to view a snippet via a shareable link
 */

import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import MainLayout from '../components/Layout/MainLayout';
import CodeEditor from '../components/Editor/CodeEditor';
import { Snippet } from '../types';
import { getSnippetById } from '../services/snippetService';
import { LANGUAGES } from '../utils/constants';

const PublicSnippetPage: React.FC = () => {
    const { id } = useParams<{ id: string }>();
    const navigate = useNavigate();
    const [snippet, setSnippet] = useState<Snippet | null>(null);
    const [isLoading, setIsLoading] = useState(true);
    const [error, setError] = useState<string | null>(null);

    useEffect(() => {
        const fetchSnippet = async () => {
            if (!id) return;
            try {
                const response = await getSnippetById(id);
                setSnippet(response.snippet);
            } catch (err) {
                setError('Snippet not found or is private');
            } finally {
                setIsLoading(false);
            }
        };

        fetchSnippet();
    }, [id]);

    if (isLoading) {
        return (
            <MainLayout>
                <div className="flex items-center justify-center h-full">
                    <div className="animate-spin rounded-full h-8 w-8 border-t-2 border-b-2 border-primary-500"></div>
                </div>
            </MainLayout>
        );
    }

    if (error || !snippet) {
        return (
            <MainLayout>
                <div className="flex flex-col items-center justify-center h-full text-center px-4">
                    <div className="bg-red-500/10 p-4 rounded-full mb-4">
                        <svg className="w-12 h-12 text-red-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" />
                        </svg>
                    </div>
                    <h2 className="text-2xl font-bold text-white mb-2">Snippet Not Available</h2>
                    <p className="text-gray-400 mb-8 max-w-md">
                        The snippet you are looking for might have been deleted or made private by the owner.
                    </p>
                    <button
                        onClick={() => navigate('/')}
                        className="px-6 py-2 bg-primary-600 hover:bg-primary-700 text-white rounded-lg font-medium transition-colors"
                    >
                        Go to Home
                    </button>
                </div>
            </MainLayout>
        );
    }

    const language = LANGUAGES.find((l) => l.id === snippet.language);

    return (
        <MainLayout>
            <div className="max-w-7xl mx-auto px-4 py-8 h-full flex flex-col">
                <div className="flex items-center justify-between mb-6">
                    <div>
                        <h1 className="text-2xl font-bold text-white mb-1">{snippet.title}</h1>
                        <div className="flex items-center gap-3">
                            <span className="inline-flex items-center px-2 py-0.5 rounded text-xs font-medium bg-primary-500/20 text-primary-400">
                                {language?.name}
                            </span>
                            <span className="text-sm text-gray-500">
                                Shared publicly
                            </span>
                        </div>
                    </div>
                    <button
                        onClick={() => navigate('/', { state: { snippet } })}
                        className="px-4 py-2 border border-dark-400 text-gray-300 hover:bg-dark-300 rounded-lg text-sm font-medium transition-colors flex items-center gap-2"
                    >
                        <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 16H6a2 2 0 01-2-2V6a2 2 0 012-2h8a2 2 0 012 2v2m-6 12h8a2 2 0 002-2v-8a2 2 0 00-2-2h-8a2 2 0 00-2 2v8a2 2 0 002 2z" />
                        </svg>
                        Copy to My Editor
                    </button>
                </div>

                <div className="flex-1 bg-dark-200 rounded-xl border border-dark-400 overflow-hidden relative">
                    <CodeEditor
                        code={snippet.code}
                        language={snippet.language}
                        onChange={() => { }}
                        readOnly={true}
                    />
                    <div className="absolute bottom-4 right-4 bg-dark-900/80 backdrop-blur-sm px-3 py-1.5 rounded-lg border border-dark-400 text-xs text-gray-400 pointer-events-none">
                        Read Only Mode
                    </div>
                </div>

                {snippet.input && (
                    <div className="mt-6">
                        <h3 className="text-sm font-medium text-gray-300 mb-2">Input</h3>
                        <div className="p-4 bg-dark-300 border border-dark-400 rounded-lg text-gray-400 font-mono text-sm whitespace-pre">
                            {snippet.input}
                        </div>
                    </div>
                )}
            </div>
        </MainLayout>
    );
};

export default PublicSnippetPage;
