"use client";

import { Button } from "@/components/ui/button";
import {
    Send,
    Bot,
    User,
    Sparkles,
    MoreHorizontal,
    Trash2,
    ChevronLeft,
    ChevronsLeft
} from "lucide-react";
import { useState, useRef, useEffect } from "react";
import { cn } from "@/lib/utils";

interface Message {
    id: string;
    role: 'user' | 'assistant';
    content: string;
    timestamp: Date;
}

interface AIChatSidebarProps {
    isCollapsed?: boolean;
}

export function AIChatSidebar({ isCollapsed = false }: AIChatSidebarProps) {
    const [messages, setMessages] = useState<Message[]>([
        {
            id: '1',
            role: 'assistant',
            content: 'Hello! I am BuildAI. Describe what you want to build, and I will generate the code for you.',
            timestamp: new Date()
        }
    ]);
    const [input, setInput] = useState('');
    const [isTyping, setIsTyping] = useState(false);
    const scrollRef = useRef<HTMLDivElement>(null);

    useEffect(() => {
        if (scrollRef.current) {
            scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
        }
    }, [messages]);

    const handleSend = () => {
        if (!input.trim()) return;

        const userMsg: Message = {
            id: Date.now().toString(),
            role: 'user',
            content: input,
            timestamp: new Date()
        };

        setMessages(prev => [...prev, userMsg]);
        setInput('');
        setIsTyping(true);

        // Simulate AI response
        setTimeout(() => {
            const aiMsg: Message = {
                id: (Date.now() + 1).toString(),
                role: 'assistant',
                content: "I'm generating the code for that request now. Please check the editor panel.",
                timestamp: new Date()
            };
            setMessages(prev => [...prev, aiMsg]);
            setIsTyping(false);
        }, 1500);
    };

    if (isCollapsed) {
        return (
            <div className="h-full flex flex-col items-center py-4 border-r border-border bg-surface/30">
                <Button variant="ghost" size="icon" className="mb-4">
                    <Bot className="w-5 h-5 text-indigo-400" />
                </Button>
                <Button variant="ghost" size="icon">
                    <Sparkles className="w-5 h-5 text-emerald-400" />
                </Button>
            </div>
        );
    }

    return (
        <div className="flex flex-col h-full bg-surface/30 border-r border-border min-w-[300px]">
            {/* Header */}
            <div className="h-14 border-b border-border flex items-center justify-between px-4 shrink-0 bg-background/50 backdrop-blur-sm">
                <div className="flex items-center gap-2 font-semibold text-sm">
                    <Bot className="w-4 h-4 text-indigo-500" />
                    AI Assistant
                </div>
                <div className="flex items-center gap-1">
                    <Button variant="ghost" size="icon" className="h-7 w-7 text-muted-foreground hover:text-destructive">
                        <Trash2 className="w-3.5 h-3.5" onClick={() => setMessages([])} />
                    </Button>
                </div>
            </div>

            {/* Messages */}
            <div className="flex-1 overflow-y-auto p-4 space-y-6" ref={scrollRef}>
                {messages.map((msg) => (
                    <div key={msg.id} className={cn(
                        "flex gap-3 text-sm",
                        msg.role === 'user' ? "flex-row-reverse" : "flex-row"
                    )}>
                        <div className={cn(
                            "w-8 h-8 rounded-full flex items-center justify-center shrink-0 border",
                            msg.role === 'assistant'
                                ? "bg-indigo-500/10 border-indigo-500/20 text-indigo-400"
                                : "bg-surface border-border text-muted-foreground"
                        )}>
                            {msg.role === 'assistant' ? <Bot className="w-4 h-4" /> : <User className="w-4 h-4" />}
                        </div>

                        <div className={cn(
                            "flex flex-col gap-1 max-w-[85%]",
                            msg.role === 'user' ? "items-end" : "items-start"
                        )}>
                            <div className={cn(
                                "px-3 py-2 rounded-lg leading-relaxed",
                                msg.role === 'assistant'
                                    ? "bg-transparent text-foreground"
                                    : "bg-primary text-primary-foreground"
                            )}>
                                {msg.content}
                            </div>
                            <span className="text-[10px] text-muted-foreground opacity-50">
                                {msg.timestamp.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                            </span>
                        </div>
                    </div>
                ))}

                {isTyping && (
                    <div className="flex gap-3">
                        <div className="w-8 h-8 rounded-full bg-indigo-500/10 border border-indigo-500/20 flex items-center justify-center shrink-0 text-indigo-400">
                            <Bot className="w-4 h-4" />
                        </div>
                        <div className="flex items-center gap-1 h-8 px-2">
                            <div className="w-1.5 h-1.5 rounded-full bg-indigo-400 animate-bounce [animation-delay:-0.3s]" />
                            <div className="w-1.5 h-1.5 rounded-full bg-indigo-400 animate-bounce [animation-delay:-0.15s]" />
                            <div className="w-1.5 h-1.5 rounded-full bg-indigo-400 animate-bounce" />
                        </div>
                    </div>
                )}
            </div>

            {/* Input Area */}
            <div className="p-4 border-t border-border bg-background/50 backdrop-blur-sm">
                <div className="relative">
                    <textarea
                        value={input}
                        onChange={(e) => setInput(e.target.value)}
                        onKeyDown={(e) => {
                            if (e.key === 'Enter' && !e.shiftKey) {
                                e.preventDefault();
                                handleSend();
                            }
                        }}
                        placeholder="Ask BuildAI to generate or refactor code..."
                        className="w-full bg-surface border border-border rounded-lg pl-3 pr-10 py-3 text-sm focus:ring-1 focus:ring-primary focus:border-primary resize-none h-24 scrollbar-hide"
                    />
                    <Button
                        size="icon"
                        className="absolute right-2 bottom-2 h-8 w-8 transition-all hover:scale-105"
                        disabled={!input.trim() || isTyping}
                        onClick={handleSend}
                    >
                        <Send className="w-3.5 h-3.5" />
                    </Button>
                </div>
                <div className="flex items-center justify-between mt-2 px-1">
                    <div className="text-[10px] text-muted-foreground flex items-center gap-1">
                        <Sparkles className="w-3 h-3 text-indigo-400" />
                        <span>Using Claude 3.5 Sonnet</span>
                    </div>
                    <div className="text-[10px] text-muted-foreground">
                        CMD + Enter to send
                    </div>
                </div>
            </div>
        </div>
    );
}
