/**
 * File Handler Utilities
 * Manages temporary file creation and cleanup for code execution
 */

import * as fs from 'fs/promises';
import * as path from 'path';
import { v4 as uuidv4 } from 'uuid';
import { Language } from '../types';
import { getFileExtension } from './languageConfigs';

// Base directory for temporary files
const TEMP_DIR = path.join(__dirname, '../../temp');

/**
 * Ensure the temp directory exists
 */
export const ensureTempDir = async (): Promise<void> => {
    try {
        await fs.access(TEMP_DIR);
    } catch {
        await fs.mkdir(TEMP_DIR, { recursive: true });
    }
};

/**
 * Create a unique execution directory for a code execution request
 * @returns The path to the created directory and its unique ID
 */
export const createExecutionDir = async (): Promise<{
    dirPath: string;
    executionId: string;
}> => {
    await ensureTempDir();

    const executionId = uuidv4();
    const dirPath = path.join(TEMP_DIR, executionId);

    await fs.mkdir(dirPath, { recursive: true });

    return { dirPath, executionId };
};

/**
 * Write code to a file in the execution directory
 * @param dirPath - The execution directory path
 * @param code - The code to write
 * @param language - The programming language
 * @returns The full path to the created file
 */
export const writeCodeFile = async (
    dirPath: string,
    code: string,
    language: Language
): Promise<string> => {
    const extension = getFileExtension(language);

    // For Java, the file must be named Main.java
    const filename = language === 'java' ? 'Main.java' : `code.${extension}`;
    const filePath = path.join(dirPath, filename);

    await fs.writeFile(filePath, code, 'utf-8');

    return filePath;
};

/**
 * Write input to a file in the execution directory
 * @param dirPath - The execution directory path
 * @param input - The input string
 * @returns The full path to the input file
 */
export const writeInputFile = async (
    dirPath: string,
    input: string
): Promise<string> => {
    const filePath = path.join(dirPath, 'input.txt');
    await fs.writeFile(filePath, input, 'utf-8');
    return filePath;
};

/**
 * Get the output file path for compiled languages
 * @param dirPath - The execution directory path
 * @param language - The programming language
 * @returns The path where the compiled binary should be placed
 */
export const getOutputPath = (dirPath: string, language: Language): string => {
    if (language === 'java') {
        return dirPath; // Java compiles to .class files in the same directory
    }
    return path.join(dirPath, 'output');
};

/**
 * Clean up an execution directory
 * @param dirPath - The directory to clean up
 */
export const cleanupExecutionDir = async (dirPath: string): Promise<void> => {
    try {
        // Check if directory exists before attempting removal
        await fs.access(dirPath);
        await fs.rm(dirPath, { recursive: true, force: true });
    } catch (error) {
        // Silently ignore if directory doesn't exist
        console.warn(`Cleanup warning: Could not remove ${dirPath}`, error);
    }
};

/**
 * Clean up all old execution directories
 * Removes directories older than the specified age
 * @param maxAgeMs - Maximum age in milliseconds (default: 1 hour)
 */
export const cleanupOldExecutions = async (
    maxAgeMs: number = 3600000
): Promise<void> => {
    try {
        await ensureTempDir();

        const entries = await fs.readdir(TEMP_DIR, { withFileTypes: true });
        const now = Date.now();

        for (const entry of entries) {
            if (entry.isDirectory()) {
                const dirPath = path.join(TEMP_DIR, entry.name);
                const stats = await fs.stat(dirPath);
                const age = now - stats.mtimeMs;

                if (age > maxAgeMs) {
                    await cleanupExecutionDir(dirPath);
                }
            }
        }
    } catch (error) {
        console.error('Error cleaning up old executions:', error);
    }
};

/**
 * Get the size of a file in bytes
 * @param filePath - Path to the file
 * @returns The file size in bytes
 */
export const getFileSize = async (filePath: string): Promise<number> => {
    const stats = await fs.stat(filePath);
    return stats.size;
};
