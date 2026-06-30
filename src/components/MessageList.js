"use client";

import React from "react";
import MessageBubble from "./MessageBubble";

export default function MessageList({ messages, onActionClick }) {
    return (
        <div className="flex-1 overflow-auto p-6 space-y-4">
            {messages.map((m) => (
                <MessageBubble key={m.id} message={m} onActionClick={onActionClick} />
            ))}
        </div>
    );
}
