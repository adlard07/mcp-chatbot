"use client";

import React from "react";

const sources = [
    { id: "conv-1", title: "Personal Assistant" },
    { id: "conv-2", title: "Project: Apollo" },
    { id: "conv-3", title: "Travel Plans" },
];

export default function Sidebar() {
    return (
        <aside className="w-72 bg-white border-r border-gray-100 p-4">
            <div className="flex items-center justify-between mb-6">
                <div>
                    <div className="text-sm font-semibold">Conversations</div>
                    <div className="text-xs text-zinc-500">Quick access</div>
                </div>
            </div>

            <div className="space-y-2">
                {sources.map((s) => (
                    <div key={s.id} className="p-3 rounded-lg hover:bg-zinc-50 cursor-pointer">
                        <div className="text-sm font-medium">{s.title}</div>
                        <div className="text-xs text-zinc-500">Last message • 2h</div>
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
