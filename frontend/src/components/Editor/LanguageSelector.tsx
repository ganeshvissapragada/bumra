/**
 * Language Selector Component
 * Dropdown to select programming language
 */

import React from 'react';
import { Language, LanguageInfo } from '../../types';
import { LANGUAGES } from '../../utils/constants';

interface LanguageSelectorProps {
    selectedLanguage: Language;
    onLanguageChange: (language: Language) => void;
    disabled?: boolean;
}

const LanguageSelector: React.FC<LanguageSelectorProps> = ({
    selectedLanguage,
    onLanguageChange,
    disabled = false,
}) => {
    const selectedLang = LANGUAGES.find((l) => l.id === selectedLanguage);

    return (
        <div className="relative">
            <select
                value={selectedLanguage}
                onChange={(e) => onLanguageChange(e.target.value as Language)}
                disabled={disabled}
                className="appearance-none bg-dark-300 border border-dark-500 text-gray-200 py-2 pl-4 pr-10 rounded-lg text-sm font-medium focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-primary-500 cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed transition-colors hover:bg-dark-400"
            >
                {LANGUAGES.map((lang) => (
                    <option key={lang.id} value={lang.id}>
                        {lang.name}
                    </option>
                ))}
            </select>
            <div className="absolute inset-y-0 right-0 flex items-center pr-3 pointer-events-none">
                <svg
                    className="w-4 h-4 text-gray-400"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                >
                    <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d="M19 9l-7 7-7-7"
                    />
                </svg>
            </div>
        </div>
    );
};

export default LanguageSelector;
