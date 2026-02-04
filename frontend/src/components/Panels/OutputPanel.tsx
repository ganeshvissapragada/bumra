/**
 * Output Panel Component
 * Display area for program output (stdout/stderr)
 */

import React from 'react';
import Spinner from '../common/Spinner';

interface OutputPanelProps {
    output: string;
    error: string;
    isRunning: boolean;
    executionTime: number | null;
    status: 'success' | 'error' | 'timeout' | 'compilation_error' | null;
}

const OutputPanel: React.FC<OutputPanelProps> = ({
    output,
    error,
    isRunning,
    executionTime,
    status,
}) => {
    const getStatusColor = () => {
        switch (status) {
            case 'success':
                return 'text-green-400';
            case 'error':
            case 'compilation_error':
                return 'text-red-400';
            case 'timeout':
                return 'text-yellow-400';
            default:
                return 'text-gray-400';
        }
    };

    const getStatusLabel = () => {
        switch (status) {
            case 'success':
                return 'Success';
            case 'error':
                return 'Runtime Error';
            case 'compilation_error':
                return 'Compilation Error';
            case 'timeout':
                return 'Timeout';
            default:
                return 'Ready';
        }
    };

    const getStatusIcon = () => {
        switch (status) {
            case 'success':
                return (
                    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                    </svg>
                );
            case 'error':
            case 'compilation_error':
                return (
                    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                    </svg>
                );
            case 'timeout':
                return (
                    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                    </svg>
                );
            default:
                return (
                    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                    </svg>
                );
        }
    };

    return (
        <div className="flex flex-col h-full">
            {/* Header */}
            <div className="flex items-center justify-between px-4 py-2 bg-dark-300 border-b border-dark-400 rounded-t-lg">
                <div className="flex items-center gap-2">
                    <svg
                        className="w-4 h-4 text-green-400"
                        fill="none"
                        stroke="currentColor"
                        viewBox="0 0 24 24"
                    >
                        <path
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            strokeWidth={2}
                            d="M8 9l3 3-3 3m5 0h3M5 20h14a2 2 0 002-2V6a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z"
                        />
                    </svg>
                    <span className="text-sm font-medium text-gray-300">Output</span>
                </div>
                <div className="flex items-center gap-3">
                    {executionTime !== null && (
                        <span className="text-xs text-gray-500">
                            {executionTime}ms
                        </span>
                    )}
                    <div className={`flex items-center gap-1.5 ${getStatusColor()}`}>
                        {isRunning ? (
                            <>
                                <Spinner size="sm" color="text-primary-400" />
                                <span className="text-xs font-medium">Running...</span>
                            </>
                        ) : (
                            <>
                                {getStatusIcon()}
                                <span className="text-xs font-medium">{getStatusLabel()}</span>
                            </>
                        )}
                    </div>
                </div>
            </div>

            {/* Output Area */}
            <div className="flex-1 bg-dark-200 rounded-b-lg border border-t-0 border-dark-400 overflow-auto">
                {isRunning ? (
                    <div className="flex items-center justify-center h-full">
                        <div className="flex flex-col items-center gap-3">
                            <Spinner size="lg" />
                            <p className="text-gray-400 text-sm">Executing code...</p>
                        </div>
                    </div>
                ) : (
                    <div className="p-4 font-mono text-sm">
                        {/* Standard Output */}
                        {output && (
                            <pre className="text-gray-200 whitespace-pre-wrap break-words">
                                {output}
                            </pre>
                        )}

                        {/* Error Output */}
                        {error && (
                            <pre className="text-red-400 whitespace-pre-wrap break-words mt-2">
                                {error}
                            </pre>
                        )}

                        {/* Empty State */}
                        {!output && !error && (
                            <p className="text-gray-500 italic">
                                Click "Run" to execute your code
                            </p>
                        )}
                    </div>
                )}
            </div>
        </div>
    );
};

export default OutputPanel;
