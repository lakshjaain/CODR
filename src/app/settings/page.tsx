"use client";

import { DashboardLayout } from "@/components/layout/DashboardLayout";
import { Button } from "@/components/ui/button";
import { User, Key, CreditCard, Users, Shield } from "lucide-react";
import { cn } from "@/lib/utils";

export default function SettingsPage() {
    return (
        <DashboardLayout className="p-8">
            <div className="max-w-4xl mx-auto">
                <h1 className="text-2xl font-bold mb-8">Settings</h1>

                <div className="flex flex-col md:flex-row gap-8">
                    {/* Settings Sidebar */}
                    <aside className="w-full md:w-64 space-y-1">
                        {[
                            { icon: User, label: "Account", active: true },
                            { icon: Users, label: "Team", active: false },
                            { icon: CreditCard, label: "Billing", active: false },
                            { icon: Shield, label: "API Keys", active: false },
                        ].map(item => (
                            <button
                                key={item.label}
                                className={cn(
                                    "w-full flex items-center gap-3 px-3 py-2 text-sm font-medium rounded-md transition-colors",
                                    item.active
                                        ? "bg-surface text-foreground"
                                        : "text-muted-foreground hover:bg-surface/50 hover:text-foreground"
                                )}
                            >
                                <item.icon className="w-4 h-4" />
                                {item.label}
                            </button>
                        ))}
                    </aside>

                    {/* Settings Content */}
                    <div className="flex-1 space-y-6">
                        <div className="p-6 rounded-lg border border-border bg-surface/30">
                            <h2 className="text-lg font-semibold mb-6">Profile Information</h2>

                            <div className="space-y-4">
                                <div className="grid grid-cols-2 gap-4">
                                    <div className="space-y-2">
                                        <label className="text-sm font-medium">First Name</label>
                                        <input
                                            type="text"
                                            defaultValue="Demo"
                                            className="w-full px-3 py-2 bg-background border border-border rounded-md text-sm focus:ring-1 focus:ring-primary focus:border-primary"
                                        />
                                    </div>
                                    <div className="space-y-2">
                                        <label className="text-sm font-medium">Last Name</label>
                                        <input
                                            type="text"
                                            defaultValue="User"
                                            className="w-full px-3 py-2 bg-background border border-border rounded-md text-sm focus:ring-1 focus:ring-primary focus:border-primary"
                                        />
                                    </div>
                                </div>

                                <div className="space-y-2">
                                    <label className="text-sm font-medium">Email Address</label>
                                    <input
                                        type="email"
                                        defaultValue="demo@buildai.com"
                                        className="w-full px-3 py-2 bg-background border border-border rounded-md text-sm focus:ring-1 focus:ring-primary focus:border-primary"
                                    />
                                </div>

                                <div className="pt-4 flex justify-end">
                                    <Button>Save Changes</Button>
                                </div>
                            </div>
                        </div>

                        <div className="p-6 rounded-lg border border-destructive/20 bg-destructive/5">
                            <h2 className="text-lg font-semibold text-destructive mb-2">Danger Zone</h2>
                            <p className="text-sm text-muted-foreground mb-4">
                                Permanently delete your account and all of your content.
                            </p>
                            <Button variant="destructive">Delete Account</Button>
                        </div>
                    </div>
                </div>
            </div>
        </DashboardLayout>
    );
}
