/**
 * Cleanup Utility
 * Periodic cleanup of temporary files and old execution directories
 */

import { cleanupOldExecutions } from './fileHandler';

// Default cleanup interval: 30 minutes
const CLEANUP_INTERVAL = 30 * 60 * 1000;

// Maximum age for execution directories: 1 hour
const MAX_AGE = 60 * 60 * 1000;

let cleanupInterval: NodeJS.Timeout | null = null;

/**
 * Start the periodic cleanup task
 */
export const startCleanupTask = (): void => {
    // Run cleanup immediately on start
    cleanupOldExecutions(MAX_AGE);

    // Set up periodic cleanup
    cleanupInterval = setInterval(() => {
        console.log('🧹 Running scheduled cleanup...');
        cleanupOldExecutions(MAX_AGE);
    }, CLEANUP_INTERVAL);

    console.log('🧹 Cleanup task started');
};

/**
 * Stop the periodic cleanup task
 */
export const stopCleanupTask = (): void => {
    if (cleanupInterval) {
        clearInterval(cleanupInterval);
        cleanupInterval = null;
        console.log('🧹 Cleanup task stopped');
    }
};

/**
 * Run a one-time cleanup
 */
export const runCleanup = async (): Promise<void> => {
    console.log('🧹 Running one-time cleanup...');
    await cleanupOldExecutions(MAX_AGE);
    console.log('🧹 Cleanup complete');
};
