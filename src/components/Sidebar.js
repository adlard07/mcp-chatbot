"use client";

import React from "react";

export default function Sidebar({ conversations }) {
    return (
        <aside className="w-72 bg-white border-r border-gray-100 p-4">
            <div className="flex items-center justify-between mb-6">
                <div>
                    <div className="text-sm font-semibold">Conversations</div>
                    <div className="text-xs text-zinc-500">Quick access</div>
                </div>
            </div>

            <div className="space-y-3">
                {conversations.map((conversation) => (
                    <div key={conversation.id} className="rounded-3xl border border-zinc-200 bg-zinc-50 p-4 shadow-sm hover:border-indigo-200 cursor-pointer transition">
                        <div className="text-sm font-semibold text-zinc-900">{conversation.title}</div>
                        <div className="mt-2 text-xs text-zinc-500">{conversation.preview}</div>
                        <div className="mt-3 flex items-center justify-between text-[11px] text-zinc-500">
                            <span>{conversation.updated}</span>
                            <span className="rounded-full bg-white px-2 py-0.5 text-zinc-600 border border-zinc-200">{conversation.status}</span>
                        </div>
                    </div>
                ))}
            </div>

            <div className="mt-6 pt-4 border-t border-gray-100 text-xs text-zinc-500">
                Context Sources
                <div className="mt-3 grid grid-cols-2 gap-2">
                    <span className="inline-flex items-center gap-2 rounded-md bg-zinc-50 px-2 py-1">Gmail</span>
                    <span className="inline-flex items-center gap-2 rounded-md bg-zinc-50 px-2 py-1">Calendar</span>
                    <span className="inline-flex items-center gap-2 rounded-md bg-zinc-50 px-2 py-1">Drive</span>
                    <span className="inline-flex items-center gap-2 rounded-md bg-zinc-50 px-2 py-1">Notes</span>
                </div>
            </div>
        </aside>
    );
}
