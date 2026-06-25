import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { useChat } from "@ai-sdk/react";
import { DefaultChatTransport, type UIMessage } from "ai";
import ReactMarkdown from "react-markdown";
import { X, Send, Sparkles } from "lucide-react";
import chatAvatar from "@/assets/chat-avatar.png";

const SUGGESTIONS = [
  "What is Luh Style?",
  "How does pricing work?",
  "How do I get started?",
];

function messageText(message: UIMessage) {
  return message.parts
    .map((part) => (part.type === "text" ? part.text : ""))
    .join("");
}

function getErrorMessage(err: unknown) {
  const message =
    err instanceof Error
      ? err.message
      : typeof err === "string"
        ? err
        : "Something went wrong. Please try again.";

  if (/quota|billing|insufficient_quota|429/i.test(message)) {
    return "Your AI provider quota is exhausted. Please add billing credits or switch to another API key/model.";
  }

  if (/api key|missing .*key|unauthorized|authentication|401|403/i.test(message)) {
    return "The chatbot API key is missing or invalid. Please check your provider settings.";
  }

  if (message === "An error occurred." || message.toLowerCase() === "an error occurred") {
    return "The AI service is unavailable right now. This usually means the provider quota is exhausted or the key settings need to be updated.";
  }

  return message;
}

function getFallbackReply(input: string) {
  const text = input.toLowerCase();

  if (text.includes("pricing") || text.includes("cost") || text.includes("plan")) {
    return "Our pricing is designed for different business sizes. Starter is great for getting started, Growth helps teams scale, and Atelier is for premium boutique operations. If you want, I can walk you through the best fit for your business.";
  }

  if (text.includes("tailorpro") || text.includes("orders") || text.includes("booking") || text.includes("calendar")) {
    return "TailorPro is built to help manage orders, customers, staff, payments, bookings, and reporting in one place. It’s especially useful when you want your boutique operations to stay organized and consistent.";
  }

  if (text.includes("luh style") || text.includes("fashion") || text.includes("social")) {
    return "Luh Style helps boutiques connect with customers through fashion discovery, trend content, and social-style features that support brand visibility and engagement.";
  }

  if (text.includes("how to get started") || text.includes("start")) {
    return "A good way to start is by choosing the right plan, setting up your catalog and bookings, and training your team on daily workflows. Once the basics are live, you can optimize your marketing and customer experience.";
  }

  return "I’m here to help with product questions, pricing, onboarding, and boutique growth. If the AI service is temporarily unavailable, you can still use the website details here or contact support for a more specific answer.";
}

export function ChatBot() {
  const [open, setOpen] = useState(false);
  const [input, setInput] = useState("");
  const [lastUserInput, setLastUserInput] = useState("");
  const [fallbackReply, setFallbackReply] = useState<string | null>(null);
  const scrollRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLTextAreaElement>(null);

  const { messages, sendMessage, status, error } = useChat({
    transport: new DefaultChatTransport({ api: "/api/chat" }),
  });

  const isLoading = status === "submitted" || status === "streaming";

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [messages, isLoading, open]);

  useEffect(() => {
    if (open) inputRef.current?.focus();
  }, [open, isLoading]);

  const submit = (text: string) => {
    const value = text.trim();
    if (!value || isLoading) return;
    setLastUserInput(value);
    setFallbackReply(null);
    sendMessage({ text: value });
    setInput("");
  };

  useEffect(() => {
    if (!error) {
      return;
    }

    if (lastUserInput.trim()) {
      setFallbackReply(getFallbackReply(lastUserInput));
    }
  }, [error, lastUserInput]);

  return (
    <>
      {/* Floating launcher */}
      <motion.button
        onClick={() => setOpen((v) => !v)}
        aria-label="Open chat assistant"
        initial={{ scale: 0, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ delay: 0.6, type: "spring", stiffness: 260, damping: 18 }}
        whileHover={{ scale: 1.06 }}
        whileTap={{ scale: 0.94 }}
        className="fixed bottom-5 right-5 z-[60] flex h-16 w-16 items-center justify-center rounded-full bg-primary shadow-glow ring-4 ring-gold/20"
      >
        <span className="absolute inset-0 animate-ping rounded-full bg-primary/30" />
        <img
          src={chatAvatar}
          alt="Loómiz assistant"
          width={512}
          height={512}
          className="relative h-12 w-12 object-contain drop-shadow"
        />
        <span className="absolute -right-0.5 -top-0.5 flex h-4 w-4 items-center justify-center rounded-full bg-gold text-[9px] font-bold text-primary-deep">
          AI
        </span>
      </motion.button>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, y: 24, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 24, scale: 0.95 }}
            transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
            className="fixed bottom-24 right-5 z-[60] flex h-[min(560px,75vh)] w-[min(380px,calc(100vw-2.5rem))] flex-col overflow-hidden rounded-3xl border border-border bg-card shadow-card"
          >
            {/* Header */}
            <div className="flex items-center gap-3 border-b border-border bg-primary px-4 py-3.5 text-primary-foreground">
              <span className="flex h-10 w-10 items-center justify-center rounded-full bg-primary-foreground/10">
                <img src={chatAvatar} alt="" width={512} height={512} className="h-8 w-8 object-contain" />
              </span>
              <div className="flex-1">
                <p className="font-serif text-sm font-bold leading-tight">Loómiz Assistant</p>
                <p className="flex items-center gap-1.5 text-[11px] text-primary-foreground/75">
                  <span className="h-1.5 w-1.5 rounded-full bg-gold" /> Online · replies instantly
                </p>
              </div>
              <button
                onClick={() => setOpen(false)}
                aria-label="Close chat"
                className="rounded-full p-1.5 text-primary-foreground/80 transition-colors hover:bg-primary-foreground/10 hover:text-primary-foreground"
              >
                <X size={18} />
              </button>
            </div>

            {/* Messages */}
            <div ref={scrollRef} className="flex-1 space-y-4 overflow-y-auto bg-cream/40 px-4 py-4">
              {messages.length === 0 && (
                <div className="rounded-2xl border border-border bg-card p-4 shadow-soft">
                  <p className="flex items-center gap-1.5 text-sm font-semibold text-foreground">
                    <Sparkles size={15} className="text-gold" /> Hi there! 👋
                  </p>
                  <p className="mt-1.5 text-sm text-muted-foreground">
                    I'm your Loómiz assistant. Ask me anything about TailorPro, Luh Style,
                    pricing or growing your boutique.
                  </p>
                  <div className="mt-3 flex flex-col gap-2">
                    {SUGGESTIONS.map((s) => (
                      <button
                        key={s}
                        onClick={() => submit(s)}
                        className="rounded-full border border-gold/30 bg-gold-soft/30 px-3 py-1.5 text-left text-xs font-medium text-accent-foreground transition-colors hover:border-gold hover:bg-gold-soft/50"
                      >
                        {s}
                      </button>
                    ))}
                  </div>
                </div>
              )}

              {messages.map((m) => {
                const isUser = m.role === "user";
                return (
                  <div key={m.id} className={`flex ${isUser ? "justify-end" : "justify-start"}`}>
                    <div
                      className={`max-w-[85%] rounded-2xl px-3.5 py-2.5 text-sm leading-relaxed ${
                        isUser
                          ? "rounded-br-sm bg-primary text-primary-foreground"
                          : "rounded-bl-sm border border-border bg-card text-foreground"
                      }`}
                    >
                      {isUser ? (
                        messageText(m)
                      ) : (
                        <div className="prose prose-sm max-w-none prose-p:my-1.5 prose-ul:my-1.5 prose-li:my-0.5 prose-strong:text-foreground prose-headings:text-foreground">
                          <ReactMarkdown>{messageText(m)}</ReactMarkdown>
                        </div>
                      )}
                    </div>
                  </div>
                );
              })}

              {isLoading && messages[messages.length - 1]?.role === "user" && (
                <div className="flex justify-start">
                  <div className="flex items-center gap-1.5 rounded-2xl rounded-bl-sm border border-border bg-card px-4 py-3">
                    {[0, 1, 2].map((i) => (
                      <span
                        key={i}
                        className="h-2 w-2 animate-bounce rounded-full bg-muted-foreground/60"
                        style={{ animationDelay: `${i * 0.15}s` }}
                      />
                    ))}
                  </div>
                </div>
              )}

              {fallbackReply && (
                <div className="rounded-2xl border border-border bg-card px-3.5 py-2.5 text-sm leading-relaxed text-foreground">
                  <ReactMarkdown>{fallbackReply}</ReactMarkdown>
                </div>
              )}

              {error && !fallbackReply && (
                <div className="rounded-xl bg-destructive/10 px-3 py-2 text-xs text-destructive">
                  <p className="font-medium">Chat error</p>
                  <p className="mt-1 break-words">{getErrorMessage(error)}</p>
                </div>
              )}
            </div>

            {/* Composer */}
            <form
              onSubmit={(e) => {
                e.preventDefault();
                submit(input);
              }}
              className="flex items-end gap-2 border-t border-border bg-card p-3"
            >
              <textarea
                ref={inputRef}
                value={input}
                onChange={(e) => setInput(e.target.value)}
                onKeyDown={(e) => {
                  if (e.key === "Enter" && !e.shiftKey) {
                    e.preventDefault();
                    submit(input);
                  }
                }}
                rows={1}
                placeholder="Ask me anything…"
                className="max-h-28 min-h-[40px] flex-1 resize-none rounded-2xl border border-border bg-background px-3.5 py-2.5 text-sm text-foreground outline-none transition-colors placeholder:text-muted-foreground focus:border-gold"
              />
              <button
                type="submit"
                disabled={isLoading || !input.trim()}
                aria-label="Send message"
                className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-primary text-primary-foreground transition-all hover:bg-primary-deep disabled:opacity-40"
              >
                <Send size={16} />
              </button>
            </form>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
