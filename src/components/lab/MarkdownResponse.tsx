"use client";

import type { Components } from "react-markdown";
import ReactMarkdown from "react-markdown";
import remarkGfm from "remark-gfm";

const components: Components = {
  h1: ({ children }) => <h1 className="markdown-response-h1">{children}</h1>,
  h2: ({ children }) => <h2 className="markdown-response-h2">{children}</h2>,
  h3: ({ children }) => <h3 className="markdown-response-h3">{children}</h3>,
  p: ({ children }) => <p className="markdown-response-paragraph">{children}</p>,
  ul: ({ children }) => <ul className="markdown-response-list markdown-response-list-unordered">{children}</ul>,
  ol: ({ children }) => <ol className="markdown-response-list markdown-response-list-ordered">{children}</ol>,
  li: ({ children }) => <li>{children}</li>,
  blockquote: ({ children }) => <blockquote className="markdown-response-blockquote">{children}</blockquote>,
  hr: () => <hr className="markdown-response-divider" />,
  a: ({ href, children }) => <a className="markdown-response-link" href={href} target="_blank" rel="noopener noreferrer">{children}</a>,
  code: ({ className, children, ...props }) => {
    const isBlock = Boolean(className) || String(children).includes("\n");
    return <code className={`${isBlock ? "markdown-response-code-block" : "markdown-response-code-inline"} ${className ?? ""}`} {...props}>{children}</code>;
  },
  pre: ({ children }) => <pre className="markdown-response-pre">{children}</pre>,
  table: ({ children }) => <div className="markdown-response-table-wrap"><table className="markdown-response-table">{children}</table></div>,
  thead: ({ children }) => <thead>{children}</thead>,
  tbody: ({ children }) => <tbody>{children}</tbody>,
  tr: ({ children }) => <tr>{children}</tr>,
  th: ({ children }) => <th>{children}</th>,
  td: ({ children }) => <td>{children}</td>,
};

type MarkdownResponseProps = { content: string };

export function MarkdownResponse({ content }: MarkdownResponseProps) {
  if (!content.trim()) return <p className="markdown-response-empty">No response content was returned.</p>;
  return <div className="markdown-response"><ReactMarkdown remarkPlugins={[remarkGfm]} components={components}>{content}</ReactMarkdown></div>;
}
