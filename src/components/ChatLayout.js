"use client";

import React, { useState } from "react";
import Sidebar from "./Sidebar";
import ChatHeader from "./ChatHeader";
import MessageList from "./MessageList";
import ChatInput from "./ChatInput";
import ContextPanel from "./ContextPanel";

export default function ChatLayout() {
    const [messages, setMessages] = useState([
        {
            id: 1,
            role: "user",
            text: "Hey — can you summarize my upcoming week and any personal context I should know about?",
            time: "9:12 AM",
        },
        {
            id: 2,
            role: "assistant",
            typing: false,
            text: "Sure — pulling your calendar, emails, and notes. I see a travel day Thursday and a project deadline on Friday. Would you like a prioritized summary?",
            sources: [
                { id: "cal-1", label: "Calendar", hint: "Travel: Thu 8:00 AM" },
                { id: "gmail-1", label: "Gmail", hint: "Ticket confirmation" },
            ],
            actions: [
                { id: "act-1", label: "Search Calendar" },
                { id: "act-2", label: "Open Trip Details" },
            ],
        },
    ]);

    function sendMessage(text) {
        const userMsg = {
            id: Date.now(),
            role: "user",
            text,
            time: new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" }),
        };
        setMessages((m) => [...m, userMsg]);

        const assistantPlaceholder = {
            id: Date.now() + 1,
            role: "assistant",
            typing: true,
            text: "",
        };
        setMessages((m) => [...m, assistantPlaceholder]);

        setTimeout(() => {
            setMessages((m) =>
                m.map((msg) =>
                    msg.id === assistantPlaceholder.id
                        ? Object.assign({}, msg, {
                            typing: false,
                            text:
                                "I've fetched context: your calendar has 3 meetings Tuesday-Wednesday, travel on Thursday, and a deliverable Friday. Also found a recent email with a ticket and a note titled 'Q3 roadmap'.",
                            sources: [
                                { id: "cal-1", label: "Calendar" },
                                { id: "gmail-1", label: "Gmail" },
                                { id: "drive-1", label: "Drive" },
                            ],
                            citations: [
                                { id: "s1", title: "Flight confirmation", source: "Gmail" },
                            ],
                            actions: [
                                { id: "act-1", label: "Open Drive Context" },
                                { id: "act-2", label: "Read Ticket" },
                            ],
                        })
                        : msg
                )
            );
        }, 1200 + Math.random() * 800);
    }

    return (
        <div className="min-h-screen bg-zinc-50 text-zinc-900">
            <div className="max-w-7xl mx-auto flex h-screen">
                <Sidebar />

                <div className="flex-1 flex flex-col">
                    <ChatHeader />

                    <main className="flex-1 p-6 overflow-hidden">
                        <div className="flex h-full gap-6">
                            <div className="flex-1 bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden flex flex-col">
                                <MessageList messages={messages} />
                                <ChatInput onSend={sendMessage} />
                            </div>

                            <div className="w-80">
                                <ContextPanel />
                            </div>
                        </div>
                    </main>
                </div>
            </div>
        </div>
    );
}
