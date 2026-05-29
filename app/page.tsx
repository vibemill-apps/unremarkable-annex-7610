"use client";

import { useState, useRef, useEffect } from "react";
import { systemPrompt, starterMessages, suggestedPrompts } from "@/lib/data";
import ChatBubble from "@/lib/components/ChatBubble";
import TypingIndicator from "@/lib/components/TypingIndicator";
import MessageInput from "@/lib/components/MessageInput";

interface Message {
  role: "user" | "assistant";
  content: string;
}

type Status = "idle" | "loading" | "error";

export default function Page() {
  const [messages, setMessages] = useState<Message[]>(starterMessages);
  const [status, setStatus] = useState<Status>("idle");
  const listRef = useRef<HTMLDivElement>(null);
  const [ready, setReady] = useState(false);

  useEffect(() => {
    const script = document.createElement("script");
    script.src = "https://js.puter.com/v2/";
    script.onload = () => setReady(true);
    document.body.appendChild(script);
    return () => {
      document.body.removeChild(script);
    };
  }, []);

  useEffect(() => {
    if (listRef.current) {
      listRef.current.scrollTop = listRef.current.scrollHeight;
    }
  }, [messages, status]);

  const handleSend = async (text: string) => {
    if (!text.trim() || status === "loading") return;

    const userMessage: Message = { role: "user", content: text.trim() };
    setMessages((prev) => [...prev, userMessage]);
    setStatus("loading");

    const history = messages.map((m) => ({
      role: m.role,
      content: m.content,
    }));
    history.push({ role: "user", content: text.trim() });

    try {
      const reply = await (window as any).puter.ai.chat(
        [
          { role: "system", content: systemPrompt },
          ...history,
        ],
        { model: "gpt-3.5-turbo" }
      );
      const assistantContent =
        typeof reply === "string" ? reply : reply?.message?.content || "";
      if (assistantContent) {
        const assistantMessage: Message = {
          role: "assistant",
          content: assistantContent,
        };
        setMessages((prev) => [...prev, assistantMessage]);
        setStatus("idle");
      } else {
        setStatus("error");
      }
    } catch {
      setStatus("error");
      // Still clear loading after a moment
      setTimeout(() => setStatus("idle"), 500);
    }
  };

  const handleClear = () => {
    setMessages(starterMessages);
    setStatus("idle");
  };

  return (
    <div className="flex flex-col h-screen bg-gradient-to-b from-slate-900 to-slate-800 text-white">
      {/* Header */}
      <header className="flex items-center gap-4 px-5 py-4 border-b border-slate-700 bg-slate-900/80 backdrop-blur-sm">
        <div className="w-10 h-10 rounded-full bg-emerald-500 flex items-center justify-center text-xl font-bold shadow-lg">
          🐛
        </div>
        <div>
          <h1 className="text-lg font-semibold tracking-tight">BugWhisper</h1>
          <p className="text-sm text-slate-400 -mt-0.5">
            Your conversational debugging partner
          </p>
        </div>
        <button
          onClick={handleClear}
          className="ml-auto text-xs text-slate-400 hover:text-white transition px-3 py-1.5 rounded-md border border-slate-600 hover:border-slate-400"
        >
          Clear chat
        </button>
      </header>

      {/* Message list */}
      <div
        ref={listRef}
        className="flex-1 overflow-y-auto px-4 py-4 space-y-3 scroll-smooth"
      >
        {messages.map((msg, idx) => (
          <ChatBubble key={idx} role={msg.role} content={msg.content} />
        ))}
        {status === "loading" && <TypingIndicator />}
        {status === "error" && (
          <div className="text-center text-amber-400 text-sm py-2">
            ⚠️ Sorry, something went wrong. Try again.
          </div>
        )}
      </div>

      {/* Suggested prompts (above input) */}
      <div className="px-4 pb-2 flex gap-2 overflow-x-auto">
        {suggestedPrompts.map((prompt, idx) => (
          <button
            key={idx}
            onClick={() => handleSend(prompt)}
            className="shrink-0 text-xs bg-slate-700 hover:bg-slate-600 text-slate-300 px-3 py-1.5 rounded-full border border-slate-600 transition whitespace-nowrap"
          >
            {prompt}
          </button>
        ))}
      </div>

      {/* Input bar */}
      <div className="border-t border-slate-700 bg-slate-900/90 backdrop-blur-sm">
        <MessageInput onSend={handleSend} disabled={status === "loading"} />
      </div>
    </div>
  );
}
// fix later
