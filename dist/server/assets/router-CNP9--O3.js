import { QueryClientProvider, QueryClient } from "@tanstack/react-query";
import { Link, createRootRouteWithContext, useRouter, Outlet, HeadContent, Scripts, createFileRoute, lazyRouteComponent, createRouter } from "@tanstack/react-router";
import { jsxs, jsx, Fragment } from "react/jsx-runtime";
import { useState, useEffect, useRef } from "react";
import { motion, AnimatePresence } from "motion/react";
import { X, Menu, Instagram, Facebook, Youtube, MessageCircle, ArrowRight, Sparkles, Send } from "lucide-react";
import { useChat } from "@ai-sdk/react";
import { DefaultChatTransport, convertToModelMessages, streamText } from "ai";
import ReactMarkdown from "react-markdown";
import "dotenv/config";
import { createOpenAICompatible } from "@ai-sdk/openai-compatible";
const appCss = "/assets/styles-DARPRaKM.css";
const NAV_LINKS = [
  { label: "Luh Style", to: "/luh-style" },
  { label: "Pricing", to: "/pricing" },
  { label: "Resources", to: "/resources" },
  { label: "About Us", to: "/about" }
];
function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);
  return /* @__PURE__ */ jsxs(
    motion.header,
    {
      initial: { y: -80, opacity: 0 },
      animate: { y: 0, opacity: 1 },
      transition: { duration: 0.6, ease: [0.22, 1, 0.36, 1] },
      className: `fixed inset-x-0 top-0 z-50 transition-all duration-300 ${scrolled ? "border-b border-border/60 bg-background/70 backdrop-blur-xl shadow-soft" : "border-b border-transparent bg-transparent"}`,
      children: [
        /* @__PURE__ */ jsxs("nav", { className: "mx-auto flex max-w-7xl items-center justify-between px-5 py-4 lg:px-8", children: [
          /* @__PURE__ */ jsxs(Link, { to: "/", className: "font-serif text-2xl font-bold text-primary", children: [
            "Loómiz",
            /* @__PURE__ */ jsx("sup", { className: "text-gold", children: "®" })
          ] }),
          /* @__PURE__ */ jsx("div", { className: "hidden items-center gap-8 lg:flex", children: NAV_LINKS.map((link) => /* @__PURE__ */ jsxs(
            Link,
            {
              to: link.to,
              className: "group relative text-sm font-medium text-foreground/80 transition-colors hover:text-primary",
              activeProps: { className: "text-primary" },
              children: [
                link.label,
                /* @__PURE__ */ jsx("span", { className: "absolute -bottom-1.5 left-0 h-0.5 w-0 bg-gold transition-all duration-300 group-hover:w-full group-data-[status=active]:w-full" })
              ]
            },
            link.label
          )) }),
          /* @__PURE__ */ jsxs("div", { className: "flex items-center gap-3", children: [
            /* @__PURE__ */ jsx(
              Link,
              {
                to: "/pricing",
                className: "btn-shine hidden rounded-full bg-primary px-5 py-2.5 text-sm font-semibold text-primary-foreground shadow-soft transition-all duration-300 hover:-translate-y-0.5 hover:bg-primary-deep hover:shadow-card active:translate-y-0 sm:inline-flex",
                children: "Get Started"
              }
            ),
            /* @__PURE__ */ jsx(
              "button",
              {
                onClick: () => setOpen((v) => !v),
                className: "rounded-lg p-2 text-foreground lg:hidden",
                "aria-label": "Toggle menu",
                children: open ? /* @__PURE__ */ jsx(X, { size: 22 }) : /* @__PURE__ */ jsx(Menu, { size: 22 })
              }
            )
          ] })
        ] }),
        open && /* @__PURE__ */ jsx(
          motion.div,
          {
            initial: { opacity: 0, height: 0 },
            animate: { opacity: 1, height: "auto" },
            className: "overflow-hidden border-t border-border/60 bg-background/95 backdrop-blur-xl lg:hidden",
            children: /* @__PURE__ */ jsxs("div", { className: "flex flex-col gap-1 px-5 py-4", children: [
              NAV_LINKS.map((link) => /* @__PURE__ */ jsx(
                Link,
                {
                  to: link.to,
                  onClick: () => setOpen(false),
                  className: "rounded-lg px-3 py-2.5 text-sm font-medium text-foreground/80 transition-colors hover:bg-muted hover:text-primary",
                  activeProps: { className: "bg-muted text-primary" },
                  children: link.label
                },
                link.label
              )),
              /* @__PURE__ */ jsx(
                Link,
                {
                  to: "/pricing",
                  onClick: () => setOpen(false),
                  className: "mt-2 rounded-full bg-primary px-5 py-2.5 text-center text-sm font-semibold text-primary-foreground",
                  children: "Get Started"
                }
              )
            ] })
          }
        )
      ]
    }
  );
}
const COLUMNS = [
  { title: "Products", links: ["TailorPro", "Luh Style", "Pricing", "Features"] },
  { title: "Company", links: ["About Us", "Contact Us", "Privacy Policy", "Terms & Conditions"] },
  { title: "Resources", links: ["Help Center", "Guides", "Blog", "API Docs"] }
];
const SOCIALS = [Instagram, Facebook, Youtube, MessageCircle];
function Footer() {
  return /* @__PURE__ */ jsxs("footer", { className: "border-t border-border bg-cream/60", children: [
    /* @__PURE__ */ jsxs("div", { className: "mx-auto grid max-w-7xl gap-10 px-5 py-14 lg:grid-cols-5 lg:px-8", children: [
      /* @__PURE__ */ jsxs("div", { className: "lg:col-span-2", children: [
        /* @__PURE__ */ jsxs("p", { className: "font-serif text-2xl font-bold text-primary", children: [
          "Loómiz",
          /* @__PURE__ */ jsx("sup", { className: "text-gold", children: "®" })
        ] }),
        /* @__PURE__ */ jsx("p", { className: "mt-3 max-w-xs text-sm leading-relaxed text-muted-foreground", children: "Loómiz combines tailoring management, ecommerce and social discovery in one modern platform." }),
        /* @__PURE__ */ jsx("div", { className: "mt-5 flex gap-3", children: SOCIALS.map((Icon, i) => /* @__PURE__ */ jsx(
          "a",
          {
            href: "#top",
            "aria-label": "Social link",
            className: "flex h-9 w-9 items-center justify-center rounded-full border border-gold/30 text-gold transition-all duration-300 hover:-translate-y-0.5 hover:bg-gold hover:text-primary-deep",
            children: /* @__PURE__ */ jsx(Icon, { size: 16 })
          },
          i
        )) })
      ] }),
      COLUMNS.map((col) => /* @__PURE__ */ jsxs("div", { children: [
        /* @__PURE__ */ jsx("p", { className: "text-sm font-bold text-foreground", children: col.title }),
        /* @__PURE__ */ jsx("ul", { className: "mt-4 space-y-2.5", children: col.links.map((link) => /* @__PURE__ */ jsx("li", { children: /* @__PURE__ */ jsx(
          "a",
          {
            href: "#top",
            className: "text-sm text-muted-foreground transition-colors hover:text-primary",
            children: link
          }
        ) }, link)) })
      ] }, col.title)),
      /* @__PURE__ */ jsxs("div", { children: [
        /* @__PURE__ */ jsx("p", { className: "text-sm font-bold text-foreground", children: "Newsletter" }),
        /* @__PURE__ */ jsx("p", { className: "mt-4 text-sm text-muted-foreground", children: "Stay updated with our latest features and offers." }),
        /* @__PURE__ */ jsxs(
          "form",
          {
            onSubmit: (e) => e.preventDefault(),
            className: "mt-4 flex items-center gap-2 rounded-full border border-border bg-card p-1.5 pl-4 shadow-soft focus-within:border-gold",
            children: [
              /* @__PURE__ */ jsx(
                "input",
                {
                  type: "email",
                  required: true,
                  placeholder: "Enter your email",
                  className: "w-full bg-transparent text-sm text-foreground outline-none placeholder:text-muted-foreground"
                }
              ),
              /* @__PURE__ */ jsx(
                "button",
                {
                  type: "submit",
                  "aria-label": "Subscribe",
                  className: "flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-gold text-primary-deep transition-transform hover:scale-105 active:scale-95",
                  children: /* @__PURE__ */ jsx(ArrowRight, { size: 16 })
                }
              )
            ]
          }
        )
      ] })
    ] }),
    /* @__PURE__ */ jsx("div", { className: "border-t border-border py-5", children: /* @__PURE__ */ jsx("p", { className: "text-center text-xs text-muted-foreground", children: "© 2026 Loómiz. All rights reserved." }) })
  ] });
}
function MouseGlow() {
  const [pos, setPos] = useState({ x: -500, y: -500 });
  const [visible, setVisible] = useState(false);
  useEffect(() => {
    const move = (e) => {
      setPos({ x: e.clientX, y: e.clientY });
      setVisible(true);
    };
    const leave = () => setVisible(false);
    window.addEventListener("pointermove", move);
    window.addEventListener("pointerleave", leave);
    return () => {
      window.removeEventListener("pointermove", move);
      window.removeEventListener("pointerleave", leave);
    };
  }, []);
  return /* @__PURE__ */ jsx(
    "div",
    {
      "aria-hidden": true,
      className: "pointer-events-none fixed z-[1] hidden h-[34rem] w-[34rem] -translate-x-1/2 -translate-y-1/2 rounded-full opacity-0 blur-[90px] transition-opacity duration-500 md:block",
      style: {
        left: pos.x,
        top: pos.y,
        opacity: visible ? 0.5 : 0,
        background: "radial-gradient(circle, color-mix(in oklab, var(--color-gold) 55%, transparent), transparent 65%)"
      }
    }
  );
}
const chatAvatar = "/assets/chat-avatar-BGdFh0AY.png";
const SUGGESTIONS = [
  "What is Luh Style?",
  "How does pricing work?",
  "How do I get started?"
];
function messageText(message) {
  return message.parts.map((part) => part.type === "text" ? part.text : "").join("");
}
function getErrorMessage(err) {
  const message = err instanceof Error ? err.message : typeof err === "string" ? err : "Something went wrong. Please try again.";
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
function getFallbackReply(input) {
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
function ChatBot() {
  const [open, setOpen] = useState(false);
  const [input, setInput] = useState("");
  const [lastUserInput, setLastUserInput] = useState("");
  const [fallbackReply, setFallbackReply] = useState(null);
  const scrollRef = useRef(null);
  const inputRef = useRef(null);
  const { messages, sendMessage, status, error } = useChat({
    transport: new DefaultChatTransport({ api: "/api/chat" })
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
  const submit = (text) => {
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
  return /* @__PURE__ */ jsxs(Fragment, { children: [
    /* @__PURE__ */ jsxs(
      motion.button,
      {
        onClick: () => setOpen((v) => !v),
        "aria-label": "Open chat assistant",
        initial: { scale: 0, opacity: 0 },
        animate: { scale: 1, opacity: 1 },
        transition: { delay: 0.6, type: "spring", stiffness: 260, damping: 18 },
        whileHover: { scale: 1.06 },
        whileTap: { scale: 0.94 },
        className: "fixed bottom-5 right-5 z-[60] flex h-16 w-16 items-center justify-center rounded-full bg-primary shadow-glow ring-4 ring-gold/20",
        children: [
          /* @__PURE__ */ jsx("span", { className: "absolute inset-0 animate-ping rounded-full bg-primary/30" }),
          /* @__PURE__ */ jsx(
            "img",
            {
              src: chatAvatar,
              alt: "Loómiz assistant",
              width: 512,
              height: 512,
              className: "relative h-12 w-12 object-contain drop-shadow"
            }
          ),
          /* @__PURE__ */ jsx("span", { className: "absolute -right-0.5 -top-0.5 flex h-4 w-4 items-center justify-center rounded-full bg-gold text-[9px] font-bold text-primary-deep", children: "AI" })
        ]
      }
    ),
    /* @__PURE__ */ jsx(AnimatePresence, { children: open && /* @__PURE__ */ jsxs(
      motion.div,
      {
        initial: { opacity: 0, y: 24, scale: 0.95 },
        animate: { opacity: 1, y: 0, scale: 1 },
        exit: { opacity: 0, y: 24, scale: 0.95 },
        transition: { duration: 0.25, ease: [0.22, 1, 0.36, 1] },
        className: "fixed bottom-24 right-5 z-[60] flex h-[min(560px,75vh)] w-[min(380px,calc(100vw-2.5rem))] flex-col overflow-hidden rounded-3xl border border-border bg-card shadow-card",
        children: [
          /* @__PURE__ */ jsxs("div", { className: "flex items-center gap-3 border-b border-border bg-primary px-4 py-3.5 text-primary-foreground", children: [
            /* @__PURE__ */ jsx("span", { className: "flex h-10 w-10 items-center justify-center rounded-full bg-primary-foreground/10", children: /* @__PURE__ */ jsx("img", { src: chatAvatar, alt: "", width: 512, height: 512, className: "h-8 w-8 object-contain" }) }),
            /* @__PURE__ */ jsxs("div", { className: "flex-1", children: [
              /* @__PURE__ */ jsx("p", { className: "font-serif text-sm font-bold leading-tight", children: "Loómiz Assistant" }),
              /* @__PURE__ */ jsxs("p", { className: "flex items-center gap-1.5 text-[11px] text-primary-foreground/75", children: [
                /* @__PURE__ */ jsx("span", { className: "h-1.5 w-1.5 rounded-full bg-gold" }),
                " Online · replies instantly"
              ] })
            ] }),
            /* @__PURE__ */ jsx(
              "button",
              {
                onClick: () => setOpen(false),
                "aria-label": "Close chat",
                className: "rounded-full p-1.5 text-primary-foreground/80 transition-colors hover:bg-primary-foreground/10 hover:text-primary-foreground",
                children: /* @__PURE__ */ jsx(X, { size: 18 })
              }
            )
          ] }),
          /* @__PURE__ */ jsxs("div", { ref: scrollRef, className: "flex-1 space-y-4 overflow-y-auto bg-cream/40 px-4 py-4", children: [
            messages.length === 0 && /* @__PURE__ */ jsxs("div", { className: "rounded-2xl border border-border bg-card p-4 shadow-soft", children: [
              /* @__PURE__ */ jsxs("p", { className: "flex items-center gap-1.5 text-sm font-semibold text-foreground", children: [
                /* @__PURE__ */ jsx(Sparkles, { size: 15, className: "text-gold" }),
                " Hi there! 👋"
              ] }),
              /* @__PURE__ */ jsx("p", { className: "mt-1.5 text-sm text-muted-foreground", children: "I'm your Loómiz assistant. Ask me anything about TailorPro, Luh Style, pricing or growing your boutique." }),
              /* @__PURE__ */ jsx("div", { className: "mt-3 flex flex-col gap-2", children: SUGGESTIONS.map((s) => /* @__PURE__ */ jsx(
                "button",
                {
                  onClick: () => submit(s),
                  className: "rounded-full border border-gold/30 bg-gold-soft/30 px-3 py-1.5 text-left text-xs font-medium text-accent-foreground transition-colors hover:border-gold hover:bg-gold-soft/50",
                  children: s
                },
                s
              )) })
            ] }),
            messages.map((m) => {
              const isUser = m.role === "user";
              return /* @__PURE__ */ jsx("div", { className: `flex ${isUser ? "justify-end" : "justify-start"}`, children: /* @__PURE__ */ jsx(
                "div",
                {
                  className: `max-w-[85%] rounded-2xl px-3.5 py-2.5 text-sm leading-relaxed ${isUser ? "rounded-br-sm bg-primary text-primary-foreground" : "rounded-bl-sm border border-border bg-card text-foreground"}`,
                  children: isUser ? messageText(m) : /* @__PURE__ */ jsx("div", { className: "prose prose-sm max-w-none prose-p:my-1.5 prose-ul:my-1.5 prose-li:my-0.5 prose-strong:text-foreground prose-headings:text-foreground", children: /* @__PURE__ */ jsx(ReactMarkdown, { children: messageText(m) }) })
                }
              ) }, m.id);
            }),
            isLoading && messages[messages.length - 1]?.role === "user" && /* @__PURE__ */ jsx("div", { className: "flex justify-start", children: /* @__PURE__ */ jsx("div", { className: "flex items-center gap-1.5 rounded-2xl rounded-bl-sm border border-border bg-card px-4 py-3", children: [0, 1, 2].map((i) => /* @__PURE__ */ jsx(
              "span",
              {
                className: "h-2 w-2 animate-bounce rounded-full bg-muted-foreground/60",
                style: { animationDelay: `${i * 0.15}s` }
              },
              i
            )) }) }),
            fallbackReply && /* @__PURE__ */ jsx("div", { className: "rounded-2xl border border-border bg-card px-3.5 py-2.5 text-sm leading-relaxed text-foreground", children: /* @__PURE__ */ jsx(ReactMarkdown, { children: fallbackReply }) }),
            error && !fallbackReply && /* @__PURE__ */ jsxs("div", { className: "rounded-xl bg-destructive/10 px-3 py-2 text-xs text-destructive", children: [
              /* @__PURE__ */ jsx("p", { className: "font-medium", children: "Chat error" }),
              /* @__PURE__ */ jsx("p", { className: "mt-1 break-words", children: getErrorMessage(error) })
            ] })
          ] }),
          /* @__PURE__ */ jsxs(
            "form",
            {
              onSubmit: (e) => {
                e.preventDefault();
                submit(input);
              },
              className: "flex items-end gap-2 border-t border-border bg-card p-3",
              children: [
                /* @__PURE__ */ jsx(
                  "textarea",
                  {
                    ref: inputRef,
                    value: input,
                    onChange: (e) => setInput(e.target.value),
                    onKeyDown: (e) => {
                      if (e.key === "Enter" && !e.shiftKey) {
                        e.preventDefault();
                        submit(input);
                      }
                    },
                    rows: 1,
                    placeholder: "Ask me anything…",
                    className: "max-h-28 min-h-[40px] flex-1 resize-none rounded-2xl border border-border bg-background px-3.5 py-2.5 text-sm text-foreground outline-none transition-colors placeholder:text-muted-foreground focus:border-gold"
                  }
                ),
                /* @__PURE__ */ jsx(
                  "button",
                  {
                    type: "submit",
                    disabled: isLoading || !input.trim(),
                    "aria-label": "Send message",
                    className: "flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-primary text-primary-foreground transition-all hover:bg-primary-deep disabled:opacity-40",
                    children: /* @__PURE__ */ jsx(Send, { size: 16 })
                  }
                )
              ]
            }
          )
        ]
      }
    ) })
  ] });
}
function NotFoundComponent() {
  return /* @__PURE__ */ jsx("div", { className: "flex min-h-screen items-center justify-center bg-background px-4", children: /* @__PURE__ */ jsxs("div", { className: "max-w-md text-center", children: [
    /* @__PURE__ */ jsx("h1", { className: "text-7xl font-bold text-foreground", children: "404" }),
    /* @__PURE__ */ jsx("h2", { className: "mt-4 text-xl font-semibold text-foreground", children: "Page not found" }),
    /* @__PURE__ */ jsx("p", { className: "mt-2 text-sm text-muted-foreground", children: "The page you're looking for doesn't exist or has been moved." }),
    /* @__PURE__ */ jsx("div", { className: "mt-6", children: /* @__PURE__ */ jsx(
      Link,
      {
        to: "/",
        className: "inline-flex items-center justify-center rounded-md bg-primary px-4 py-2 text-sm font-medium text-primary-foreground transition-colors hover:bg-primary/90",
        children: "Go home"
      }
    ) })
  ] }) });
}
function ErrorComponent({ error, reset }) {
  console.error(error);
  const router2 = useRouter();
  return /* @__PURE__ */ jsx("div", { className: "flex min-h-screen items-center justify-center bg-background px-4", children: /* @__PURE__ */ jsxs("div", { className: "max-w-md text-center", children: [
    /* @__PURE__ */ jsx("h1", { className: "text-xl font-semibold tracking-tight text-foreground", children: "This page didn't load" }),
    /* @__PURE__ */ jsx("p", { className: "mt-2 text-sm text-muted-foreground", children: "Something went wrong on our end. You can try refreshing or head back home." }),
    /* @__PURE__ */ jsxs("div", { className: "mt-6 flex flex-wrap justify-center gap-2", children: [
      /* @__PURE__ */ jsx(
        "button",
        {
          onClick: () => {
            router2.invalidate();
            reset();
          },
          className: "inline-flex items-center justify-center rounded-md bg-primary px-4 py-2 text-sm font-medium text-primary-foreground transition-colors hover:bg-primary/90",
          children: "Try again"
        }
      ),
      /* @__PURE__ */ jsx(
        "a",
        {
          href: "/",
          className: "inline-flex items-center justify-center rounded-md border border-input bg-background px-4 py-2 text-sm font-medium text-foreground transition-colors hover:bg-accent",
          children: "Go home"
        }
      )
    ] })
  ] }) });
}
const Route$7 = createRootRouteWithContext()({
  head: () => ({
    meta: [
      { charSet: "utf-8" },
      { name: "viewport", content: "width=device-width, initial-scale=1" },
      { title: "Loómiz" },
      { name: "description", content: "Loómiz website" },
      { name: "author", content: "Loómiz" },
      { property: "og:title", content: "Loómiz" },
      { property: "og:description", content: "Loómiz website" },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary" },
      { name: "twitter:site", content: "@Loómiz" }
    ],
    links: [
      { rel: "preconnect", href: "https://fonts.googleapis.com" },
      { rel: "preconnect", href: "https://fonts.gstatic.com", crossOrigin: "anonymous" },
      {
        rel: "stylesheet",
        href: "https://fonts.googleapis.com/css2?family=Fraunces:opsz,wght@9..144,400;9..144,500;9..144,600;9..144,700&family=Plus+Jakarta+Sans:wght@400;500;600;700;800&display=swap"
      },
      {
        rel: "stylesheet",
        href: appCss
      }
    ]
  }),
  shellComponent: RootShell,
  component: RootComponent,
  notFoundComponent: NotFoundComponent,
  errorComponent: ErrorComponent
});
function RootShell({ children }) {
  return /* @__PURE__ */ jsxs("html", { lang: "en", children: [
    /* @__PURE__ */ jsx("head", { children: /* @__PURE__ */ jsx(HeadContent, {}) }),
    /* @__PURE__ */ jsxs("body", { children: [
      children,
      /* @__PURE__ */ jsx(Scripts, {})
    ] })
  ] });
}
function RootComponent() {
  const { queryClient } = Route$7.useRouteContext();
  return /* @__PURE__ */ jsx(QueryClientProvider, { client: queryClient, children: /* @__PURE__ */ jsxs("div", { className: "relative min-h-screen bg-background", children: [
    /* @__PURE__ */ jsx(MouseGlow, {}),
    /* @__PURE__ */ jsx(Navbar, {}),
    /* @__PURE__ */ jsx("main", { children: /* @__PURE__ */ jsx(Outlet, {}) }),
    /* @__PURE__ */ jsx(Footer, {}),
    /* @__PURE__ */ jsx(ChatBot, {})
  ] }) });
}
const BASE_URL = "";
const Route$6 = createFileRoute("/sitemap.xml")({
  server: {
    handlers: {
      GET: async () => {
        const entries = [{ path: "/", changefreq: "weekly", priority: "1.0" }];
        const urls = entries.map(
          (e) => [
            `  <url>`,
            `    <loc>${BASE_URL}${e.path}</loc>`,
            e.changefreq ? `    <changefreq>${e.changefreq}</changefreq>` : null,
            e.priority ? `    <priority>${e.priority}</priority>` : null,
            `  </url>`
          ].filter(Boolean).join("\n")
        );
        const xml = [
          `<?xml version="1.0" encoding="UTF-8"?>`,
          `<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">`,
          ...urls,
          `</urlset>`
        ].join("\n");
        return new Response(xml, {
          headers: {
            "Content-Type": "application/xml",
            "Cache-Control": "public, max-age=3600"
          }
        });
      }
    }
  }
});
const $$splitComponentImporter$4 = () => import("./resources-C2DyxFqn.js");
const Route$5 = createFileRoute("/resources")({
  head: () => ({
    meta: [{
      title: "Resources — Guides, Help & Docs for Boutiques | Loómiz"
    }, {
      name: "description",
      content: "Everything you need to master Loómiz — help center, step-by-step guides, video tutorials, blog articles and developer docs."
    }, {
      property: "og:title",
      content: "Resources — Loómiz"
    }, {
      property: "og:description",
      content: "Guides, tutorials, help center and docs for Loómiz."
    }]
  }),
  component: lazyRouteComponent($$splitComponentImporter$4, "component")
});
const $$splitComponentImporter$3 = () => import("./pricing-m0fqqdcQ.js");
const Route$4 = createFileRoute("/pricing")({
  head: () => ({
    meta: [{
      title: "Pricing — Simple Plans for Every Boutique | Loómiz"
    }, {
      name: "description",
      content: "Choose the Loómiz plan that fits your boutique — Starter, Growth or Atelier. Transparent monthly and yearly pricing with no hidden fees."
    }, {
      property: "og:title",
      content: "Pricing — Loómiz"
    }, {
      property: "og:description",
      content: "Simple, transparent pricing for tailoring businesses."
    }]
  }),
  component: lazyRouteComponent($$splitComponentImporter$3, "component")
});
const $$splitComponentImporter$2 = () => import("./luh-style-96TMis6E.js");
const Route$3 = createFileRoute("/luh-style")({
  head: () => ({
    meta: [{
      title: "Luh Style — Fashion Discovery & Social for Boutiques | Loómiz"
    }, {
      name: "description",
      content: "Luh Style is where fashion is discovered — explore trends, reels, designers and boutiques near you, and grow your brand's social presence."
    }, {
      property: "og:title",
      content: "Luh Style — Fashion Discovery | Loómiz"
    }, {
      property: "og:description",
      content: "Explore trends, reels and boutiques near you with Luh Style."
    }]
  }),
  component: lazyRouteComponent($$splitComponentImporter$2, "component")
});
const aboutAtelier = "/assets/about-atelier-D1GydaaY.jpg";
const $$splitComponentImporter$1 = () => import("./about-Ag2mCmD0.js");
const Route$2 = createFileRoute("/about")({
  head: () => ({
    meta: [{
      title: "About Us — Our Story & Mission | Loómiz"
    }, {
      name: "description",
      content: "Loómiz is on a mission to empower tailoring and boutique businesses with modern tools for management, discovery and growth. Meet the team behind it."
    }, {
      property: "og:title",
      content: "About Us — Loómiz"
    }, {
      property: "og:description",
      content: "Empowering boutiques with modern tools to grow."
    }, {
      property: "og:image",
      content: aboutAtelier
    }, {
      name: "twitter:image",
      content: aboutAtelier
    }]
  }),
  component: lazyRouteComponent($$splitComponentImporter$1, "component")
});
const $$splitComponentImporter = () => import("./index-4aGITalF.js");
const Route$1 = createFileRoute("/")({
  head: () => ({
    meta: [{
      title: "Loómiz — Run, Sell & Grow Your Tailoring Business"
    }, {
      name: "description",
      content: "Loómiz unites TailorPro business management with Luh Style fashion discovery — manage orders, bookings and payments while attracting more customers."
    }, {
      property: "og:title",
      content: "Loómiz — One Platform for Tailoring Businesses"
    }, {
      property: "og:description",
      content: "Manage operations and grow your boutique with TailorPro and Luh Style, all in one modern platform."
    }]
  }),
  component: lazyRouteComponent($$splitComponentImporter, "component")
});
const DEFAULT_OPENAI_BASE_URL = "https://api.openai.com/v1";
const DEFAULT_GEMINI_BASE_URL = "https://generativelanguage.googleapis.com/v1beta/openai";
function getProviderConfig(providerName) {
  const provider = providerName.toLowerCase();
  const baseURL = provider === "gemini" ? process.env.GEMINI_BASE_URL ?? DEFAULT_GEMINI_BASE_URL : process.env.OPENAI_BASE_URL ?? DEFAULT_OPENAI_BASE_URL;
  const apiKey = provider === "gemini" ? process.env.GEMINI_API_KEY : process.env.OPENAI_API_KEY;
  return {
    provider,
    baseURL,
    apiKey
  };
}
function getDefaultModel(providerName) {
  return providerName === "gemini" ? "gemini-1.5-flash" : "gpt-4o-mini";
}
function getOrderedProviders() {
  const preferred = (process.env.AI_PROVIDER ?? "openai").toLowerCase();
  const providers = preferred === "gemini" ? ["gemini", "openai"] : ["openai", "gemini"];
  return providers.filter((provider) => {
    const config = getProviderConfig(provider);
    return Boolean(config.apiKey);
  });
}
function createAiProvider(providerName = "openai") {
  const { provider, baseURL, apiKey } = getProviderConfig(providerName);
  if (!apiKey) {
    throw new Error(
      provider === "gemini" ? "Missing GEMINI_API_KEY" : "Missing OPENAI_API_KEY"
    );
  }
  return createOpenAICompatible({
    name: provider,
    baseURL,
    headers: {
      Authorization: `Bearer ${apiKey}`
    }
  });
}
function getAiModelName(providerName = "openai") {
  return process.env.AI_MODEL ?? getDefaultModel(providerName);
}
function getFallbackAiProviders() {
  return getOrderedProviders();
}
const SYSTEM_PROMPT = `You are a helpful assistant for the website.
You can help with product questions, onboarding, pricing, and general business guidance.
Be warm, concise, and helpful. Use short paragraphs and bullets when needed.`;
const Route = createFileRoute("/api/chat")({
  server: {
    handlers: {
      POST: async ({ request }) => {
        const { messages } = await request.json();
        if (!Array.isArray(messages)) {
          return new Response("Messages are required", { status: 400 });
        }
        const fallbackProviders = getFallbackAiProviders();
        const firstErrorMessages = [];
        for (const providerName of fallbackProviders) {
          try {
            const provider = createAiProvider(providerName);
            const modelName = getAiModelName(providerName);
            const model = provider(modelName);
            const convertedMessages = await convertToModelMessages(messages);
            const result = await streamText({
              model,
              system: SYSTEM_PROMPT,
              messages: convertedMessages
            });
            return result.toUIMessageStreamResponse({
              originalMessages: messages
            });
          } catch (error) {
            const message2 = error instanceof Error ? error.message : String(error);
            firstErrorMessages.push(`${providerName}: ${message2}`);
            console.error(`Chat provider failed (${providerName})`, error);
          }
        }
        const message = firstErrorMessages.length > 0 ? firstErrorMessages.join(" | ") : "AI provider error";
        return new Response(message, { status: 500 });
      }
    }
  }
});
const SitemapDotxmlRoute = Route$6.update({
  id: "/sitemap.xml",
  path: "/sitemap.xml",
  getParentRoute: () => Route$7
});
const ResourcesRoute = Route$5.update({
  id: "/resources",
  path: "/resources",
  getParentRoute: () => Route$7
});
const PricingRoute = Route$4.update({
  id: "/pricing",
  path: "/pricing",
  getParentRoute: () => Route$7
});
const LuhStyleRoute = Route$3.update({
  id: "/luh-style",
  path: "/luh-style",
  getParentRoute: () => Route$7
});
const AboutRoute = Route$2.update({
  id: "/about",
  path: "/about",
  getParentRoute: () => Route$7
});
const IndexRoute = Route$1.update({
  id: "/",
  path: "/",
  getParentRoute: () => Route$7
});
const ApiChatRoute = Route.update({
  id: "/api/chat",
  path: "/api/chat",
  getParentRoute: () => Route$7
});
const rootRouteChildren = {
  IndexRoute,
  AboutRoute,
  LuhStyleRoute,
  PricingRoute,
  ResourcesRoute,
  SitemapDotxmlRoute,
  ApiChatRoute
};
const routeTree = Route$7._addFileChildren(rootRouteChildren)._addFileTypes();
const getRouter = () => {
  const queryClient = new QueryClient();
  const router2 = createRouter({
    routeTree,
    context: { queryClient },
    scrollRestoration: true,
    defaultPreloadStaleTime: 0
  });
  return router2;
};
const router = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  getRouter
}, Symbol.toStringTag, { value: "Module" }));
export {
  aboutAtelier as a,
  router as r
};
