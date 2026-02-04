/**
 * Snippet Service
 * Handles API calls for code snippet management
 */

import api from '../api/axios';
import { Snippet, CreateSnippetInput, UpdateSnippetInput } from '../types';

interface SnippetsResponse {
    success: boolean;
    count: number;
    snippets: Snippet[];
}

interface SnippetResponse {
    success: boolean;
    message: string;
    snippet: Snippet;
}

/**
 * Get all snippets for the current user
 */
export const getSnippets = async (): Promise<SnippetsResponse> => {
    const response = await api.get<SnippetsResponse>('/snippets');
    return response.data;
};

/**
 * Get a single snippet by ID
 */
export const getSnippetById = async (id: string): Promise<SnippetResponse> => {
    const response = await api.get<SnippetResponse>(`/snippets/${id}`);
    return response.data;
};

/**
 * Create a new snippet
 */
export const createSnippet = async (
    input: CreateSnippetInput
): Promise<SnippetResponse> => {
    const response = await api.post<SnippetResponse>('/snippets', input);
    return response.data;
};

/**
 * Update a snippet
 */
export const updateSnippet = async (
    id: string,
    input: UpdateSnippetInput
): Promise<SnippetResponse> => {
    const response = await api.put<SnippetResponse>(`/snippets/${id}`, input);
    return response.data;
};

/**
 * Delete a snippet
 */
export const deleteSnippet = async (
    id: string
): Promise<{ success: boolean; message: string }> => {
    const response = await api.delete<{ success: boolean; message: string }>(
        `/snippets/${id}`
    );
    return response.data;
};
