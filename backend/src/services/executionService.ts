/**
 * Code Execution Service
 * Handles compilation and execution of code in different languages
 */

import { spawn, ChildProcess } from 'child_process';
import * as path from 'path';
import { Language, ExecutionResult, AppError } from '../types';
import { languageConfigs, needsCompilation } from '../utils/languageConfigs';
import {
    createExecutionDir,
    writeCodeFile,
    writeInputFile,
    getOutputPath,
    cleanupExecutionDir,
} from '../utils/fileHandler';

// Default timeout in milliseconds
const DEFAULT_TIMEOUT = parseInt(process.env.EXECUTION_TIMEOUT || '10000', 10);

// Maximum code size in bytes (50KB)
const MAX_CODE_SIZE = parseInt(process.env.MAX_CODE_SIZE || '51200', 10);

// Maximum input size in bytes (10KB)
const MAX_INPUT_SIZE = parseInt(process.env.MAX_INPUT_SIZE || '10240', 10);

/**
 * Execute a command with timeout
 * @param command - The command to execute
 * @param args - Command arguments
 * @param options - Execution options
 * @returns Promise with stdout, stderr, and execution time
 */
const executeCommand = (
    command: string,
    args: string[],
    options: {
        cwd: string;
        input?: string;
        timeout?: number;
    }
): Promise<{ stdout: string; stderr: string; executionTime: number }> => {
    return new Promise((resolve, reject) => {
        const startTime = Date.now();
        const timeout = options.timeout || DEFAULT_TIMEOUT;

        let stdout = '';
        let stderr = '';
        let killed = false;

        // Spawn the child process
        const child: ChildProcess = spawn(command, args, {
            cwd: options.cwd,
            stdio: ['pipe', 'pipe', 'pipe'],
            // Set resource limits on Unix systems
            ...(process.platform !== 'win32' && {
                env: {
                    ...process.env,
                    // Limit memory to 256MB
                    NODE_OPTIONS: '--max-old-space-size=256',
                },
            }),
        });

        // Set up timeout
        const timeoutId = setTimeout(() => {
            killed = true;
            child.kill('SIGKILL');
        }, timeout);

        // Handle stdout
        child.stdout?.on('data', (data: Buffer) => {
            stdout += data.toString();
            // Limit output size to prevent memory issues
            if (stdout.length > 100000) {
                killed = true;
                child.kill('SIGKILL');
            }
        });

        // Handle stderr
        child.stderr?.on('data', (data: Buffer) => {
            stderr += data.toString();
            // Limit error output size
            if (stderr.length > 50000) {
                killed = true;
                child.kill('SIGKILL');
            }
        });

        // Send input if provided
        if (options.input && child.stdin) {
            child.stdin.write(options.input);
            child.stdin.end();
        } else if (child.stdin) {
            child.stdin.end();
        }

        // Handle process exit
        child.on('close', (code: number | null) => {
            clearTimeout(timeoutId);
            const executionTime = Date.now() - startTime;

            if (killed && stdout.length > 100000) {
                reject(new Error('Output limit exceeded'));
                return;
            }

            if (killed) {
                reject(new Error('Execution timed out'));
                return;
            }

            resolve({
                stdout: stdout.trim(),
                stderr: stderr.trim(),
                executionTime,
            });
        });

        // Handle errors
        child.on('error', (error: Error) => {
            clearTimeout(timeoutId);
            reject(error);
        });
    });
};

/**
 * Compile code for languages that require compilation
 * @param dirPath - The execution directory
 * @param codePath - Path to the source code file
 * @param language - The programming language
 * @returns Promise with compilation result
 */
const compileCode = async (
    dirPath: string,
    codePath: string,
    language: Language
): Promise<{ success: boolean; error?: string }> => {
    const config = languageConfigs[language];

    if (!config.compile) {
        return { success: true };
    }

    const outputPath = getOutputPath(dirPath, language);

    try {
        const result = await executeCommand(
            config.compile.command,
            config.compile.args(codePath, outputPath),
            { cwd: dirPath, timeout: 30000 } // 30 second compilation timeout
        );

        if (result.stderr && language !== 'java') {
            // For C/C++, warnings are sent to stderr but compilation may still succeed
            // Check if it's just warnings
            if (result.stderr.toLowerCase().includes('error')) {
                return { success: false, error: result.stderr };
            }
        }

        return { success: true };
    } catch (error) {
        return {
            success: false,
            error: error instanceof Error ? error.message : 'Compilation failed',
        };
    }
};

/**
 * Run compiled or interpreted code
 * @param dirPath - The execution directory
 * @param codePath - Path to the source code file
 * @param language - The programming language
 * @param input - Optional input string
 * @returns Promise with execution result
 */
const runCode = async (
    dirPath: string,
    codePath: string,
    language: Language,
    input?: string
): Promise<{ stdout: string; stderr: string; executionTime: number }> => {
    const config = languageConfigs[language];
    let command: string;
    let args: string[];

    if (needsCompilation(language)) {
        if (language === 'java') {
            command = config.run.command;
            args = config.run.args(codePath);
        } else {
            // For C/C++, run the compiled binary
            command = getOutputPath(dirPath, language);
            args = [];
        }
    } else {
        command = config.run.command;
        args = config.run.args(codePath);
    }

    return executeCommand(command, args, {
        cwd: dirPath,
        input,
        timeout: DEFAULT_TIMEOUT,
    });
};

/**
 * Main function to execute code
 * @param code - The source code to execute
 * @param language - The programming language
 * @param input - Optional input for the program
 * @returns ExecutionResult with output, error, and execution time
 */
export const executeCode = async (
    code: string,
    language: Language,
    input?: string
): Promise<ExecutionResult> => {
    // Validate code size
    if (Buffer.byteLength(code, 'utf-8') > MAX_CODE_SIZE) {
        return {
            success: false,
            output: '',
            error: `Code size exceeds maximum limit of ${MAX_CODE_SIZE / 1024}KB`,
            executionTime: 0,
            status: 'error',
        };
    }

    // Validate input size
    if (input && Buffer.byteLength(input, 'utf-8') > MAX_INPUT_SIZE) {
        return {
            success: false,
            output: '',
            error: `Input size exceeds maximum limit of ${MAX_INPUT_SIZE / 1024}KB`,
            executionTime: 0,
            status: 'error',
        };
    }

    let dirPath: string | null = null;

    try {
        // Create execution directory
        const { dirPath: execDir } = await createExecutionDir();
        dirPath = execDir;

        // Write code to file
        const codePath = await writeCodeFile(dirPath, code, language);

        // Write input file if provided
        if (input) {
            await writeInputFile(dirPath, input);
        }

        // Compile if necessary
        if (needsCompilation(language)) {
            const compileResult = await compileCode(dirPath, codePath, language);

            if (!compileResult.success) {
                return {
                    success: false,
                    output: '',
                    error: compileResult.error || 'Compilation failed',
                    executionTime: 0,
                    status: 'compilation_error',
                };
            }
        }

        // Run the code
        const result = await runCode(dirPath, codePath, language, input);

        return {
            success: true,
            output: result.stdout,
            error: result.stderr,
            executionTime: result.executionTime,
            status: result.stderr ? 'error' : 'success',
        };
    } catch (error) {
        const errorMessage = error instanceof Error ? error.message : 'Execution failed';

        // Determine status based on error type
        let status: ExecutionResult['status'] = 'error';
        if (errorMessage.includes('timed out')) {
            status = 'timeout';
        }

        return {
            success: false,
            output: '',
            error: errorMessage,
            executionTime: 0,
            status,
        };
    } finally {
        // Clean up execution directory
        if (dirPath) {
            // Use setImmediate to not block the response
            setImmediate(() => {
                cleanupExecutionDir(dirPath!);
            });
        }
    }
};

/**
 * Validate that a language is supported
 * @param language - The language to validate
 * @throws AppError if language is not supported
 */
export const validateLanguage = (language: string): Language => {
    const validLanguages: Language[] = ['c', 'cpp', 'java', 'python', 'javascript'];

    if (!validLanguages.includes(language as Language)) {
        throw new AppError(
            `Unsupported language: ${language}. Supported languages: ${validLanguages.join(', ')}`,
            400
        );
    }

    return language as Language;
};
