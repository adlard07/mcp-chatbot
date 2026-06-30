"use client";

import React from "react";

export default function ChatHeader() {
    return (
        <header className="h-16 bg-white border-b border-gray-100 flex items-center px-6">
            <div className="flex items-center gap-4">
                <div className="text-lg font-semibold">Context AI Workspace</div>
                <div className="text-xs text-zinc-500">Context-Aware Personal Data Ecosystem</div>
            </div>

            <div className="ml-auto flex items-center gap-4">
                <div className="text-sm text-zinc-600">Status: <span className="text-green-600 font-medium">Connected</span></div>
                <div className="px-3 py-1 bg-zinc-50 rounded-md text-sm text-zinc-700">MCP Tools</div>
            </div>
        </header>
    );
}
