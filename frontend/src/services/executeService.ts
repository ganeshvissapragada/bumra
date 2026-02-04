/**
 * Execution Service
 * Handles API calls for code execution
 */

import api from '../api/axios';
import { ExecutionRequest, ExecutionResult } from '../types';

/**
 * Execute code
 */
export const executeCode = async (
    request: ExecutionRequest
): Promise<ExecutionResult> => {
    const response = await api.post<ExecutionResult>('/execute', request);
    return response.data;
};

/**
 * Get supported languages
 */
export const getSupportedLanguages = async (): Promise<{
    success: boolean;
    languages: {
        id: string;
        name: string;
        extension: string;
        version: string;
    }[];
}> => {
    const response = await api.get('/execute/languages');
    return response.data;
};
