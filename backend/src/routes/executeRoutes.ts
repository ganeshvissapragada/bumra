/**
 * Execute Routes
 * Routes for code execution
 */

import { Router } from 'express';
import { execute, getSupportedLanguages } from '../controllers/executeController';
import { authMiddleware, optionalAuthMiddleware } from '../middleware/authMiddleware';

const router = Router();

/**
 * @route   POST /api/execute
 * @desc    Execute code
 * @access  Private (requires authentication)
 */
router.post('/', authMiddleware, execute);

/**
 * @route   GET /api/execute/languages
 * @desc    Get list of supported languages
 * @access  Public
 */
router.get('/languages', optionalAuthMiddleware, getSupportedLanguages);

export default router;
