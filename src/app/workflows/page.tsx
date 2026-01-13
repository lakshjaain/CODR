"use client";

import { DashboardLayout } from "@/components/layout/DashboardLayout";
import { Button } from "@/components/ui/button";
import { Plus, Search, ZoomIn, ZoomOut, RotateCcw, Play } from "lucide-react";

export default function WorkflowsPage() {
    return (
        <DashboardLayout className="flex flex-col h-screen overflow-hidden">
            <header className="h-14 border-b border-border bg-background flex items-center justify-between px-4 shrink-0">
                <h1 className="font-semibold text-sm">Automation Workflows</h1>
                <div className="flex items-center gap-2">
                    <Button variant="ghost" size="sm">Save</Button>
                    <Button size="sm" className="gap-2 bg-emerald-600 hover:bg-emerald-700">
                        <Play className="w-3.5 h-3.5" />
                        Active
                    </Button>
                </div>
            </header>

            <div className="flex-1 flex overflow-hidden">
                {/* Node Library */}
                <div className="w-64 border-r border-border bg-surface/30 flex flex-col shrink-0 p-4">
                    <Button className="w-full justify-start gap-2 mb-4" variant="outline">
                        <Plus className="w-4 h-4" /> Add Trigger
                    </Button>
                    <div className="relative mb-4">
                        <Search className="absolute left-2 top-2.5 w-4 h-4 text-muted-foreground" />
                        <input
                            type="text"
                            placeholder="Search nodes..."
                            className="w-full pl-8 pr-3 py-2 text-sm bg-background border border-border rounded-md"
                        />
                    </div>

                    <div className="space-y-6">
                        <div>
                            <h3 className="text-xs font-semibold text-muted-foreground uppercase tracking-wider mb-2">Triggers</h3>
                            <div className="space-y-2">
                                {['Webhook', 'Schedule', 'Manual', 'Email Received'].map(item => (
                                    <div key={item} className="p-2 rounded border border-border bg-background/50 hover:bg-surface cursor-grab active:cursor-grabbing text-sm flex items-center gap-2">
                                        <span className="w-2 h-2 rounded-full bg-blue-500" />
                                        {item}
                                    </div>
                                ))}
                            </div>
                        </div>

                        <div>
                            <h3 className="text-xs font-semibold text-muted-foreground uppercase tracking-wider mb-2">Actions</h3>
                            <div className="space-y-2">
                                {['HTTP Request', 'Send Email', 'Database Query', 'Run AI Model'].map(item => (
                                    <div key={item} className="p-2 rounded border border-border bg-background/50 hover:bg-surface cursor-grab active:cursor-grabbing text-sm flex items-center gap-2">
                                        <span className="w-2 h-2 rounded-full bg-emerald-500" />
                                        {item}
                                    </div>
                                ))}
                            </div>
                        </div>
                    </div>
                </div>

                {/* Canvas */}
                <div className="flex-1 bg-[#0F172A] relative overflow-hidden group cursor-grab active:cursor-grabbing">
                    {/* Dot Pattern Background */}
                    <div
                        className="absolute inset-0 opacity-20 pointer-events-none"
                        style={{
                            backgroundImage: 'radial-gradient(#64748B 1px, transparent 1px)',
                            backgroundSize: '24px 24px'
                        }}
                    />

                    {/* Canvas Controls */}
                    <div className="absolute top-4 right-4 flex flex-col gap-2 p-1 rounded-lg bg-surface border border-border shadow-lg">
                        <Button variant="ghost" size="icon" className="h-8 w-8"><ZoomIn className="w-4 h-4" /></Button>
                        <Button variant="ghost" size="icon" className="h-8 w-8"><ZoomOut className="w-4 h-4" /></Button>
                        <Button variant="ghost" size="icon" className="h-8 w-8"><RotateCcw className="w-4 h-4" /></Button>
                    </div>

                    {/* Example Nodes (Static for prototype) */}
                    <div className="absolute top-1/3 left-1/4 p-4 w-60 rounded-lg bg-surface border-2 border-primary shadow-xl cursor-pointer">
                        <div className="text-xs font-bold text-primary mb-1 uppercase tracking-wide">Trigger</div>
                        <div className="font-semibold text-sm">New GitHub Issue</div>
                        <div className="text-xs text-muted-foreground mt-2">REPO: build-ai/core</div>
                    </div>

                    {/* Connection Line Mock */}
                    <svg className="absolute inset-0 pointer-events-none w-full h-full text-muted-foreground/50">
                        <path d="M 450 350 C 550 350, 550 450, 650 450" fill="none" stroke="currentColor" strokeWidth="2" />
                    </svg>

                    <div className="absolute top-[40%] left-[45%] p-4 w-60 rounded-lg bg-surface border border-border hover:border-emerald-500 shadow-md cursor-pointer transition-colors">
                        <div className="text-xs font-bold text-emerald-500 mb-1 uppercase tracking-wide">Action</div>
                        <div className="font-semibold text-sm">Generate Embeddings</div>
                        <div className="text-xs text-muted-foreground mt-2">Model: text-embedding-3</div>
                    </div>
                </div>
            </div>
        </DashboardLayout>
    );
}
