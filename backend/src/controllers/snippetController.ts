/**
 * Snippet Controller
 * Handles HTTP requests for snippet management endpoints
 */

import { Response } from 'express';
import {
    createSnippet,
    getSnippetsByUser,
    getSnippetById,
    updateSnippet,
    deleteSnippet,
} from '../services/snippetService';
import { AuthRequest, CreateSnippetInput, UpdateSnippetInput } from '../types';

/**
 * Create a new snippet
 * POST /api/snippets
 */
export const create = async (req: AuthRequest, res: Response): Promise<void> => {
    try {
        if (!req.user) {
            res.status(401).json({
                success: false,
                message: 'Not authenticated',
            });
            return;
        }

        const input = req.body as CreateSnippetInput;

        // Validate required fields
        if (!input.title || !input.code || !input.language) {
            res.status(400).json({
                success: false,
                message: 'Title, code, and language are required',
            });
            return;
        }

        const snippet = await createSnippet(req.user.id, input);

        res.status(201).json({
            success: true,
            message: 'Snippet created successfully',
            snippet,
        });
    } catch (error) {
        const message = error instanceof Error ? error.message : 'Failed to create snippet';
        res.status(400).json({
            success: false,
            message,
        });
    }
};

/**
 * Get all snippets for the current user
 * GET /api/snippets
 */
export const getAll = async (req: AuthRequest, res: Response): Promise<void> => {
    try {
        if (!req.user) {
            res.status(401).json({
                success: false,
                message: 'Not authenticated',
            });
            return;
        }

        const snippets = await getSnippetsByUser(req.user.id);

        res.status(200).json({
            success: true,
            count: snippets.length,
            snippets,
        });
    } catch (error) {
        const message = error instanceof Error ? error.message : 'Failed to fetch snippets';
        res.status(500).json({
            success: false,
            message,
        });
    }
};

/**
 * Get a single snippet by ID
 * GET /api/snippets/:id
 */
export const getById = async (req: AuthRequest, res: Response): Promise<void> => {
    try {
        if (!req.user) {
            res.status(401).json({
                success: false,
                message: 'Not authenticated',
            });
            return;
        }

        const { id } = req.params;

        if (!id) {
            res.status(400).json({
                success: false,
                message: 'Snippet ID is required',
            });
            return;
        }

        const snippet = await getSnippetById(id, req.user.id);

        res.status(200).json({
            success: true,
            snippet,
        });
    } catch (error) {
        const message = error instanceof Error ? error.message : 'Failed to fetch snippet';
        const statusCode = message.includes('not found') ? 404 :
            message.includes('permission') ? 403 : 500;

        res.status(statusCode).json({
            success: false,
            message,
        });
    }
};

/**
 * Update a snippet
 * PUT /api/snippets/:id
 */
export const update = async (req: AuthRequest, res: Response): Promise<void> => {
    try {
        if (!req.user) {
            res.status(401).json({
                success: false,
                message: 'Not authenticated',
            });
            return;
        }

        const { id } = req.params;

        if (!id) {
            res.status(400).json({
                success: false,
                message: 'Snippet ID is required',
            });
            return;
        }

        const input = req.body as UpdateSnippetInput;
        const snippet = await updateSnippet(id, req.user.id, input);

        res.status(200).json({
            success: true,
            message: 'Snippet updated successfully',
            snippet,
        });
    } catch (error) {
        const message = error instanceof Error ? error.message : 'Failed to update snippet';
        const statusCode = message.includes('not found') ? 404 :
            message.includes('permission') ? 403 : 500;

        res.status(statusCode).json({
            success: false,
            message,
        });
    }
};

/**
 * Delete a snippet
 * DELETE /api/snippets/:id
 */
export const remove = async (req: AuthRequest, res: Response): Promise<void> => {
    try {
        if (!req.user) {
            res.status(401).json({
                success: false,
                message: 'Not authenticated',
            });
            return;
        }

        const { id } = req.params;

        if (!id) {
            res.status(400).json({
                success: false,
                message: 'Snippet ID is required',
            });
            return;
        }

        await deleteSnippet(id, req.user.id);

        res.status(200).json({
            success: true,
            message: 'Snippet deleted successfully',
        });
    } catch (error) {
        const message = error instanceof Error ? error.message : 'Failed to delete snippet';
        const statusCode = message.includes('not found') ? 404 :
            message.includes('permission') ? 403 : 500;

        res.status(statusCode).json({
            success: false,
            message,
        });
    }
};
