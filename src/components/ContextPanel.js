"use client";

import React from "react";

const sources = [
    { id: "gmail", name: "Gmail", connected: true },
    { id: "calendar", name: "Calendar", connected: true },
    { id: "drive", name: "Drive", connected: true },
    { id: "notes", name: "Notes", connected: false },
    { id: "mcp", name: "MCP Tools", connected: true },
];

export default function ContextPanel() {
    return (
        <aside className="bg-white rounded-xl border border-gray-100 p-4 shadow-sm sticky top-6">
            <div className="text-sm font-semibold">Connected Sources</div>
            <div className="mt-3 space-y-2">
                {sources.map((s) => (
                    <div key={s.id} className="flex items-center justify-between">
                        <div className="text-sm">{s.name}</div>
                        <div className={`text-xs ${s.connected ? "text-green-600" : "text-zinc-400"}`}>
                            {s.connected ? "Connected" : "Not Connected"}
                        </div>
                    </div>
                ))}
            </div>

            <div className="mt-4 pt-3 border-t border-gray-100">
                <div className="text-xs text-zinc-500">Quick Actions</div>
                <div className="mt-2 grid gap-2">
                    <button className="text-sm px-3 py-2 bg-zinc-50 rounded-md border border-gray-100 text-left">Search Calendar</button>
                    <button className="text-sm px-3 py-2 bg-zinc-50 rounded-md border border-gray-100 text-left">Read Gmail</button>
                    <button className="text-sm px-3 py-2 bg-zinc-50 rounded-md border border-gray-100 text-left">Open Drive Context</button>
                </div>
            </div>
        </aside>
    );
}
