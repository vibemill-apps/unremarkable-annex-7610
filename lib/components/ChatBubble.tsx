"use client";

interface ChatBubbleProps {
  role: "user" | "assistant";
  content: string;
}

export default function ChatBubble({ role, content }: ChatBubbleProps) {
  const isUser = role === "user";

  // Format content: replace newlines with <br /> and detect code blocks
  const formatted = content
    .split("\n")
    .map((line, i) => (
      <span key={i}>
        {line}
        {i < content.split("\n").length - 1 && <br />}
      </span>
    ));

  return (
    <div className={`flex ${isUser ? "justify-end" : "justify-start"} items-end gap-2`}>
      {!isUser && (
        <div className="w-8 h-8 rounded-full bg-emerald-500 flex items-center justify-center text-base shrink-0 shadow">
          🐛
        </div>
      )}
      <div
        className={`max-w-[75%] px-4 py-2.5 rounded-2xl text-sm leading-relaxed shadow-md ${
          isUser
            ? "bg-emerald-600 text-white rounded-br-md"
            : "bg-slate-700 text-slate-100 rounded-bl-md"
        }`}
      >
        {formatted}
      </div>
      {isUser && (
        <div className="w-8 h-8 rounded-full bg-sky-500 flex items-center justify-center text-base shrink-0 shadow">
          👤
        </div>
      )}
    </div>
  );
}
