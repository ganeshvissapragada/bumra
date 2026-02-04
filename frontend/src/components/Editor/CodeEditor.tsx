/**
 * Code Editor Component
 * Monaco Editor wrapper with syntax highlighting
 */

import React from 'react';
import Editor from '@monaco-editor/react';
import { Language } from '../../types';
import { LANGUAGES, EDITOR_OPTIONS } from '../../utils/constants';
import { useTheme } from '../../context/ThemeContext';

interface CodeEditorProps {
    code: string;
    language: Language;
    onChange: (value: string) => void;
    readOnly?: boolean;
}

const CodeEditor: React.FC<CodeEditorProps> = ({
    code,
    language,
    onChange,
    readOnly = false,
}) => {
    const { theme } = useTheme();

    // Get Monaco language identifier
    const monacoLanguage = LANGUAGES.find((l) => l.id === language)?.monacoLanguage || 'plaintext';

    const handleEditorChange = (value: string | undefined) => {
        onChange(value || '');
    };

    return (
        <div className="h-full w-full overflow-hidden rounded-lg border border-dark-400">
            <Editor
                height="100%"
                language={monacoLanguage}
                value={code}
                onChange={handleEditorChange}
                theme={theme === 'dark' ? 'vs-dark' : 'light'}
                options={{
                    ...EDITOR_OPTIONS,
                    readOnly,
                }}
                loading={
                    <div className="flex items-center justify-center h-full bg-dark-200">
                        <div className="animate-pulse text-gray-400">Loading editor...</div>
                    </div>
                }
            />
        </div>
    );
};

export default CodeEditor;
