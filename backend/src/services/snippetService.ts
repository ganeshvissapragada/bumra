/**
 * Snippet Service
 * Handles CRUD operations for code snippets
 */

import mongoose from 'mongoose';
import Snippet, { ISnippetDocument } from '../models/Snippet';
import { CreateSnippetInput, UpdateSnippetInput, AppError, Language } from '../types';

/**
 * Create a new snippet
 * @param userId - The user's ID
 * @param input - Snippet creation input
 * @returns The created snippet
 */
export const createSnippet = async (
    userId: string,
    input: CreateSnippetInput
): Promise<ISnippetDocument> => {
    const { title, code, language, input: snippetInput, isPublic } = input;

    // Validate required fields
    if (!title || !code || !language) {
        throw new AppError('Title, code, and language are required', 400);
    }

    // Validate language
    const validLanguages: Language[] = ['c', 'cpp', 'java', 'python', 'javascript'];
    if (!validLanguages.includes(language)) {
        throw new AppError(
            `Invalid language. Supported languages: ${validLanguages.join(', ')}`,
            400
        );
    }

    const snippet = await Snippet.create({
        userId: new mongoose.Types.ObjectId(userId),
        title,
        code,
        language,
        input: snippetInput || '',
        isPublic: isPublic || false,
    });

    return snippet;
};

/**
 * Get all snippets for a user
 * @param userId - The user's ID
 * @returns Array of user's snippets
 */
export const getSnippetsByUser = async (
    userId: string
): Promise<ISnippetDocument[]> => {
    const snippets = await Snippet.find({
        userId: new mongoose.Types.ObjectId(userId),
    })
        .sort({ updatedAt: -1 })
        .lean();

    return snippets as unknown as ISnippetDocument[];
};

/**
 * Get a single snippet by ID
 * @param snippetId - The snippet's ID
 * @param userId - The user's ID (for authorization check)
 * @returns The snippet or throws error
 */
export const getSnippetById = async (
    snippetId: string,
    userId?: string
): Promise<ISnippetDocument> => {
    // Validate snippet ID format
    if (!mongoose.Types.ObjectId.isValid(snippetId)) {
        throw new AppError('Invalid snippet ID', 400);
    }

    const snippet = await Snippet.findById(snippetId);

    if (!snippet) {
        throw new AppError('Snippet not found', 404);
    }

    // Check if the snippet belongs to the user or is public
    if (snippet.userId.toString() !== userId && !snippet.isPublic) {
        throw new AppError('You do not have permission to access this snippet', 403);
    }

    return snippet;
};

/**
 * Update a snippet
 * @param snippetId - The snippet's ID
 * @param userId - The user's ID (for authorization check)
 * @param input - Update input
 * @returns The updated snippet
 */
export const updateSnippet = async (
    snippetId: string,
    userId: string,
    input: UpdateSnippetInput
): Promise<ISnippetDocument> => {
    // Validate snippet ID format
    if (!mongoose.Types.ObjectId.isValid(snippetId)) {
        throw new AppError('Invalid snippet ID', 400);
    }

    // Find the snippet first to check ownership
    const existingSnippet = await Snippet.findById(snippetId);

    if (!existingSnippet) {
        throw new AppError('Snippet not found', 404);
    }

    // Check if the snippet belongs to the user
    if (existingSnippet.userId.toString() !== userId) {
        throw new AppError('You do not have permission to update this snippet', 403);
    }

    // Validate language if provided
    if (input.language) {
        const validLanguages: Language[] = ['c', 'cpp', 'java', 'python', 'javascript'];
        if (!validLanguages.includes(input.language)) {
            throw new AppError(
                `Invalid language. Supported languages: ${validLanguages.join(', ')}`,
                400
            );
        }
    }

    // Update the snippet
    const updatedSnippet = await Snippet.findByIdAndUpdate(
        snippetId,
        {
            $set: {
                ...(input.title && { title: input.title }),
                ...(input.code && { code: input.code }),
                ...(input.language && { language: input.language }),
                ...(input.input !== undefined && { input: input.input }),
                ...(input.isPublic !== undefined && { isPublic: input.isPublic }),
            },
        },
        { new: true, runValidators: true }
    );

    if (!updatedSnippet) {
        throw new AppError('Failed to update snippet', 500);
    }

    return updatedSnippet;
};

/**
 * Delete a snippet
 * @param snippetId - The snippet's ID
 * @param userId - The user's ID (for authorization check)
 */
export const deleteSnippet = async (
    snippetId: string,
    userId: string
): Promise<void> => {
    // Validate snippet ID format
    if (!mongoose.Types.ObjectId.isValid(snippetId)) {
        throw new AppError('Invalid snippet ID', 400);
    }

    // Find the snippet first to check ownership
    const existingSnippet = await Snippet.findById(snippetId);

    if (!existingSnippet) {
        throw new AppError('Snippet not found', 404);
    }

    // Check if the snippet belongs to the user
    if (existingSnippet.userId.toString() !== userId) {
        throw new AppError('You do not have permission to delete this snippet', 403);
    }

    // Delete the snippet
    await Snippet.findByIdAndDelete(snippetId);
};

/**
 * Get snippet count for a user
 * @param userId - The user's ID
 * @returns The number of snippets the user has
 */
export const getSnippetCount = async (userId: string): Promise<number> => {
    return Snippet.countDocuments({
        userId: new mongoose.Types.ObjectId(userId),
    });
};
