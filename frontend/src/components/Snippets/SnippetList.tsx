/**
 * Snippet List Component
 * Displays a grid of snippet cards
 */

import React from 'react';
import { Snippet } from '../../types';
import SnippetCard from './SnippetCard';
import Spinner from '../common/Spinner';

interface SnippetListProps {
    snippets: Snippet[];
    isLoading: boolean;
    onLoad: (snippet: Snippet) => void;
    onEdit: (snippet: Snippet) => void;
    onEditDetails: (snippet: Snippet) => void;
    onDelete: (id: string) => void;
    deletingId?: string;
}

const SnippetList: React.FC<SnippetListProps> = ({
    snippets,
    isLoading,
    onLoad,
    onEdit,
    onEditDetails,
    onDelete,
    deletingId,
}) => {
    if (isLoading) {
        return (
            <div className="flex items-center justify-center py-20">
                <Spinner size="lg" />
            </div>
        );
    }

    if (snippets.length === 0) {
        return (
            <div className="flex flex-col items-center justify-center py-20 text-center">
                <div className="w-20 h-20 bg-dark-300 rounded-full flex items-center justify-center mb-4">
                    <svg
                        className="w-10 h-10 text-gray-500"
                        fill="none"
                        stroke="currentColor"
                        viewBox="0 0 24 24"
                    >
                        <path
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            strokeWidth={2}
                            d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z"
                        />
                    </svg>
                </div>
                <h3 className="text-lg font-medium text-gray-300 mb-2">No Snippets Yet</h3>
                <p className="text-gray-500 max-w-sm">
                    Start coding and save your first snippet to see it here.
                </p>
            </div>
        );
    }

    return (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {snippets.map((snippet) => (
                <SnippetCard
                    key={snippet._id}
                    snippet={snippet}
                    onLoad={onLoad}
                    onEdit={onEdit}
                    onEditDetails={onEditDetails}
                    onDelete={onDelete}
                    isDeleting={deletingId === snippet._id}
                />
            ))}
        </div>
    );
};

export default SnippetList;
