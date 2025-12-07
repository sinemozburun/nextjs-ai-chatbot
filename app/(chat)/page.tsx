"use client";

import { useState } from "react";

export default function ChatPage() {
  const [studentName, setStudentName] = useState("");
  const [input, setInput] = useState("");
  const [messages, setMessages] = useState<any[]>([]);
  const [loading, setLoading] = useState(false);

  async function sendMessage() {
    if (!input || !studentName) return;

    const newMessage = { role: "user", text: input };
    setMessages((prev) => [...prev, newMessage]);
    setInput("");
    setLoading(true);

    const res = await fetch("/api/miniteach", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        message: newMessage.text,
        studentName,
      }),
    });

    const data = await res.json();

    const replyMessage = {
      role: "assistant",
      text: data.reply || "AI could not generate a response.",
    };

    setMessages((prev) => [...prev, replyMessage]);
    setLoading(false);
  }

  return (
    <div className="flex flex-col h-screen bg-gray-100">
      <div className="p-4 bg-indigo-600 text-white font-bold text-lg shadow-md">
        📘 Mikro Öğretim Ajanı – Chat
      </div>

      <div className="p-3 border-b bg-white">
        <input
          className="w-full p-2 border rounded mb-2"
          placeholder="Öğrenci adı (örn: Ahmet Yılmaz)"
          value={studentName}
          onChange={(e) => setStudentName(e.target.value)}
        />
      </div>

      <div className="flex-1 overflow-y-auto p-4 space-y-3">
        {messages.map((msg, index) => (
          <div
            key={index}
            className={`p-3 rounded-xl max-w-[80%] ${
              msg.role === "user"
                ? "bg-indigo-500 text-white ml-auto"
                : "bg-white border border-gray-300"
            }`}
          >
            {msg.text}
          </div>
        ))}

        {loading && (
          <div className="p-3 bg-gray-200 rounded-xl inline-block">
            Yazıyor...
          </div>
        )}
      </div>

      <div className="p-4 bg-white border-t flex gap-2">
        <input
          className="flex-1 p-2 border rounded"
          placeholder="Mesaj yaz…"
          value={input}
          onChange={(e) => setInput(e.target.value)}
          onKeyDown={(e) => e.key === "Enter" && sendMessage()}
        />
        <button
          className="bg-indigo-600 text-white px-4 py-2 rounded"
          onClick={sendMessage}
        >
          Gönder
        </button>
      </div>
    </div>
  );
}
