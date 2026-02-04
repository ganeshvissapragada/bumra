/**
 * Snippet Card Component
 * Displays a single snippet with actions
 */

import React from 'react';
import { Snippet } from '../../types';
import { LANGUAGES } from '../../utils/constants';
import Button from '../common/Button';

interface SnippetCardProps {
    snippet: Snippet;
    onLoad: (snippet: Snippet) => void;
    onEdit: (snippet: Snippet) => void;
    onEditDetails: (snippet: Snippet) => void;
    onDelete: (id: string) => void;
    isDeleting?: boolean;
}

const SnippetCard: React.FC<SnippetCardProps> = ({
    snippet,
    onLoad,
    onEdit,
    onEditDetails,
    onDelete,
    isDeleting = false,
}) => {
    const language = LANGUAGES.find((l) => l.id === snippet.language);
    const formattedDate = new Date(snippet.updatedAt).toLocaleDateString('en-US', {
        year: 'numeric',
        month: 'short',
        day: 'numeric',
    });

    return (
        <div className="bg-dark-300 border border-dark-400 rounded-xl p-5 hover:border-dark-500 transition-all group">
            {/* Header */}
            <div className="flex items-start justify-between mb-3">
                <div className="flex-1 min-w-0">
                    <h3 className="text-lg font-semibold text-white truncate group-hover:text-primary-400 transition-colors">
                        {snippet.title}
                    </h3>
                    <div className="flex items-center gap-2 mt-1">
                        <span className="inline-flex items-center px-2 py-0.5 rounded text-xs font-medium bg-primary-500/20 text-primary-400">
                            {language?.name}
                        </span>
                        <span className={`inline-flex items-center px-2 py-0.5 rounded text-xs font-medium ${snippet.isPublic
                            ? 'bg-green-500/20 text-green-400'
                            : 'bg-gray-500/20 text-gray-400'
                            }`}>
                            {snippet.isPublic ? 'Public' : 'Private'}
                        </span>
                        <span className="text-xs text-gray-500">{formattedDate}</span>
                    </div>
                </div>
            </div>

            {/* Code Preview */}
            <div className="bg-dark-200 rounded-lg p-3 mb-4 overflow-hidden">
                <pre className="text-xs text-gray-400 font-mono line-clamp-3 overflow-hidden">
                    {snippet.code.slice(0, 200)}
                    {snippet.code.length > 200 && '...'}
                </pre>
            </div>

            {/* Actions */}
            <div className="flex items-center gap-2">
                <Button
                    variant="primary"
                    size="sm"
                    onClick={() => onLoad(snippet)}
                    className="flex-1"
                    title="Load snippet into editor"
                >
                    <svg className="w-4 h-4 mr-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14.752 11.168l-3.197-2.132A1 1 0 0010 9.87v4.263a1 1 0 001.555.832l3.197-2.132a1 1 0 000-1.664z" />
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                    </svg>
                    Open
                </Button>
                <Button
                    variant="secondary"
                    size="sm"
                    onClick={() => onEditDetails(snippet)}
                    title="Edit title and visibility"
                >
                    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z" />
                    </svg>
                </Button>
                <Button
                    variant="secondary"
                    size="sm"
                    onClick={() => onEdit(snippet)}
                    title="Load snippet into main editor"
                >
                    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 20l4-16m4 4l4 4-4 4M6 16l-4-4 4-4" />
                    </svg>
                </Button>
                {snippet.isPublic && (
                    <Button
                        variant="secondary"
                        size="sm"
                        onClick={() => {
                            const url = `${window.location.origin}/share/${snippet._id}`;
                            navigator.clipboard.writeText(url);
                            alert('Link copied to clipboard!');
                        }}
                        title="Copy share link"
                    >
                        <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8.684 13.342C8.886 12.938 9 12.482 9 12c0-.482-.114-.938-.316-1.342m0 2.684a3 3 0 110-2.684m0 2.684l6.632 3.316m-6.632-6l6.632-3.316m0 0a3 3 0 105.367-2.684 3 3 0 00-5.367 2.684zm0 9.316a3 3 0 105.368 2.684 3 3 0 00-5.368-2.684z" />
                        </svg>
                    </Button>
                )}
                <Button
                    variant="danger"
                    size="sm"
                    onClick={() => onDelete(snippet._id)}
                    isLoading={isDeleting}
                >
                    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
                    </svg>
                </Button>
            </div>
        </div>
    );
};

export default SnippetCard;
