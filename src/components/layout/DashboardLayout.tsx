"use client";

import { Sidebar } from "./Sidebar";
import { cn } from "@/lib/utils";
import { Menu, Code2 } from "lucide-react";
import { Button } from "@/components/ui/button";

interface DashboardLayoutProps {
    children: React.ReactNode;
    className?: string;
}

export function DashboardLayout({ children, className }: DashboardLayoutProps) {
    return (
        <div className="flex min-h-screen bg-background text-foreground font-sans">
            <Sidebar />
            <div className="flex-1 flex flex-col overflow-hidden">
                {/* Mobile Header */}
                <div className="md:hidden h-14 border-b border-border flex items-center justify-between px-4 bg-background shrink-0">
                    <div className="flex items-center gap-2 font-bold text-lg">
                        <Code2 className="w-5 h-5 text-indigo-600" />
                        BuildAI
                    </div>
                    <Button variant="ghost" size="icon">
                        <Menu className="w-5 h-5" />
                    </Button>
                </div>

                <main className={cn("flex-1 overflow-x-hidden overflow-y-auto", className)}>
                    {children}
                </main>
            </div>
        </div>
    );
}
