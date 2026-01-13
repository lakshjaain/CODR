"use client";

import React from "react";
import Editor from "@monaco-editor/react";

// Configure Monaco loader to use CDN or local files if needed (defaults to CDN)
// Loader.config({ paths: { vs: "..." } });

interface CodeEditorProps {
    code: string;
    language?: string;
    onChange?: (value: string | undefined) => void;
    readOnly?: boolean;
}

export function CodeEditor({
    code,
    language = "javascript",
    onChange,
    readOnly = false
}: CodeEditorProps) {

    const handleEditorDidMount = (editor: any, monaco: any) => {
        // Define custom theme to match the app's dark mode
        monaco.editor.defineTheme("buildai-dark", {
            base: "vs-dark",
            inherit: true,
            rules: [
                { token: "comment", foreground: "64748B" },
                { token: "keyword", foreground: "818CF8" },
                { token: "string", foreground: "34D399" },
                { token: "number", foreground: "F472B6" },
                { token: "type", foreground: "60A5FA" },
            ],
            colors: {
                "editor.background": "#0d1117", // Matches the mock background
                "editor.foreground": "#F1F5F9",
                "editor.lineHighlightBackground": "#1E293B",
                "editorCursor.foreground": "#818CF8",
                "editor.selectionBackground": "#334155",
                "editorIndentGuide.background": "#334155",
                "editorIndentGuide.activeBackground": "#64748B",
            },
        });

        monaco.editor.setTheme("buildai-dark");
    };

    return (
        <div className="h-full w-full overflow-hidden rounded-md">
            <Editor
                height="100%"
                defaultLanguage="javascript"
                language={language}
                value={code}
                onChange={onChange}
                theme="vs-dark" // Will be overridden by onMount
                onMount={handleEditorDidMount}
                options={{
                    readOnly,
                    minimap: { enabled: true },
                    fontSize: 14,
                    fontFamily: "'JetBrains Mono', monospace",
                    lineHeight: 24,
                    scrollBeyondLastLine: false,
                    smoothScrolling: true,
                    cursorBlinking: "smooth",
                    cursorSmoothCaretAnimation: "on",
                    padding: { top: 16, bottom: 16 },
                }}
                loading={
                    <div className="flex items-center justify-center h-full text-muted-foreground text-sm">
                        Loading Editor...
                    </div>
                }
            />
        </div>
    );
}
