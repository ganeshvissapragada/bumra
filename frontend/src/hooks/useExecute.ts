/**
 * useExecute Hook
 * Handles code execution state and API calls
 */

import { useState, useCallback } from 'react';
import { Language, ExecutionResult } from '../types';
import { executeCode } from '../services/executeService';

interface UseExecuteReturn {
    isRunning: boolean;
    result: ExecutionResult | null;
    error: string | null;
    execute: (code: string, language: Language, input?: string) => Promise<void>;
    reset: () => void;
}

export const useExecute = (): UseExecuteReturn => {
    const [isRunning, setIsRunning] = useState(false);
    const [result, setResult] = useState<ExecutionResult | null>(null);
    const [error, setError] = useState<string | null>(null);

    const execute = useCallback(async (
        code: string,
        language: Language,
        input?: string
    ) => {
        setIsRunning(true);
        setError(null);
        setResult(null);

        try {
            const response = await executeCode({ code, language, input });
            setResult(response);
        } catch (err) {
            const errorMessage = err instanceof Error ? err.message : 'Execution failed';
            setError(errorMessage);
            setResult({
                success: false,
                output: '',
                error: errorMessage,
                executionTime: 0,
                status: 'error',
            });
        } finally {
            setIsRunning(false);
        }
    }, []);

    const reset = useCallback(() => {
        setResult(null);
        setError(null);
        setIsRunning(false);
    }, []);

    return {
        isRunning,
        result,
        error,
        execute,
        reset,
    };
};

export default useExecute;
