"use client";

import React, { useState } from "react";
import { DashboardLayout } from "@/components/layout/DashboardLayout";
import { Button } from "@/components/ui/button";
import {
    Zap,
    Settings,
    ChevronDown,
    Code2,
    Terminal,
    Play,
    Cpu
} from "lucide-react";
import { CodeEditor } from "@/components/editor/CodeEditor";
import { cn } from "@/lib/utils";

export default function ProjectEditorPage() {
    const [prompt, setPrompt] = useState("");
    const [isGenerating, setIsGenerating] = useState(false);
    const [activeTab, setActiveTab] = useState("frontend");

    const handleGenerate = () => {
        setIsGenerating(true);
        // Simulate generation
        setTimeout(() => setIsGenerating(false), 2000);
    };

    return (
        <DashboardLayout className="flex flex-col h-screen overflow-hidden">
            {/* Editor Header */}
            <header className="h-14 border-b border-border bg-background flex items-center justify-between px-4 shrink-0">
                <div className="flex items-center gap-4">
                    <h1 className="font-semibold text-sm">New Project / SaaS Dashboard</h1>
                    <span className="px-2 py-0.5 rounded-full bg-surface text-xs text-muted-foreground border border-border">
                        Draft
                    </span>
                </div>
                <div className="flex items-center gap-2">
                    <Button variant="ghost" size="sm">Save</Button>
                    <Button size="sm" className="gap-2 bg-indigo-600 hover:bg-indigo-700">
                        <Play className="w-3.5 h-3.5" />
                        Deploy
                    </Button>
                </div>
            </header>

            {/* Main Split View */}
            <div className="flex-1 flex overflow-hidden">

                {/* Left Panel: Inputs */}
                <div className="w-80 border-r border-border bg-surface/30 flex flex-col shrink-0">
                    <div className="p-4 flex-1 overflow-y-auto">
                        <div className="space-y-4">
                            <div className="space-y-2">
                                <label className="text-xs font-semibold text-muted-foreground uppercase tracking-wider">
                                    Prompt
                                </label>
                                <textarea
                                    value={prompt}
                                    onChange={(e) => setPrompt(e.target.value)}
                                    placeholder="Describe your app..."
                                    className="w-full h-40 bg-background border border-border rounded-lg p-3 text-sm focus:ring-1 focus:ring-primary focus:border-primary resize-none transition-all placeholder:text-muted-foreground/50"
                                    autoFocus
                                />
                            </div>

                            <div className="space-y-2">
                                <label className="text-xs font-semibold text-muted-foreground uppercase tracking-wider">
                                    Model
                                </label>
                                <div className="p-3 bg-background border border-border rounded-lg space-y-3">
                                    <div className="flex items-center justify-between">
                                        <div className="flex items-center gap-2">
                                            <Cpu className="w-4 h-4 text-indigo-400" />
                                            <span className="text-sm font-medium">Claude 3.5 Sonnet</span>
                                        </div>
                                        <Button variant="ghost" size="icon" className="h-6 w-6">
                                            <ChevronDown className="w-3 h-3" />
                                        </Button>
                                    </div>
                                    <div className="flex items-center gap-2 pt-2 border-t border-border">
                                        <label className="text-xs flex items-center gap-2 cursor-pointer hover:text-primary transition-colors">
                                            <input type="checkbox" className="rounded border-border bg-surface text-primary focus:ring-primary/20 accent-primary" />
                                            Compare with Gemini 2.0
                                        </label>
                                    </div>
                                </div>
                            </div>

                            <div className="space-y-2">
                                <Button
                                    onClick={handleGenerate}
                                    disabled={isGenerating || !prompt}
                                    className="w-full"
                                    isLoading={isGenerating}
                                >
                                    {!isGenerating && <Zap className="w-4 h-4 mr-2" />}
                                    {isGenerating ? "Generating..." : "Generate Code"}
                                </Button>
                            </div>
                        </div>
                    </div>
                </div>

                {/* Center Panel: Code Preview */}
                <div className="flex-1 flex flex-col min-w-0 bg-[#0d1117]">
                    {/* Tabs */}
                    <div className="h-10 border-b border-border bg-surface/50 flex items-center px-2 gap-1 overflow-x-auto">
                        {['Frontend', 'Backend', 'Database'].map((tab) => (
                            <button
                                key={tab}
                                onClick={() => setActiveTab(tab.toLowerCase())}
                                className={cn(
                                    "px-3 py-1.5 text-xs font-medium rounded-t-md transition-colors border-t-2",
                                    activeTab === tab.toLowerCase()
                                        ? "bg-[#0d1117] text-foreground border-indigo-500"
                                        : "text-muted-foreground border-transparent hover:bg-surface hover:text-foreground"
                                )}
                            >
                                {tab}
                            </button>
                        ))}
                    </div>

                    {/* Editor Area */}
                    <div className="flex-1 overflow-hidden bg-[#0d1117] relative">
                        <CodeEditor
                            code={activeTab === 'frontend' ? `import React from 'react';

export default function App() {
  return (
    <div className="p-4">
      <h1 className="text-2xl font-bold">Hello World</h1>
      <p className="mt-2 text-slate-400">
        This is a generated React component.
      </p>
    </div>
  );
}` : activeTab === 'backend' ? `import express from 'express';
const app = express();

app.get('/', (req, res) => {
  res.json({ message: 'Hello from API' });
});

app.listen(3000, () => {
  console.log('Server running on port 3000');
});` : `-- Database Schema
CREATE TABLE users (
  id SERIAL PRIMARY KEY,
  email VARCHAR(255) UNIQUE NOT NULL,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);`}
                            language={activeTab === 'database' ? 'sql' : 'typescript'}
                        />
                    </div>

                    {/* Terminal */}
                    <div className="h-48 border-t border-border bg-surface/20 flex flex-col">
                        <div className="h-8 border-b border-border flex items-center px-4 gap-2 text-xs font-medium text-muted-foreground select-none">
                            <Terminal className="w-3 h-3" />
                            Console
                        </div>
                        <div className="p-2 font-mono text-xs text-muted-foreground overflow-auto">
                            &gt; Ready to generate...
                            <br />
                            {isGenerating && (
                                <>
                                    <span className="text-indigo-400">&gt; Parsing prompt...</span><br />
                                    <span className="text-indigo-400">&gt; Connecting to Claude 3.5 Sonnet...</span>
                                </>
                            )}
                        </div>
                    </div>
                </div>

                {/* Right Panel: Model Comparison */}
                <div className="w-80 border-l border-border bg-surface/30 flex flex-col shrink-0">
                    <div className="h-10 border-b border-border flex items-center px-4 font-medium text-xs text-muted-foreground uppercase tracking-wider">
                        Model Comparison
                    </div>
                    <div className="p-4 flex-1 overflow-y-auto space-y-6">
                        {/* Model A */}
                        <div className="space-y-3">
                            <div className="flex items-center justify-between">
                                <div className="font-medium text-sm text-indigo-400">Claude 3.5 Sonnet</div>
                                <div className="text-xs font-bold text-emerald-400">98% Match</div>
                            </div>
                            <div className="space-y-1">
                                <div className="flex justify-between text-xs text-muted-foreground">
                                    <span>Performance</span>
                                    <span className="text-foreground">High</span>
                                </div>
                                <div className="h-1.5 w-full bg-surface rounded-full overflow-hidden">
                                    <div className="h-full bg-emerald-500 w-11/12 rounded-full" />
                                </div>
                            </div>
                            <p className="text-xs text-muted-foreground leading-relaxed">
                                Best for complex logic and creative tasks. Generated code is cleaner and more modular.
                            </p>
                            <Button variant="outline" size="sm" className="w-full h-8 text-xs">
                                Use This Version
                            </Button>
                        </div>

                        <div className="h-px bg-border" />

                        {/* Model B */}
                        <div className="space-y-3 opacity-60 hover:opacity-100 transition-opacity">
                            <div className="flex items-center justify-between">
                                <div className="font-medium text-sm text-blue-400">Gemini 2.0</div>
                                <div className="text-xs font-bold text-emerald-400/70">92% Match</div>
                            </div>
                            <div className="space-y-1">
                                <div className="flex justify-between text-xs text-muted-foreground">
                                    <span>Performance</span>
                                    <span className="text-foreground">Very High</span>
                                </div>
                                <div className="h-1.5 w-full bg-surface rounded-full overflow-hidden">
                                    <div className="h-full bg-blue-500 w-full rounded-full" />
                                </div>
                            </div>
                            <p className="text-xs text-muted-foreground leading-relaxed">
                                Extremely fast and accurate for standard patterns.
                            </p>
                            <Button variant="outline" size="sm" className="w-full h-8 text-xs">
                                Use This Version
                            </Button>
                        </div>

                        <div className="mt-8 p-3 rounded-lg bg-indigo-500/10 border border-indigo-500/20 text-xs text-indigo-300">
                            <div className="font-semibold mb-1 flex items-center gap-1">
                                <Zap className="w-3 h-3" />
                                Merge Suggestion
                            </div>
                            Use Claude for backend logic and Gemini for frontend components?
                            <Button size="sm" variant="link" className="h-auto p-0 text-indigo-400 ml-1">Apply Merge</Button>
                        </div>
                    </div>
                </div>
            </div>
        </DashboardLayout>
    );
}
