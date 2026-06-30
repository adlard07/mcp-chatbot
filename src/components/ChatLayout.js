"use client";

import React, { useState } from "react";
import Sidebar from "./Sidebar";
import ChatHeader from "./ChatHeader";
import MessageList from "./MessageList";
import ChatInput from "./ChatInput";
import ContextPanel from "./ContextPanel";

export default function ChatLayout() {
    const conversations = [
        {
            id: "conv-1",
            title: "Personal Assistant",
            preview: "Reviewing your week, travel, and inbox context.",
            updated: "2m ago",
            status: "Active",
        },
        {
            id: "conv-2",
            title: "Project: Apollo",
            preview: "Checking delivery notes and roadmap action items.",
            updated: "1h ago",
            status: "In progress",
        },
        {
            id: "conv-3",
            title: "Travel Plans",
            preview: "Tracking flights, hotels, and itinerary context.",
            updated: "4h ago",
            status: "Ready",
        },
    ];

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
            text: "Sure — pulling your calendar, emails, notes, and MCP activity. I see a travel day Thursday, a project deadline Friday, and a follow-up email from your team. I also found a note titled ‘Q3 roadmap’.",
            sources: [
                { id: "cal-1", label: "Calendar" },
                { id: "gmail-1", label: "Gmail" },
                { id: "drive-1", label: "Drive" },
            ],
            citations: [
                { id: "s1", title: "Flight confirmation", source: "Gmail" },
                { id: "s2", title: "Roadmap note", source: "Drive" },
            ],
            actions: [
                { id: "act-1", label: "Review Weekly Agenda" },
                { id: "act-2", label: "Open Drive Context" },
                { id: "act-3", label: "Sync MCP Insights" },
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

        const responseTemplates = [
            {
                match: /privacy|context|data|personal/i,
                payload: {
                    text:
                        "I’m tracing the context across your inbox, calendar, and MCP workspace. I found an update from your manager, a calendar block for a prep session, and a note tagged #focus. Would you like me to surface the most urgent actions?",
                    sources: [
                        { id: "gmail-2", label: "Gmail" },
                        { id: "cal-2", label: "Calendar" },
                        { id: "mcp-1", label: "MCP Tools" },
                    ],
                    citations: [
                        { id: "s3", title: "Action item from manager", source: "Gmail" },
                        { id: "s4", title: "Focus block", source: "Calendar" },
                    ],
                    actions: [
                        { id: "act-4", label: "Summarize Priority Tasks" },
                        { id: "act-5", label: "Review MCP Notes" },
                        { id: "act-6", label: "Export Context Pack" },
                    ],
                },
            },
            {
                match: /meeting|agenda|week|schedule/i,
                payload: {
                    text:
                        "Your Tuesday and Wednesday are meeting-heavy, but Thursday is reserved for travel and focus time. I also found a follow-up item in Gmail and a Drive doc for Friday’s deliverable.",
                    sources: [
                        { id: "cal-3", label: "Calendar" },
                        { id: "drive-2", label: "Drive" },
                    ],
                    citations: [
                        { id: "s5", title: "Prep doc for deliverable", source: "Drive" },
                    ],
                    actions: [
                        { id: "act-7", label: "Show Meeting Brief" },
                        { id: "act-8", label: "Open Delivery Notes" },
                    ],
                },
            },
            {
                match: /.*/,
                payload: {
                    text:
                        "I’ve merged your personal context from Gmail, Drive, and Calendar. Here’s what matters most: a travel day Thursday, a key deliverable Friday, and a note marked Q3 planning. I can generate an action plan or summarize the relevant sources.",
                    sources: [
                        { id: "gmail-3", label: "Gmail" },
                        { id: "drive-3", label: "Drive" },
                        { id: "cal-4", label: "Calendar" },
                    ],
                    citations: [
                        { id: "s6", title: "Q3 roadmap note", source: "Drive" },
                    ],
                    actions: [
                        { id: "act-9", label: "Generate Action Plan" },
                        { id: "act-10", label: "Open Follow-up Email" },
                    ],
                },
            },
        ];

        const selected = responseTemplates.find((template) => template.match.test(text)).payload;

        setTimeout(() => {
            setMessages((m) =>
                m.map((msg) =>
                    msg.id === assistantPlaceholder.id
                        ? Object.assign({}, msg, {
                            typing: false,
                            text: selected.text,
                            sources: selected.sources,
                            citations: selected.citations,
                            actions: selected.actions,
                        })
                        : msg
                )
            );
        }, 1200 + Math.random() * 800);
    }

    function handleQuickAction(actionLabel) {
        const assistantPlaceholder = {
            id: Date.now() + 2,
            role: "assistant",
            typing: true,
            text: "",
        };

        const actionReplies = {
            "Review Weekly Agenda": {
                text:
                    "I’ve layered your agenda with recent emails and notes: Tuesday has a planning sync, Wednesday includes a status review, and Friday is focused on the deliverable handoff.",
                citations: [
                    { id: "s7", title: "Status review invite", source: "Calendar" },
                ],
            },
            "Open Drive Context": {
                text:
                    "Opening the most relevant Drive context now. I found the presentation draft and Q3 roadmap note, both linked to your Friday milestone.",
                citations: [
                    { id: "s8", title: "Q3 roadmap note", source: "Drive" },
                ],
            },
            "Sync MCP Insights": {
                text:
                    "MCP insights have been synchronized. Your next focus should be on the customer feedback summary and the upcoming cross-team review.",
                citations: [
                    { id: "s9", title: "MCP insight summary", source: "MCP Tools" },
                ],
            },
            "Summarize Priority Tasks": {
                text:
                    "I’ve distilled your top tasks: finalize the project deliverable, confirm travel logistics, and answer the manager’s follow-up email.",
                citations: [
                    { id: "s10", title: "Priority action list", source: "MCP Tools" },
                ],
            },
            "Review MCP Notes": {
                text:
                    "Reviewing your MCP notes uncovered a key objective: align the team on Q3 goals and update the roadmap document.",
                citations: [
                    { id: "s11", title: "Q3 goals note", source: "MCP Tools" },
                ],
            },
            "Export Context Pack": {
                text:
                    "Your context pack is ready to export. It includes calendar events, email highlights, Drive notes, and MCP action summaries.",
                citations: [
                    { id: "s12", title: "Export summary", source: "MCP Tools" },
                ],
            },
            "Show Meeting Brief": {
                text:
                    "Meeting brief prepared. The key agenda items are the client update, delivery timeline, and follow-up actions for the team.",
                citations: [
                    { id: "s13", title: "Meeting brief", source: "Calendar" },
                ],
            },
            "Open Delivery Notes": {
                text:
                    "Delivery notes are open. I found the handoff checklist and the latest draft of the rollout plan.",
                citations: [
                    { id: "s14", title: "Handoff checklist", source: "Drive" },
                ],
            },
            "Generate Action Plan": {
                text:
                    "Action plan generated: complete deliverable draft, confirm travel details, and send the pre-read deck to stakeholders.",
                citations: [
                    { id: "s15", title: "Action plan", source: "MCP Tools" },
                ],
            },
            "Open Follow-up Email": {
                text:
                    "I’ve opened the follow-up email. The sender wants a quick status update before Friday’s meeting.",
                citations: [
                    { id: "s16", title: "Follow-up email", source: "Gmail" },
                ],
            },
        };

        const selected = actionReplies[actionLabel] || {
            text: "I’ve captured that action. Let me pull the most relevant context and summarize it for you.",
            citations: [{ id: "s-default", title: "Action summary", source: "MCP Tools" }],
        };

        setMessages((m) => [...m, assistantPlaceholder]);

        setTimeout(() => {
            setMessages((m) =>
                m.map((msg) =>
                    msg.id === assistantPlaceholder.id
                        ? Object.assign({}, msg, {
                            typing: false,
                            text: selected.text,
                            sources: [{ id: "mcp-action", label: actionLabel }],
                            citations: selected.citations,
                            actions: [],
                        })
                        : msg
                )
            );
        }, 1000 + Math.random() * 600);
    }

    return (
        <div className="min-h-screen bg-zinc-50 text-zinc-900">
            <div className="max-w-7xl mx-auto flex h-screen">
                <Sidebar conversations={conversations} />

                <div className="flex-1 flex flex-col">
                    <ChatHeader />

                    <main className="flex-1 p-6 overflow-hidden">
                        <div className="flex h-full gap-6">
                            <div className="flex-1 bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden flex flex-col">
                                <MessageList messages={messages} onActionClick={handleQuickAction} />
                                <ChatInput onSend={sendMessage} />
                            </div>

                            <div className="w-80">
                                <ContextPanel onAction={handleQuickAction} />
                            </div>
                        </div>
                    </main>
                </div>
            </div>
        </div>
    );
}
