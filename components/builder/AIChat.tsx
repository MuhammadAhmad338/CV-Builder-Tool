"use client";

import { useEffect, useRef, useState } from "react";
import { Bot, LoaderCircle, MessageCircle, Send, Sparkles, X } from "lucide-react";
import ReactMarkdown from "react-markdown";
import type { CVData } from "@/lib/cv-types";

type Message = { role: "user" | "assistant"; content: string };
const starterPrompts = ["Review my CV", "Improve my summary", "Write a stronger achievement bullet"];

export default function AIChat({ cv }: { cv: CVData }) {
  const [open, setOpen] = useState(false);
  const [messages, setMessages] = useState<Message[]>([]);
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const messagesEnd = useRef<HTMLDivElement>(null);

  useEffect(() => {
    messagesEnd.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages, loading]);

  async function sendMessage(text: string) {
    const content = text.trim();
    if (!content || loading) return;

    const nextMessages: Message[] = [...messages, { role: "user", content }];
    setMessages(nextMessages);
    setInput("");
    setError("");
    setLoading(true);

    try {
      const response = await fetch("/api/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ messages: nextMessages, cv }),
      });
      if (!response.ok) {
        const data = (await response.json()) as { error?: string };
        throw new Error(data.error || "The AI coach could not answer.");
      }
      if (!response.body) throw new Error("The AI coach returned an empty response.");

      setMessages((current) => [...current, { role: "assistant", content: "" }]);
      const reader = response.body.getReader();
      const decoder = new TextDecoder();

      while (true) {
        const { done, value } = await reader.read();
        if (done) break;
        const chunk = decoder.decode(value, { stream: true });
        setMessages((current) => {
          const updated = [...current];
          const previous = updated[updated.length - 1];
          updated[updated.length - 1] = { role: "assistant", content: `${previous.content}${chunk}` };
          return updated;
        });
      }
      const finalChunk = decoder.decode();
      if (finalChunk) {
        setMessages((current) => {
          const updated = [...current];
          const previous = updated[updated.length - 1];
          updated[updated.length - 1] = { role: "assistant", content: `${previous.content}${finalChunk}` };
          return updated;
        });
      }
    } catch (requestError) {
      setError(requestError instanceof Error ? requestError.message : "Something went wrong.");
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="ai-chat">
      {open && (
        <section className="ai-chat-panel" aria-label="AI CV coach">
          <header>
            <span className="ai-chat-avatar"><Bot size={18} /></span>
            <div><b>AI CV coach</b></div>
            <button onClick={() => setOpen(false)} aria-label="Close AI coach"><X size={18} /></button>
          </header>

          <div className="ai-chat-messages" aria-live="polite">
            <div className="ai-chat-welcome">
              <span><Sparkles size={18} /></span>
              <b>Let’s make your CV stronger</b>
              <p>I can review the CV you’re editing, rewrite sections, and suggest ATS-friendly wording.</p>
            </div>
            {messages.length === 0 && (
              <div className="ai-chat-prompts">
                {starterPrompts.map((prompt) => <button key={prompt} onClick={() => sendMessage(prompt)}>{prompt}</button>)}
              </div>
            )}
            {messages.map((message, index) => (
              <div className={`ai-message ${message.role}`} key={`${message.role}-${index}`}>
                {message.role === "assistant"
                  ? <ReactMarkdown>{message.content}</ReactMarkdown>
                  : message.content}
              </div>
            ))}
            {loading && <div className="ai-message assistant loading"><LoaderCircle className="spin" size={16} /> Thinking…</div>}
            {error && <div className="ai-chat-error">{error}</div>}
            <div ref={messagesEnd} />
          </div>

          <form onSubmit={(event) => { event.preventDefault(); sendMessage(input); }}>
            <textarea
              aria-label="Message AI CV coach"
              value={input}
              onChange={(event) => setInput(event.target.value.slice(0, 4000))}
              onKeyDown={(event) => {
                if (event.key === "Enter" && !event.shiftKey) {
                  event.preventDefault();
                  sendMessage(input);
                }
              }}
              placeholder="Ask about your CV…"
              rows={1}
            />
            <button type="submit" disabled={!input.trim() || loading} aria-label="Send message"><Send size={17} /></button>
          </form>
          <small className="ai-chat-note">AI can make mistakes. Check important details.</small>
        </section>
      )}
      <button className="ai-chat-toggle" onClick={() => setOpen((value) => !value)} aria-expanded={open} aria-label={open ? "Close AI CV coach" : "Open AI CV coach"}>
        {open ? <X size={22} /> : <MessageCircle size={23} />}
        {!open && <span>Ask AI</span>}
      </button>
    </div>
  );
}
