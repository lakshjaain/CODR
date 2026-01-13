"use client";

import { Button } from "@/components/ui/button";
import { X, Github, Mail } from "lucide-react";
import React from "react";

interface AuthModalProps {
    isOpen: boolean;
    onClose: () => void;
}

export function AuthModal({ isOpen, onClose }: AuthModalProps) {
    if (!isOpen) return null;

    return (
        <div className="fixed inset-0 z-[100] flex items-center justify-center p-4">
            {/* Backdrop */}
            <div
                className="absolute inset-0 bg-background/80 backdrop-blur-sm"
                onClick={onClose}
            />

            {/* Modal Content */}
            <div className="relative w-full max-w-md bg-surface border border-border rounded-xl shadow-2xl p-6 animate-in fade-in zoom-in-95 duration-200">
                <button
                    onClick={onClose}
                    className="absolute right-4 top-4 text-muted-foreground hover:text-foreground"
                >
                    <X className="w-4 h-4" />
                </button>

                <div className="text-center mb-8">
                    <h2 className="text-2xl font-bold tracking-tight">Welcome back</h2>
                    <p className="text-sm text-muted-foreground mt-2">
                        Sign in to your account to continue building
                    </p>
                </div>

                <div className="space-y-4">
                    <Button variant="outline" className="w-full gap-2 h-11">
                        <Github className="w-4 h-4" />
                        Continue with GitHub
                    </Button>
                    <Button variant="outline" className="w-full gap-2 h-11">
                        <span className="font-bold text-red-500">G</span>
                        Continue with Google
                    </Button>

                    <div className="relative py-2">
                        <div className="absolute inset-0 flex items-center">
                            <span className="w-full border-t border-border" />
                        </div>
                        <div className="relative flex justify-center text-xs uppercase">
                            <span className="bg-surface px-2 text-muted-foreground">Or continue with email</span>
                        </div>
                    </div>

                    <form className="space-y-4">
                        <div className="space-y-2">
                            <label className="text-sm font-medium">Email</label>
                            <input
                                type="email"
                                placeholder="m@example.com"
                                className="w-full px-3 py-2 bg-background border border-border rounded-md text-sm focus:ring-1 focus:ring-primary focus:border-primary"
                            />
                        </div>
                        <div className="space-y-2">
                            <label className="text-sm font-medium">Password</label>
                            <input
                                type="password"
                                placeholder="••••••••"
                                className="w-full px-3 py-2 bg-background border border-border rounded-md text-sm focus:ring-1 focus:ring-primary focus:border-primary"
                            />
                        </div>
                        <Button className="w-full h-11 mt-2">Sign In</Button>
                    </form>
                </div>
            </div>
        </div>
    );
}
