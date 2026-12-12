"use client";

import { useState } from "react";

interface CodeBlockProps {
  code: string;
  lang?: string;
  filename?: string;
}

export default function CodeBlock({ code, lang = "bash", filename }: CodeBlockProps) {
  const [copied, setCopied] = useState(false);

  const handleCopy = () => {
    navigator.clipboard.writeText(code);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="rounded-lg border border-gray-200 overflow-hidden bg-[#0d1117] my-4 group">
      {filename && (
        <div className="flex items-center justify-between px-4 py-2 border-b border-white/[0.06] bg-[#161b22]">
          <span className="text-xs text-gray-400 font-mono">{filename}</span>
          <span className="text-[10px] uppercase tracking-wider text-gray-500">{lang}</span>
        </div>
      )}
      <div className="relative">
        <pre className="p-4 overflow-x-auto text-[13px] leading-relaxed font-mono text-gray-300">
          <code>{code}</code>
        </pre>
        <button
          onClick={handleCopy}
          className="absolute top-3 right-3 px-2.5 py-1 text-[11px] font-medium rounded-md bg-white/[0.06] text-gray-400 border border-white/[0.08] hover:bg-white/[0.1] hover:text-white transition opacity-0 group-hover:opacity-100"
        >
          {copied ? "Copied!" : "Copy"}
        </button>
      </div>
    </div>
  );
}
