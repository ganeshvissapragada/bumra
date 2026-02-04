/**
 * Input Panel Component
 * Text area for program input (stdin)
 */

import React from 'react';

interface InputPanelProps {
    value: string;
    onChange: (value: string) => void;
    disabled?: boolean;
}

const InputPanel: React.FC<InputPanelProps> = ({
    value,
    onChange,
    disabled = false,
}) => {
    return (
        <div className="flex flex-col h-full">
            {/* Header */}
            <div className="flex items-center justify-between px-4 py-2 bg-dark-300 border-b border-dark-400 rounded-t-lg">
                <div className="flex items-center gap-2">
                    <svg
                        className="w-4 h-4 text-primary-400"
                        fill="none"
                        stroke="currentColor"
                        viewBox="0 0 24 24"
                    >
                        <path
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            strokeWidth={2}
                            d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z"
                        />
                    </svg>
                    <span className="text-sm font-medium text-gray-300">Input</span>
                </div>
                <span className="text-xs text-gray-500">stdin</span>
            </div>

            {/* Input Area */}
            <div className="flex-1 bg-dark-200 rounded-b-lg border border-t-0 border-dark-400 overflow-hidden">
                <textarea
                    value={value}
                    onChange={(e) => onChange(e.target.value)}
                    disabled={disabled}
                    placeholder="Enter input here... (one value per line)"
                    className="w-full h-full p-4 bg-transparent text-gray-200 text-sm font-mono resize-none focus:outline-none placeholder-gray-600 disabled:opacity-50"
                    spellCheck={false}
                />
            </div>
        </div>
    );
};

export default InputPanel;
