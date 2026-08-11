"use client";

import { useChat } from "@ai-sdk/react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card } from "@/components/ui/card";
import { Loader2, Send, Bot, User, Sparkles } from "lucide-react";

export default function ChatPage() {
    const { messages, input, handleInputChange, handleSubmit, isLoading } = useChat({
        api: "/api/chat",
    });

    return (
        <div className="flex flex-col h-[calc(100vh-4rem)] max-w-4xl mx-auto p-4 md:p-6">
            <div className="flex items-center gap-2 mb-6">
                <div className="p-2 rounded-lg bg-primary/10 text-primary">
                    <Sparkles className="h-6 w-6" />
                </div>
                <div>
                    <h1 className="text-2xl font-bold tracking-tight">RAG Knowledge Assistant</h1>
                    <p className="text-sm text-muted-foreground">
                        Powered by NVIDIA NIM Llama 3.1 70B & Vector Search
                    </p>
                </div>
            </div>

            <Card className="flex-1 flex flex-col overflow-hidden border shadow-sm">
                <div className="flex-1 overflow-y-auto p-4 md:p-6 space-y-4">
                    {messages.length === 0 ? (
                        <div className="h-full flex flex-col items-center justify-center text-center p-8 text-muted-foreground">
                            <Bot className="h-12 w-12 mb-3 stroke-[1.5] text-muted-foreground/60" />
                            <h3 className="font-semibold text-lg text-foreground mb-1">
                                Ask anything about your documents
                            </h3>
                            <p className="max-w-md text-sm">
                                Upload PDFs on the Upload page, then ask questions here. The assistant will search your knowledge base to find relevant answers.
                            </p>
                        </div>
                    ) : (
                        messages.map((m) => (
                            <div
                                key={m.id}
                                className={`flex gap-3 ${
                                    m.role === "user" ? "justify-end" : "justify-start"
                                }`}
                            >
                                {m.role !== "user" && (
                                    <div className="w-8 h-8 rounded-full bg-primary/10 text-primary flex items-center justify-center shrink-0 mt-1">
                                        <Bot className="h-4 w-4" />
                                    </div>
                                )}
                                <div
                                    className={`max-w-[80%] rounded-2xl px-4 py-3 text-sm ${
                                        m.role === "user"
                                            ? "bg-primary text-primary-foreground rounded-br-none"
                                            : "bg-muted text-foreground rounded-bl-none"
                                    }`}
                                >
                                    <div className="whitespace-pre-wrap leading-relaxed">
                                        {m.content}
                                    </div>
                                </div>
                                {m.role === "user" && (
                                    <div className="w-8 h-8 rounded-full bg-muted text-muted-foreground flex items-center justify-center shrink-0 mt-1">
                                        <User className="h-4 w-4" />
                                    </div>
                                )}
                            </div>
                        ))
                    )}
                    {isLoading && (
                        <div className="flex items-center gap-3 text-sm text-muted-foreground pl-2">
                            <div className="w-8 h-8 rounded-full bg-primary/10 text-primary flex items-center justify-center shrink-0">
                                <Loader2 className="h-4 w-4 animate-spin" />
                            </div>
                            <span>Searching knowledge base & generating response...</span>
                        </div>
                    )}
                </div>

                <div className="p-4 border-t bg-background">
                    <form onSubmit={handleSubmit} className="flex gap-2">
                        <Input
                            value={input || ""}
                            onChange={handleInputChange}
                            placeholder="Ask a question about your uploaded documents..."
                            disabled={isLoading}
                            className="flex-1"
                        />
                        <Button type="submit" disabled={isLoading || !input?.trim()}>
                            {isLoading ? (
                                <Loader2 className="h-4 w-4 animate-spin" />
                            ) : (
                                <Send className="h-4 w-4" />
                            )}
                        </Button>
                    </form>
                </div>
            </Card>
        </div>
    );
}