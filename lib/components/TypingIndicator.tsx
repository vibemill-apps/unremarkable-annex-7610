"use client";

import { useState, useEffect } from "react";

export default function TypingIndicator() {
  const [dots, setDots] = useState(".");

  useEffect(() => {
    const interval = setInterval(() => {
      setDots((prev) => (prev.length >= 3 ? "." : prev + "."));
    }, 500);
    return () => clearInterval(interval);
  }, []);

  return (
    <div className="flex justify-start items-end gap-2">
      <div className="w-8 h-8 rounded-full bg-emerald-500 flex items-center justify-center text-base shrink-0 shadow">
        🐛
      </div>
      <div className="bg-slate-700 text-slate-300 px-4 py-2.5 rounded-2xl rounded-bl-md text-sm shadow-md">
        <span className="font-mono">{dots}</span>
      </div>
    </div>
  );
}
