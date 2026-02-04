/**
 * Sidebar Component
 * Side panel for snippets and quick actions
 */

import React from 'react';
import { Language } from '../../types';
import { LANGUAGES, DEFAULT_CODE } from '../../utils/constants';

interface SidebarProps {
    selectedLanguage: Language;
    onLanguageChange: (language: Language) => void;
    onNewFile: () => void;
    onSave: () => void;
    canSave: boolean;
}

const Sidebar: React.FC<SidebarProps> = ({
    selectedLanguage,
    onLanguageChange,
    onNewFile,
    onSave,
    canSave,
}) => {
    return (
        <div className="w-14 bg-dark-200 border-r border-dark-400 flex flex-col items-center py-4 gap-2">
            {/* New File */}
            <button
                onClick={onNewFile}
                className="w-10 h-10 flex items-center justify-center text-gray-400 hover:text-white hover:bg-dark-400 rounded-lg transition-colors"
                title="New File"
            >
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
                </svg>
            </button>

            {/* Save */}
            <button
                onClick={onSave}
                disabled={!canSave}
                className={`w-10 h-10 flex items-center justify-center rounded-lg transition-colors ${canSave
                        ? 'text-gray-400 hover:text-white hover:bg-dark-400'
                        : 'text-gray-600 cursor-not-allowed'
                    }`}
                title="Save Snippet"
            >
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7H5a2 2 0 00-2 2v9a2 2 0 002 2h14a2 2 0 002-2V9a2 2 0 00-2-2h-3m-1 4l-3 3m0 0l-3-3m3 3V4" />
                </svg>
            </button>

            <div className="border-t border-dark-400 w-8 my-2" />

            {/* Language Icons */}
            {LANGUAGES.map((lang) => (
                <button
                    key={lang.id}
                    onClick={() => onLanguageChange(lang.id)}
                    className={`w-10 h-10 flex items-center justify-center rounded-lg transition-all text-xs font-bold ${selectedLanguage === lang.id
                            ? 'bg-primary-500/20 text-primary-400 ring-1 ring-primary-500/50'
                            : 'text-gray-500 hover:text-gray-300 hover:bg-dark-400'
                        }`}
                    title={lang.name}
                >
                    {lang.id === 'cpp' ? 'C++' : lang.name.slice(0, 2).toUpperCase()}
                </button>
            ))}
        </div>
    );
};

export default Sidebar;
