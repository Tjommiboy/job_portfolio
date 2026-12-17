import React, { useState, useRef, useEffect } from "react";
import { createPortal } from "react-dom";
import ReactMarkdown from "react-markdown";
import Draggable from "react-draggable";
import { MessageCircle, Send, X } from "lucide-react";
import { useLanguage } from "../i18n/LanguageContext";

export default function ChatBot() {
  const { t, lang } = useLanguage();
  const [messages, setMessages] = useState([]);
  const [input, setInput] = useState("");
  const [isOpen, setIsOpen] = useState(false);
  const [height, setHeight] = useState(320);
  const [loading, setLoading] = useState(false);

  const messagesEndRef = useRef(null);
  const chatContainerRef = useRef(null);
  const nodeRef = useRef(null);

  const handleSend = async (e) => {
    e.preventDefault();

    if (!input.trim()) return;

    const userMessage = input;

    setMessages((prev) => [...prev, { sender: "user", text: userMessage }]);

    setInput("");
    setLoading(true);

    try {
      // Always use the live function, also while developing locally.
      // (To test the local emulator instead, put
      // VITE_CHAT_URL=http://localhost:5001/my-portfolio-cd16e/us-central1/askAnthropic
      // in a .env.local file.)
      const baseUrl =
        import.meta.env.VITE_CHAT_URL ||
        "https://askanthropic-hdk7woyz5a-uc.a.run.app";

      const res = await fetch(baseUrl, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          question: userMessage,
          lang, // "en", "no" or "th": the bot answers in this language
        }),
      });

      const data = await res.json();

      if (data.reply) {
        setMessages((prev) => [
          ...prev,
          {
            sender: "ai",
            text: data.reply,
          },
        ]);
      } else {
        setMessages((prev) => [
          ...prev,
          {
            sender: "ai",
            text: t("chat.noResponse"),
          },
        ]);
      }
    } catch (err) {
      console.error("ChatBot error:", err);

      setMessages((prev) => [
        ...prev,
        {
          sender: "ai",
          text: t("chat.unreachable"),
        },
      ]);
    } finally {
      setLoading(false);
    }
  };

  // Smart auto-scroll
  useEffect(() => {
    const container = chatContainerRef.current;

    if (!container) return;

    const isNearBottom =
      container.scrollHeight - container.scrollTop - container.clientHeight <
      100;

    if (isNearBottom) {
      messagesEndRef.current?.scrollIntoView({
        behavior: "smooth",
      });
    }
  }, [messages, loading]);

  if (!isOpen) {
    return (
      <button
        className="chat-open-btn w-[90%] bg-gradient-to-r from-orange-400/30 to-rose-300/30 hover:from-orange-400/60 hover:to-rose-300/50 text-[var(--text-strong)] px-2 py-2 mt-1 gap-2 rounded-ui shadow-lg flex items-center transition-all duration-500 hover:scale-105 hover:shadow-xl"
        onClick={() => setIsOpen(true)}
      >
        <MessageCircle className="size-5" aria-hidden="true" />
        {t("chat.open")}
      </button>
    );
  }

  // createPortal draws the chat window directly inside <body>, outside the
  // sidebar. The sidebar's glass effect (backdrop-filter) and scrolling
  // (overflow) would otherwise trap the window and cut it off.
  return createPortal(
    <Draggable nodeRef={nodeRef} cancel=".no-drag">
      <div
        ref={nodeRef}
        className="chat-panel fixed z-[100] bottom-4 left-4 md:left-[14rem] rounded-ui flex flex-col overflow-hidden
        w-11/12 max-w-sm md:w-96 lg:w-[320px]"
        style={{ height }}
      >
        {/* Header */}
        <div className="flex justify-between items-center px-3 py-2 bg-gradient-title text-[var(--on-accent)] cursor-move">
          <h2 className="text-base font-semibold">{t("chat.title")}</h2>

          <button
            className="size-8 flex items-center justify-center rounded-ui hover:bg-black/15 no-drag"
            onClick={() => setIsOpen(false)}
            aria-label={t("chat.close")}
          >
            <X className="size-4" aria-hidden="true" />
          </button>
        </div>

        {/* Messages */}
        <div
          ref={chatContainerRef}
          className="flex-1 overflow-y-auto p-3 space-y-2 text-sm no-drag"
          aria-live="polite"
        >
          {messages.map((msg, i) => (
            <div
              key={i}
              className={`flex ${
                msg.sender === "user" ? "justify-end" : "justify-start"
              }`}
            >
              <div
                className={`inline-block px-3 py-2 rounded-ui break-words max-w-[80%] ${
                  msg.sender === "user"
                    ? "bg-gradient-title text-[var(--on-accent)]"
                    : "bg-[var(--bubble-bg)]"
                }`}
              >
                {msg.sender === "ai" ? (
                  <ReactMarkdown>{msg.text}</ReactMarkdown>
                ) : (
                  msg.text
                )}
              </div>
            </div>
          ))}

          {/* Loading Spinner */}
          {loading && (
            <div className="flex justify-start">
              <div className="w-4 h-4 border-2 border-current border-t-transparent rounded-full animate-spin"></div>
            </div>
          )}

          {/* Scroll Target */}
          <div ref={messagesEndRef} />
        </div>

        {/* Input */}
        <form
          onSubmit={handleSend}
          className="flex gap-2 p-2 border-t border-[var(--glass-edge)] no-drag"
        >
          <input
            type="text"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            placeholder={t("chat.placeholder")}
            lang={{ en: "en", no: "nb", th: "th" }[lang]} // spellcheck and keyboard hints
            aria-label={t("chat.question")}
            className="flex-1 min-w-0 px-3 py-2 text-sm rounded-ui bg-transparent border border-[var(--input-border)] text-[var(--natural-4)] placeholder:text-[var(--text-muted)]"
          />

          <button
            type="submit"
            aria-label={t("chat.send")}
            className="size-9 shrink-0 flex items-center justify-center rounded-ui bg-gradient-title text-[var(--on-accent)] hover:opacity-90 transition-opacity"
          >
            <Send className="size-4" aria-hidden="true" />
          </button>
        </form>
      </div>
    </Draggable>,
    document.body
  );
}
