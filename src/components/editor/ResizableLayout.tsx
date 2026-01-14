"use client";

import {
    ResizableHandle,
    ResizablePanel,
    ResizablePanelGroup
} from "@/components/ui/resizable";
import { useState } from "react";
import { Button } from "@/components/ui/button";
import { MessageSquare, LayoutTemplate, PanelRight, PanelRightOpen, PanelLeft, PanelLeftOpen } from "lucide-react";
import { AIChatSidebar } from "@/components/chat/AIChatSidebar";
import { cn } from "@/lib/utils";

interface ResizableLayoutProps {
    children: React.ReactNode;
    rightPanel: React.ReactNode;
}

export function ResizableLayout({ children, rightPanel }: ResizableLayoutProps) {
    const [isLeftCollapsed, setIsLeftCollapsed] = useState(false);
    const [isRightCollapsed, setIsRightCollapsed] = useState(false);

    return (
        <div className="h-full w-full flex flex-col overflow-hidden bg-background">
            {/* Visual Controls for Panels (Optional overlay or toolbar integration) */}
            <div className="h-10 border-b border-border bg-surface/50 flex items-center px-4 justify-between shrink-0">
                <div className="flex items-center gap-2">
                    <Button
                        variant="ghost"
                        size="sm"
                        className={cn("h-7 px-2 gap-1 text-xs", isLeftCollapsed && "text-primary bg-primary/10")}
                        onClick={() => setIsLeftCollapsed(!isLeftCollapsed)}
                    >
                        {isLeftCollapsed ? <PanelLeft className="w-3.5 h-3.5" /> : <PanelLeftOpen className="w-3.5 h-3.5" />}
                        <span className="hidden sm:inline">AI Chat</span>
                    </Button>
                </div>
                <div className="flex items-center gap-2">
                    <Button
                        variant="ghost"
                        size="sm"
                        className={cn("h-7 px-2 gap-1 text-xs", isRightCollapsed && "text-indigo-400 bg-indigo-400/10")}
                        onClick={() => setIsRightCollapsed(!isRightCollapsed)}
                    >
                        <span className="hidden sm:inline">Model Comparison</span>
                        {isRightCollapsed ? <PanelRight className="w-3.5 h-3.5" /> : <PanelRightOpen className="w-3.5 h-3.5" />}
                    </Button>
                </div>
            </div>

            <ResizablePanelGroup direction="horizontal" className="flex-1">
                {/* Left Panel: AI Chat */}
                <ResizablePanel
                    defaultSize={20}
                    minSize={15}
                    maxSize={30}
                    collapsible={true}
                    collapsedSize={4}
                    onCollapse={() => setIsLeftCollapsed(true)}
                    onExpand={() => setIsLeftCollapsed(false)} // This doesn't strictly exist on ResizablePanel but layout state updates via resize can be handled if needed, for now manual toggle or collapsedSize visual
                    className={cn("transition-all duration-300 ease-in-out", isLeftCollapsed && "!flex-[0_0_auto] !w-[50px] min-w-[50px]")}
                // Note: react-resizable-panels handles sizing via style, `className` overrides might fight it. 
                // Better strategy: Use the component's imperative API or conditional rendering if purely hiding.
                // However, for correct "collapse" behavior preserving the sash, we use the props.
                >
                    <AIChatSidebar isCollapsed={isLeftCollapsed} />
                </ResizablePanel>

                <ResizableHandle withHandle className="bg-border hover:bg-primary/50 transition-colors w-1" />

                {/* Center Panel: Code Editor */}
                <ResizablePanel defaultSize={60} minSize={30} className="bg-[#0d1117] flex flex-col">
                    {children}
                </ResizablePanel>

                <ResizableHandle withHandle className="bg-border hover:bg-primary/50 transition-colors w-1" />

                {/* Right Panel: Model Comparison */}
                <ResizablePanel
                    defaultSize={20}
                    minSize={15}
                    maxSize={30}
                    collapsible={true}
                    collapsedSize={0}
                    onCollapse={() => setIsRightCollapsed(true)}
                    className={cn(isRightCollapsed && "hidden")}
                >
                    {rightPanel}
                </ResizablePanel>
            </ResizablePanelGroup>
        </div>
    );
}
