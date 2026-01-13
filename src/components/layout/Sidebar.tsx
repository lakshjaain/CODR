"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import {
    Code2,
    Home,
    FolderOpen,
    LayoutTemplate,
    Zap,
    Settings,
    LogOut,
    User,
    Plus
} from "lucide-react";

const navItems = [
    { href: "/dashboard", icon: Home, label: "Dashboard" },
    { href: "/projects", icon: FolderOpen, label: "Projects" },
    { href: "/templates", icon: LayoutTemplate, label: "Templates" },
    { href: "/workflows", icon: Zap, label: "Workflows" },
    { href: "/settings", icon: Settings, label: "Settings" },
];

export function Sidebar() {
    const pathname = usePathname();

    return (
        <aside className="hidden md:flex w-64 border-r border-border bg-background flex-col h-screen sticky top-0">
            <div className="p-6">
                <div className="flex items-center gap-2 font-bold text-xl tracking-tight mb-8">
                    <div className="w-8 h-8 rounded-lg bg-indigo-600 flex items-center justify-center text-white">
                        <Code2 className="w-5 h-5" />
                    </div>
                    BuildAI
                </div>

                <Button className="w-full justify-start gap-2" size="lg">
                    <Plus className="w-4 h-4" />
                    New Project
                </Button>
            </div>

            <nav className="flex-1 px-4 space-y-1">
                {navItems.map((item) => {
                    const isActive = pathname === item.href;
                    return (
                        <Link
                            key={item.href}
                            href={item.href}
                            className={cn(
                                "flex items-center gap-3 px-3 py-2 text-sm font-medium rounded-md transition-colors",
                                isActive
                                    ? "bg-primary/10 text-primary hover:bg-primary/15"
                                    : "text-muted-foreground hover:bg-surface hover:text-foreground"
                            )}
                        >
                            <item.icon className="w-4 h-4" />
                            {item.label}
                        </Link>
                    );
                })}
            </nav>

            <div className="p-4 border-t border-border">
                <div className="flex items-center gap-3 px-3 py-2 rounded-md hover:bg-surface transition-colors cursor-pointer group">
                    <div className="w-8 h-8 rounded-full bg-surface-hover flex items-center justify-center text-muted-foreground group-hover:text-foreground transition-colors border border-border">
                        <User className="w-4 h-4" />
                    </div>
                    <div className="flex-1 overflow-hidden">
                        <p className="text-sm font-medium truncate">Demo User</p>
                        <p className="text-xs text-muted-foreground truncate">demo@buildai.com</p>
                    </div>
                    <LogOut className="w-4 h-4 text-muted-foreground hover:text-destructive transition-colors" />
                </div>
            </div>
        </aside>
    );
}
