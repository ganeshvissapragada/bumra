/**
 * Execute Controller
 * Handles HTTP requests for code execution endpoints
 */

import { Response } from 'express';
import { executeCode, validateLanguage } from '../services/executionService';
import { AuthRequest, ExecutionRequest } from '../types';

/**
 * Execute code
 * POST /api/execute
 */
export const execute = async (req: AuthRequest, res: Response): Promise<void> => {
    try {
        const { code, language, input } = req.body as ExecutionRequest;

        // Validate required fields
        if (!code) {
            res.status(400).json({
                success: false,
                message: 'Code is required',
                output: '',
                error: 'No code provided',
                executionTime: 0,
                status: 'error',
            });
            return;
        }

        if (!language) {
            res.status(400).json({
                success: false,
                message: 'Language is required',
                output: '',
                error: 'No language specified',
                executionTime: 0,
                status: 'error',
            });
            return;
        }

        // Validate and get language
        let validatedLanguage;
        try {
            validatedLanguage = validateLanguage(language);
        } catch (error) {
            const message = error instanceof Error ? error.message : 'Invalid language';
            res.status(400).json({
                success: false,
                message,
                output: '',
                error: message,
                executionTime: 0,
                status: 'error',
            });
            return;
        }

        // Execute the code
        const result = await executeCode(code, validatedLanguage, input);

        res.status(200).json(result);
    } catch (error) {
        const message = error instanceof Error ? error.message : 'Execution failed';

        res.status(500).json({
            success: false,
            message,
            output: '',
            error: message,
            executionTime: 0,
            status: 'error',
        });
    }
};

/**
 * Get supported languages
 * GET /api/execute/languages
 */
export const getSupportedLanguages = async (
    _req: AuthRequest,
    res: Response
): Promise<void> => {
    const languages = [
        {
            id: 'c',
            name: 'C',
            extension: '.c',
            version: 'GCC',
        },
        {
            id: 'cpp',
            name: 'C++',
            extension: '.cpp',
            version: 'G++ (C++17)',
        },
        {
            id: 'java',
            name: 'Java',
            extension: '.java',
            version: 'OpenJDK',
        },
        {
            id: 'python',
            name: 'Python',
            extension: '.py',
            version: 'Python 3',
        },
        {
            id: 'javascript',
            name: 'JavaScript',
            extension: '.js',
            version: 'Node.js',
        },
    ];

    res.status(200).json({
        success: true,
        languages,
    });
};
