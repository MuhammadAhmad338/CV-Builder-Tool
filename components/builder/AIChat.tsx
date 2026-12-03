"use client"

import ReactMarkdown from "react-markdown";
import type { CVData } from "@/lib/cv-types";
import { useEffect, useRef, useState } from "react";
import { useI18n } from "@/components/I18nProvider";
import { Bot, LoaderCircle, MessageCircle, Send, Sparkles, X } from "lucide-react";


type Message = { role: "user" | "assistant"; content: string };

export default function AIChat({ cv }: { cv: CVData }) {
  const { dict, locale } = useI18n();
  const t = dict.chat;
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
        body: JSON.stringify({ messages: nextMessages, cv, locale }),
      });
      if (!response.ok) {
        const data = (await response.json()) as { error?: string };
        throw new Error(data.error || t.errorDefault);
      }
      if (!response.body) throw new Error(t.errorEmpty);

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
      setError(requestError instanceof Error ? requestError.message : t.errorGeneric);
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="ai-chat">
      {open && (
        <section className="ai-chat-panel" aria-label={t.panel}>
          <header>
            <span className="ai-chat-avatar"><Bot size={18} /></span>
            <div><b>{t.title}</b></div>
            <button onClick={() => setOpen(false)} aria-label={t.close}><X size={18} /></button>
          </header>

          <div className="ai-chat-messages" aria-live="polite">
            <div className="ai-chat-welcome">
              <span><Sparkles size={18} /></span>
              <b>{t.welcomeTitle}</b>
              <p>{t.welcomeText}</p>
            </div>
            {messages.length === 0 && (
              <div className="ai-chat-prompts">
                {t.prompts.map((prompt) => <button key={prompt} onClick={() => sendMessage(prompt)}>{prompt}</button>)}
              </div>
            )}
            {messages.map((message, index) => (
              <div className={`ai-message ${message.role}`} key={`${message.role}-${index}`}>
                {message.role === "assistant"
                  ? <ReactMarkdown>{message.content}</ReactMarkdown>
                  : message.content}
              </div>
            ))}
            {loading && <div className="ai-message assistant loading"><LoaderCircle className="spin" size={16} /> {t.thinking}</div>}
            {error && <div className="ai-chat-error">{error}</div>}
            <div ref={messagesEnd} />
          </div>

          <form onSubmit={(event) => { event.preventDefault(); sendMessage(input); }}>
            <textarea
              aria-label={t.inputLabel}
              value={input}
              onChange={(event) => setInput(event.target.value.slice(0, 4000))}
              onKeyDown={(event) => {
                if (event.key === "Enter" && !event.shiftKey) {
                  event.preventDefault();
                  sendMessage(input);
                }
              }}
              placeholder={t.placeholder}
              rows={1}
            />
            <button type="submit" disabled={!input.trim() || loading} aria-label={t.send}><Send size={17} /></button>
          </form>
          <small className="ai-chat-note">{t.note}</small>
        </section>
      )}
      <button className="ai-chat-toggle" onClick={() => setOpen((value) => !value)} aria-expanded={open} aria-label={open ? t.toggleClose : t.toggleOpen}>
        {open ? <X size={22} /> : <MessageCircle size={23} />}
        {!open && <span>{t.ask}</span>}
      </button>
    </div>
  );
}
