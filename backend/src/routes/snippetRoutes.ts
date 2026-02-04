/**
 * Snippet Routes
 * Routes for code snippet management
 */

import { Router } from 'express';
import { create, getAll, getById, update, remove } from '../controllers/snippetController';
import { authMiddleware, optionalAuthMiddleware } from '../middleware/authMiddleware';

const router = Router();

/**
 * @route   GET /api/snippets/:id
 * @desc    Get a single snippet by ID (Public if isPublic is true)
 * @access  Public/Private
 */
router.get('/:id', optionalAuthMiddleware, getById);

// All other snippet routes require authentication
router.use(authMiddleware);

/**
 * @route   POST /api/snippets
 * @desc    Create a new snippet
 * @access  Private
 */
router.post('/', create);

/**
 * @route   GET /api/snippets
 * @desc    Get all snippets for current user
 * @access  Private
 */
router.get('/', getAll);

/**
 * @route   PUT /api/snippets/:id
 * @desc    Update a snippet
 * @access  Private
 */
router.put('/:id', update);

/**
 * @route   DELETE /api/snippets/:id
 * @desc    Delete a snippet
 * @access  Private
 */
router.delete('/:id', remove);

export default router;
