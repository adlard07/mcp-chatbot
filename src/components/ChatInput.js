"use client";

import React, { useState } from "react";

export default function ChatInput({ onSend }) {
    const [value, setValue] = useState("");

    function submit() {
        if (!value.trim()) return;
        onSend(value.trim());
        setValue("");
    }

    return (
        <div className="p-4 border-t border-gray-100">
            <div className="flex gap-3">
                <input
                    value={value}
                    onChange={(e) => setValue(e.target.value)}
                    onKeyDown={(e) => e.key === "Enter" && submit()}
                    placeholder="Ask about your context, files, or tasks..."
                    className="flex-1 px-4 py-2 rounded-md border border-gray-200 focus:outline-none focus:ring-2 focus:ring-indigo-200"
                />
                <button onClick={submit} className="px-4 py-2 rounded-md bg-indigo-600 text-white">
                    Send
                </button>
            </div>
        </div>
    );
}
