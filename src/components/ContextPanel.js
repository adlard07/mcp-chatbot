"use client";

import React from "react";

const sources = [
    { id: "gmail", name: "Gmail", connected: true },
    { id: "calendar", name: "Calendar", connected: true },
    { id: "drive", name: "Drive", connected: true },
    { id: "notes", name: "Notes", connected: false },
    { id: "mcp", name: "MCP Tools", connected: true },
];

export default function ContextPanel({ onAction }) {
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
                <div className="mt-3 space-y-3">
                    <button onClick={() => onAction?.("Review Weekly Agenda")} className="w-full text-left px-3 py-3 bg-zinc-50 rounded-xl border border-gray-100 hover:bg-zinc-100">
                        <div className="font-medium text-sm">Review Weekly Agenda</div>
                        <div className="text-xs text-zinc-500">See the most important calendar items and blockers.</div>
                    </button>
                    <button onClick={() => onAction?.("Summarize Gmail Threads")} className="w-full text-left px-3 py-3 bg-zinc-50 rounded-xl border border-gray-100 hover:bg-zinc-100">
                        <div className="font-medium text-sm">Summarize Gmail Threads</div>
                        <div className="text-xs text-zinc-500">Extract key decisions from recent conversations.</div>
                    </button>
                    <button onClick={() => onAction?.("Launch MCP Insight Pack")} className="w-full text-left px-3 py-3 bg-zinc-50 rounded-xl border border-gray-100 hover:bg-zinc-100">
                        <div className="font-medium text-sm">Launch MCP Insight Pack</div>
                        <div className="text-xs text-zinc-500">Generate context-aware recommendations across tools.</div>
                    </button>
                </div>
            </div>
        </aside>
    );
}
