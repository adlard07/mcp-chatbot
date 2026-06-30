"use client";

import React from "react";

function SourceChip({ s }) {
    return (
        <span className="inline-flex items-center px-2 py-0.5 rounded-full text-xs bg-zinc-50 border border-gray-100">
            {s.label}
        </span>
    );
}

export default function MessageBubble({ message, onActionClick }) {
    const isUser = message.role === "user";

    return (
        <div className={`flex ${isUser ? "justify-end" : "justify-start"}`}>
            <div className={`${isUser ? "bg-indigo-600 text-white" : "bg-white text-zinc-900"} max-w-2xl p-4 rounded-xl shadow-sm border border-gray-100`}>
                <div className="text-sm whitespace-pre-wrap">{message.text}</div>

                {message.typing && (
                    <div className="mt-2 text-xs text-zinc-500">Thinking<span className="animate-pulse">...</span></div>
                )}

                {message.sources && (
                    <div className="mt-3 flex gap-2 flex-wrap">
                        {message.sources.map((s) => (
                            <SourceChip key={s.id} s={s} />
                        ))}
                    </div>
                )}

                {message.citations && (
                    <div className="mt-3 text-xs text-zinc-600 border-l-2 border-zinc-100 pl-3">
                        <div className="font-medium">Citations</div>
                        {message.citations.map((c) => (
                            <div key={c.id} className="mt-1">
                                <div className="text-sm font-medium">{c.title}</div>
                                <div className="text-xs text-zinc-500">Source: {c.source}</div>
                            </div>
                        ))}
                    </div>
                )}

                {message.actions && (
                    <div className="mt-3 flex flex-wrap gap-2">
                        {message.actions.map((a) => (
                            <button key={a.id} onClick={() => onActionClick?.(a.label)} className="text-sm px-3 py-1 bg-zinc-50 rounded-md border border-gray-100 hover:bg-zinc-100">
                                {a.label}
                            </button>
                        ))}
                    </div>
                )}
            </div>
        </div>
    );
}
