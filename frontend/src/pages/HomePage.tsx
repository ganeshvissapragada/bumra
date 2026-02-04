/**
 * Home Page Component
 * Main IDE page with code editor, input, and output panels
 */

import React, { useState, useCallback, useEffect } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import MainLayout from '../components/Layout/MainLayout';
import Sidebar from '../components/Layout/Sidebar';
import CodeEditor from '../components/Editor/CodeEditor';
import LanguageSelector from '../components/Editor/LanguageSelector';
import InputPanel from '../components/Panels/InputPanel';
import OutputPanel from '../components/Panels/OutputPanel';
import Button from '../components/common/Button';
import { ToastContainer } from '../components/common/Toast';
import { useAuth } from '../hooks/useAuth';
import { useExecute } from '../hooks/useExecute';
import { Language, Toast, Snippet } from '../types';
import { DEFAULT_CODE, STORAGE_KEYS } from '../utils/constants';
import { createSnippet, updateSnippet } from '../services/snippetService';

const HomePage: React.FC = () => {
    const navigate = useNavigate();
    const location = useLocation();
    const { isAuthenticated } = useAuth();
    const { isRunning, result, execute, reset } = useExecute();

    // Editor state
    const [code, setCode] = useState<string>(DEFAULT_CODE.python);
    const [language, setLanguage] = useState<Language>('python');
    const [input, setInput] = useState<string>('');
    const [toasts, setToasts] = useState<Toast[]>([]);

    // Save modal state
    const [showSaveModal, setShowSaveModal] = useState(false);
    const [snippetTitle, setSnippetTitle] = useState('');
    const [isSaving, setIsSaving] = useState(false);
    const [isPublic, setIsPublic] = useState(false);
    const [currentSnippetId, setCurrentSnippetId] = useState<string | null>(null);

    // Load snippet from navigation state
    useEffect(() => {
        const state = location.state as { snippet?: Snippet } | null;
        if (state?.snippet) {
            setCode(state.snippet.code);
            setLanguage(state.snippet.language);
            setInput(state.snippet.input || '');
            setCurrentSnippetId(state.snippet._id);
            setSnippetTitle(state.snippet.title);
            setIsPublic(state.snippet.isPublic);
            // Clear navigation state
            window.history.replaceState({}, document.title);
        }
    }, [location.state]);

    // Load saved editor state from localStorage
    useEffect(() => {
        const savedState = localStorage.getItem(STORAGE_KEYS.EDITOR_STATE);
        if (savedState && !location.state) {
            try {
                const { code: savedCode, language: savedLang, input: savedInput } = JSON.parse(savedState);
                if (savedCode) setCode(savedCode);
                if (savedLang) setLanguage(savedLang);
                if (savedInput) setInput(savedInput);
            } catch {
                // Ignore parse errors
            }
        }
    }, []);

    // Save editor state to localStorage
    useEffect(() => {
        const state = { code, language, input };
        localStorage.setItem(STORAGE_KEYS.EDITOR_STATE, JSON.stringify(state));
    }, [code, language, input]);

    const addToast = useCallback((type: Toast['type'], message: string) => {
        const id = Date.now().toString();
        setToasts((prev) => [...prev, { id, type, message }]);
    }, []);

    const removeToast = useCallback((id: string) => {
        setToasts((prev) => prev.filter((t) => t.id !== id));
    }, []);

    const handleLanguageChange = useCallback((newLanguage: Language) => {
        setLanguage(newLanguage);
        setCode(DEFAULT_CODE[newLanguage]);
        reset();
    }, [reset]);

    const handleNewFile = useCallback(() => {
        setCode(DEFAULT_CODE[language]);
        setInput('');
        setCurrentSnippetId(null);
        setSnippetTitle('');
        setIsPublic(false);
        reset();
    }, [language, reset]);

    const handleRun = useCallback(async () => {
        if (!isAuthenticated) {
            addToast('warning', 'Please login to run code');
            navigate('/login');
            return;
        }

        if (!code.trim()) {
            addToast('error', 'Please enter some code to run');
            return;
        }

        await execute(code, language, input);
    }, [isAuthenticated, code, language, input, execute, addToast, navigate]);

    const handleSave = useCallback(() => {
        if (!isAuthenticated) {
            addToast('warning', 'Please login to save snippets');
            navigate('/login');
            return;
        }

        if (!code.trim()) {
            addToast('error', 'Cannot save empty code');
            return;
        }

        setShowSaveModal(true);
    }, [isAuthenticated, code, addToast, navigate]);

    const handleSaveSubmit = useCallback(async () => {
        if (!snippetTitle.trim()) {
            addToast('error', 'Please enter a title');
            return;
        }

        setIsSaving(true);
        try {
            if (currentSnippetId) {
                await updateSnippet(currentSnippetId, {
                    title: snippetTitle,
                    code,
                    language,
                    input,
                    isPublic,
                });
                addToast('success', 'Snippet updated successfully');
            } else {
                const response = await createSnippet({
                    title: snippetTitle,
                    code,
                    language,
                    input,
                    isPublic,
                });
                setCurrentSnippetId(response.snippet._id);
                addToast('success', 'Snippet saved successfully');
            }
            setShowSaveModal(false);
        } catch (error) {
            addToast('error', 'Failed to save snippet');
        } finally {
            setIsSaving(false);
        }
    }, [snippetTitle, currentSnippetId, code, language, input, isPublic, addToast]);

    return (
        <MainLayout>
            <div className="flex h-full">
                {/* Sidebar */}
                <Sidebar
                    selectedLanguage={language}
                    onLanguageChange={handleLanguageChange}
                    onNewFile={handleNewFile}
                    onSave={handleSave}
                    canSave={isAuthenticated && code.trim().length > 0}
                />

                {/* Main Content */}
                <div className="flex-1 flex flex-col overflow-hidden">
                    {/* Toolbar */}
                    <div className="h-12 bg-dark-200 border-b border-dark-400 flex items-center justify-between px-4">
                        <div className="flex items-center gap-4">
                            <LanguageSelector
                                selectedLanguage={language}
                                onLanguageChange={handleLanguageChange}
                                disabled={isRunning}
                            />
                            {currentSnippetId && (
                                <span className="text-sm text-gray-400">
                                    Editing: <span className="text-primary-400">{snippetTitle}</span>
                                </span>
                            )}
                        </div>
                        <div className="flex items-center gap-2">
                            <Button
                                variant="primary"
                                onClick={handleRun}
                                isLoading={isRunning}
                                leftIcon={
                                    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14.752 11.168l-3.197-2.132A1 1 0 0010 9.87v4.263a1 1 0 001.555.832l3.197-2.132a1 1 0 000-1.664z" />
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                                    </svg>
                                }
                            >
                                Run
                            </Button>
                        </div>
                    </div>

                    {/* Editor and Panels */}
                    <div className="flex-1 flex overflow-hidden">
                        {/* Editor Section */}
                        <div className="flex-1 p-4">
                            <CodeEditor
                                code={code}
                                language={language}
                                onChange={setCode}
                                readOnly={isRunning}
                            />
                        </div>

                        {/* Right Panel */}
                        <div className="w-96 flex flex-col gap-4 p-4 border-l border-dark-400 bg-dark-100">
                            {/* Input Panel */}
                            <div className="h-48">
                                <InputPanel
                                    value={input}
                                    onChange={setInput}
                                    disabled={isRunning}
                                />
                            </div>

                            {/* Output Panel */}
                            <div className="flex-1">
                                <OutputPanel
                                    output={result?.output || ''}
                                    error={result?.error || ''}
                                    isRunning={isRunning}
                                    executionTime={result?.executionTime || null}
                                    status={result?.status || null}
                                />
                            </div>
                        </div>
                    </div>
                </div>
            </div>

            {/* Save Modal */}
            {showSaveModal && (
                <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
                    <div className="bg-dark-200 rounded-xl border border-dark-400 p-6 max-w-md w-full animate-fade-in">
                        <h2 className="text-xl font-semibold text-white mb-4">
                            {currentSnippetId ? 'Update Snippet' : 'Save Snippet'}
                        </h2>
                        <div className="mb-4">
                            <label htmlFor="snippetTitle" className="block text-sm font-medium text-gray-300 mb-2">
                                Title
                            </label>
                            <input
                                type="text"
                                id="snippetTitle"
                                value={snippetTitle}
                                onChange={(e) => setSnippetTitle(e.target.value)}
                                placeholder="My awesome code"
                                className="w-full px-4 py-3 bg-dark-300 border border-dark-500 rounded-lg text-gray-200 focus:outline-none focus:ring-2 focus:ring-primary-500"
                            />
                        </div>
                        <div className="mb-6 flex items-center justify-between">
                            <div>
                                <h4 className="text-sm font-medium text-white">Public Snippet</h4>
                                <p className="text-xs text-gray-400">Anyone with the link can view</p>
                            </div>
                            <button
                                type="button"
                                onClick={() => setIsPublic(!isPublic)}
                                className={`relative inline-flex h-6 w-11 items-center rounded-full transition-colors focus:outline-none ${isPublic ? 'bg-primary-500' : 'bg-dark-500'
                                    }`}
                            >
                                <span
                                    className={`inline-block h-4 w-4 transform rounded-full bg-white transition-transform ${isPublic ? 'translate-x-6' : 'translate-x-1'
                                        }`}
                                />
                            </button>
                        </div>
                        <div className="flex gap-3">
                            <Button
                                variant="secondary"
                                onClick={() => setShowSaveModal(false)}
                                className="flex-1"
                            >
                                Cancel
                            </Button>
                            <Button
                                variant="primary"
                                onClick={handleSaveSubmit}
                                isLoading={isSaving}
                                className="flex-1"
                            >
                                {currentSnippetId ? 'Update' : 'Save'}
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

export default HomePage;
