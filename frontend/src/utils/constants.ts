/**
 * Constants for the Online Compiler Frontend
 */

import { Language, LanguageInfo } from '../types';

// Supported languages configuration
export const LANGUAGES: LanguageInfo[] = [
    { id: 'c', name: 'C', extension: '.c', monacoLanguage: 'c' },
    { id: 'cpp', name: 'C++', extension: '.cpp', monacoLanguage: 'cpp' },
    { id: 'java', name: 'Java', extension: '.java', monacoLanguage: 'java' },
    { id: 'python', name: 'Python', extension: '.py', monacoLanguage: 'python' },
    { id: 'javascript', name: 'JavaScript', extension: '.js', monacoLanguage: 'javascript' },
];

// Default code templates for each language
export const DEFAULT_CODE: Record<Language, string> = {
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

// API URL
export const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:5000/api';

// Local storage keys
export const STORAGE_KEYS = {
    TOKEN: 'auth_token',
    USER: 'user_data',
    THEME: 'theme_preference',
    EDITOR_STATE: 'editor_state',
};

// Editor configuration
export const EDITOR_OPTIONS = {
    fontSize: 14,
    fontFamily: "'JetBrains Mono', 'Fira Code', Monaco, Consolas, monospace",
    minimap: { enabled: false },
    scrollBeyondLastLine: false,
    automaticLayout: true,
    tabSize: 4,
    wordWrap: 'on' as const,
    lineNumbers: 'on' as const,
    folding: true,
    renderLineHighlight: 'line' as const,
    cursorBlinking: 'smooth' as const,
    smoothScrolling: true,
};

// Execution status messages
export const STATUS_MESSAGES: Record<string, string> = {
    success: 'Execution completed successfully',
    error: 'Execution completed with errors',
    timeout: 'Execution timed out',
    compilation_error: 'Compilation failed',
};
