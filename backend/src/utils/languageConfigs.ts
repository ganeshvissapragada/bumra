/**
 * Language Configurations
 * Defines compilation and execution commands for each supported language
 */

import { LanguageConfig, Language } from '../types';

/**
 * Configuration for each supported programming language
 * Includes file extension, compilation commands, and run commands
 */
export const languageConfigs: Record<Language, LanguageConfig> = {
    c: {
        extension: 'c',
        needsCompilation: true,
        compile: {
            command: 'gcc',
            args: (filename: string, outputFile: string) => [
                filename,
                '-o',
                outputFile,
                '-lm', // Link math library
            ],
        },
        run: {
            command: '', // Will be set to the compiled binary path
            args: (_filename: string) => [],
        },
    },

    cpp: {
        extension: 'cpp',
        needsCompilation: true,
        compile: {
            command: 'g++',
            args: (filename: string, outputFile: string) => [
                filename,
                '-o',
                outputFile,
                '-std=c++17', // Use C++17 standard
            ],
        },
        run: {
            command: '', // Will be set to the compiled binary path
            args: (_filename: string) => [],
        },
    },

    java: {
        extension: 'java',
        needsCompilation: true,
        compile: {
            command: 'javac',
            args: (filename: string, _outputFile: string) => [filename],
        },
        run: {
            command: 'java',
            args: (_filename: string) => ['Main'], // Java class name
        },
    },

    python: {
        extension: 'py',
        needsCompilation: false,
        run: {
            command: 'python3',
            args: (filename: string) => [filename],
        },
    },

    javascript: {
        extension: 'js',
        needsCompilation: false,
        run: {
            command: 'node',
            args: (filename: string) => [filename],
        },
    },
};

/**
 * Get the file extension for a given language
 */
export const getFileExtension = (language: Language): string => {
    return languageConfigs[language].extension;
};

/**
 * Check if a language requires compilation
 */
export const needsCompilation = (language: Language): boolean => {
    return languageConfigs[language].needsCompilation;
};

/**
 * Validate if a language is supported
 */
export const isValidLanguage = (language: string): language is Language => {
    return ['c', 'cpp', 'java', 'python', 'javascript'].includes(language);
};

/**
 * Get default code template for each language
 */
export const getDefaultCode = (language: Language): string => {
    const templates: Record<Language, string> = {
        c: `#include <stdio.h>

int main() {
    printf("Hello, World!\\n");
    return 0;
}`,
        cpp: `#include <iostream>
using namespace std;

int main() {
    cout << "Hello, World!" << endl;
    return 0;
}`,
        java: `public class Main {
    public static void main(String[] args) {
        System.out.println("Hello, World!");
    }
}`,
        python: `print("Hello, World!")`,
        javascript: `console.log("Hello, World!");`,
    };

    return templates[language];
};
