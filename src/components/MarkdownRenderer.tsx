"use client";

import React, { useState, useCallback } from "react";
import ReactMarkdown from "react-markdown";
import remarkGfm from "remark-gfm";
import { Prism as SyntaxHighlighter } from "react-syntax-highlighter";
import { oneLight } from "react-syntax-highlighter/dist/esm/styles/prism";
import type { Components } from "react-markdown";

function CopyButton({ code }: { code: string }) {
  const [copied, setCopied] = useState(false);

  const handleCopy = useCallback(async () => {
    await navigator.clipboard.writeText(code);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  }, [code]);

  return (
    <button
      onClick={handleCopy}
      className="px-2 py-0.5 text-xs text-gray-500 hover:text-gray-700 transition-colors"
    >
      {copied ? "복사됨!" : "복사"}
    </button>
  );
}

const components: Components = {
  code({ className, children, ...props }) {
    const match = /language-(\w+)/.exec(className || "");
    const codeString = String(children).replace(/\n$/, "");

    if (match) {
      return (
        <div className="my-2 rounded-lg overflow-hidden border border-gray-200">
          <div className="flex items-center justify-between px-3 py-1.5 bg-gray-100 border-b border-gray-200">
            <span className="text-xs text-gray-500 font-mono">
              {match[1]}
            </span>
            <CopyButton code={codeString} />
          </div>
          <SyntaxHighlighter
            style={oneLight}
            language={match[1]}
            PreTag="div"
            customStyle={{
              margin: 0,
              padding: "12px",
              fontSize: "13px",
              background: "#FAFAFA",
            }}
          >
            {codeString}
          </SyntaxHighlighter>
        </div>
      );
    }

    return (
      <code
        className="bg-gray-100 text-rose-600 px-1.5 py-0.5 rounded text-sm font-mono"
        {...props}
      >
        {children}
      </code>
    );
  },
  p({ children }) {
    return <p className="my-1.5 leading-relaxed">{children}</p>;
  },
  ul({ children }) {
    return <ul className="my-1.5 ml-4 list-disc space-y-0.5">{children}</ul>;
  },
  ol({ children }) {
    return (
      <ol className="my-1.5 ml-4 list-decimal space-y-0.5">{children}</ol>
    );
  },
  li({ children }) {
    return <li className="leading-relaxed">{children}</li>;
  },
  h2({ children }) {
    return (
      <h2 className="text-base font-bold mt-3 mb-1.5 text-gray-800">
        {children}
      </h2>
    );
  },
  h3({ children }) {
    return (
      <h3 className="text-sm font-bold mt-2.5 mb-1 text-gray-800">
        {children}
      </h3>
    );
  },
  table({ children }) {
    return (
      <div className="my-2 overflow-x-auto">
        <table className="min-w-full text-sm border-collapse border border-gray-200">
          {children}
        </table>
      </div>
    );
  },
  th({ children }) {
    return (
      <th className="px-3 py-1.5 bg-gray-100 border border-gray-200 font-semibold text-left">
        {children}
      </th>
    );
  },
  td({ children }) {
    return (
      <td className="px-3 py-1.5 border border-gray-200">{children}</td>
    );
  },
  blockquote({ children }) {
    return (
      <blockquote className="my-2 pl-3 border-l-3 border-gray-300 text-gray-600">
        {children}
      </blockquote>
    );
  },
  strong({ children }) {
    return <strong className="font-semibold">{children}</strong>;
  },
};

export default function MarkdownRenderer({ content }: { content: string }) {
  return (
    <div className="markdown-content text-sm text-gray-900">
      <ReactMarkdown remarkPlugins={[remarkGfm]} components={components}>
        {content}
      </ReactMarkdown>
    </div>
  );
}
