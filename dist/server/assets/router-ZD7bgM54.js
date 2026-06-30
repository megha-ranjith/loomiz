import { QueryClientProvider, QueryClient } from "@tanstack/react-query";
import { useRouter, Link, createRootRouteWithContext, Outlet, HeadContent, Scripts, createFileRoute, lazyRouteComponent, createRouter } from "@tanstack/react-router";
import { jsxs, jsx, Fragment } from "react/jsx-runtime";
import { useState, useEffect, useRef } from "react";
import { motion, AnimatePresence } from "motion/react";
import { X, Menu, Instagram, Facebook, Youtube, MessageCircle, ArrowRight, Sparkles, Send } from "lucide-react";
import { useChat } from "@ai-sdk/react";
import { DefaultChatTransport, streamText, convertToModelMessages } from "ai";
import ReactMarkdown from "react-markdown";
import { createOpenAICompatible } from "@ai-sdk/openai-compatible";
import { MongoClient, ObjectId } from "mongodb";
import nodemailer from "nodemailer";
const appCss = "/assets/styles-DQohmS--.css";
function reportLovableError(error, context = {}) {
  if (typeof window === "undefined") return;
  window.__lovableEvents?.captureException?.(
    error,
    {
      source: "react_error_boundary",
      route: window.location.pathname,
      ...context
    },
    {
      mechanism: "react_error_boundary",
      handled: false,
      severity: "error"
    }
  );
}
const NAV_LINKS = [
  { label: "Luh Style", to: "/luh-style" },
  { label: "Pricing", to: "/pricing" },
  { label: "Resources", to: "/resources" },
  { label: "About Us", to: "/about" }
];
function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const router2 = useRouter();
  const goHome = (event) => {
    event.preventDefault();
    event.stopPropagation();
    setOpen(false);
    void router2.navigate({ to: "/" });
    window.setTimeout(() => {
      if (window.location.pathname !== "/") {
        window.location.assign("/");
      }
    }, 50);
  };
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
      className: `fixed inset-x-0 top-0 z-[100] transition-all duration-300 ${scrolled ? "border-b border-line bg-[#fffbf4]/90 backdrop-blur-xl shadow-soft" : "border-b border-transparent bg-transparent"}`,
      children: [
        /* @__PURE__ */ jsxs("nav", { className: "mx-auto flex max-w-7xl items-center justify-between px-5 py-4 lg:px-8", children: [
          /* @__PURE__ */ jsxs(
            Link,
            {
              to: "/",
              onClick: goHome,
              className: "font-serif text-2xl font-bold text-[#073f33]",
              children: [
                "Loómiz",
                /* @__PURE__ */ jsx("sup", { className: "text-gold", children: "®" })
              ]
            }
          ),
          /* @__PURE__ */ jsx("div", { className: "hidden items-center gap-8 lg:flex", children: NAV_LINKS.map((link) => /* @__PURE__ */ jsxs(
            Link,
            {
              to: link.to,
              className: "group relative text-sm font-medium text-charcoal/80 transition-colors hover:text-[#073f33]",
              activeProps: { className: "text-[#073f33]" },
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
                className: "btn-shine hidden rounded-lg bg-[#073f33] px-5 py-2.5 text-sm font-bold text-white shadow-soft transition-all duration-300 hover:-translate-y-0.5 hover:bg-[#052e25] hover:shadow-card active:translate-y-0 sm:inline-flex",
                children: "Get Started"
              }
            ),
            /* @__PURE__ */ jsx(
              "button",
              {
                onClick: () => setOpen((v) => !v),
                className: "rounded-lg p-2 text-ink lg:hidden",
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
            className: "overflow-hidden border-t border-line bg-[#fffbf4]/95 backdrop-blur-xl lg:hidden",
            children: /* @__PURE__ */ jsxs("div", { className: "flex flex-col gap-1 px-5 py-4", children: [
              NAV_LINKS.map((link) => /* @__PURE__ */ jsx(
                Link,
                {
                  to: link.to,
                  onClick: () => setOpen(false),
                  className: "rounded-lg px-3 py-2.5 text-sm font-medium text-charcoal/80 transition-colors hover:bg-[#f4ead8] hover:text-[#073f33]",
                  activeProps: { className: "bg-[#f4ead8] text-[#073f33]" },
                  children: link.label
                },
                link.label
              )),
              /* @__PURE__ */ jsx(
                Link,
                {
                  to: "/pricing",
                  onClick: () => setOpen(false),
                  className: "mt-2 rounded-lg bg-[#073f33] px-5 py-2.5 text-center text-sm font-bold text-white",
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
  {
    title: "Products",
    links: ["TailorPro", "Luh Style", "Pricing", "Features"]
  },
  {
    title: "Company",
    links: ["About Us", "Contact Us", "Privacy Policy", "Terms & Conditions"]
  },
  { title: "Resources", links: ["Help Center", "Guides", "Blog", "API Docs"] }
];
const SOCIALS = [Instagram, Facebook, Youtube, MessageCircle];
function Footer() {
  return /* @__PURE__ */ jsxs("footer", { className: "border-t border-line bg-[#fffdf8]", children: [
    /* @__PURE__ */ jsxs("div", { className: "mx-auto grid max-w-7xl gap-10 px-5 py-14 lg:grid-cols-5 lg:px-8", children: [
      /* @__PURE__ */ jsxs("div", { className: "lg:col-span-2", children: [
        /* @__PURE__ */ jsxs(Link, { to: "/", className: "font-serif text-2xl font-bold text-[#073f33]", children: [
          "Loómiz",
          /* @__PURE__ */ jsx("sup", { className: "text-gold", children: "®" })
        ] }),
        /* @__PURE__ */ jsx("p", { className: "mt-3 max-w-xs text-sm leading-relaxed text-charcoal/75", children: "Loómiz combines tailoring management, ecommerce and social discovery in one modern platform." }),
        /* @__PURE__ */ jsx("div", { className: "mt-5 flex gap-3", children: SOCIALS.map((Icon, i) => /* @__PURE__ */ jsx(
          "a",
          {
            href: "#top",
            "aria-label": "Social link",
            className: "flex h-9 w-9 items-center justify-center rounded-full border border-gold/30 text-gold transition-all duration-300 hover:-translate-y-0.5 hover:bg-gold hover:text-white",
            children: /* @__PURE__ */ jsx(Icon, { size: 16 })
          },
          i
        )) })
      ] }),
      COLUMNS.map((col) => /* @__PURE__ */ jsxs("div", { children: [
        /* @__PURE__ */ jsx("p", { className: "text-sm font-bold text-ink", children: col.title }),
        /* @__PURE__ */ jsx("ul", { className: "mt-4 space-y-2.5", children: col.links.map((link) => /* @__PURE__ */ jsx("li", { children: /* @__PURE__ */ jsx(
          "a",
          {
            href: "#top",
            className: "text-sm text-charcoal/75 transition-colors hover:text-gold",
            children: link
          }
        ) }, link)) })
      ] }, col.title)),
      /* @__PURE__ */ jsxs("div", { children: [
        /* @__PURE__ */ jsx("p", { className: "text-sm font-bold text-ink", children: "Newsletter" }),
        /* @__PURE__ */ jsx("p", { className: "mt-4 text-sm text-charcoal/75", children: "Stay updated with our latest features and offers." }),
        /* @__PURE__ */ jsxs(
          "form",
          {
            onSubmit: (e) => e.preventDefault(),
            className: "mt-4 flex items-center gap-2 rounded-full border border-line bg-white/90 p-1.5 pl-4 shadow-soft focus-within:border-gold",
            children: [
              /* @__PURE__ */ jsx(
                "input",
                {
                  type: "email",
                  required: true,
                  placeholder: "Enter your email",
                  className: "w-full bg-transparent text-sm text-ink outline-none placeholder:text-charcoal/60"
                }
              ),
              /* @__PURE__ */ jsx(
                "button",
                {
                  type: "submit",
                  "aria-label": "Subscribe",
                  className: "flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-[#073f33] text-white transition-transform hover:scale-105 active:scale-95",
                  children: /* @__PURE__ */ jsx(ArrowRight, { size: 16 })
                }
              )
            ]
          }
        )
      ] })
    ] }),
    /* @__PURE__ */ jsx("div", { className: "border-t border-line py-5", children: /* @__PURE__ */ jsx("p", { className: "text-center text-xs text-charcoal/60", children: "© 2026 Loómiz. All rights reserved." }) })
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
function ChatBot() {
  const [open, setOpen] = useState(false);
  const [input, setInput] = useState("");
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
    sendMessage({ text: value });
    setInput("");
  };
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
            /* @__PURE__ */ jsx("span", { className: "flex h-10 w-10 items-center justify-center rounded-full bg-primary-foreground/10", children: /* @__PURE__ */ jsx(
              "img",
              {
                src: chatAvatar,
                alt: "",
                width: 512,
                height: 512,
                className: "h-8 w-8 object-contain"
              }
            ) }),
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
          /* @__PURE__ */ jsxs(
            "div",
            {
              ref: scrollRef,
              className: "flex-1 space-y-4 overflow-y-auto bg-cream/40 px-4 py-4",
              children: [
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
                  return /* @__PURE__ */ jsx(
                    "div",
                    {
                      className: `flex ${isUser ? "justify-end" : "justify-start"}`,
                      children: /* @__PURE__ */ jsx(
                        "div",
                        {
                          className: `max-w-[85%] rounded-2xl px-3.5 py-2.5 text-sm leading-relaxed ${isUser ? "rounded-br-sm bg-primary text-primary-foreground" : "rounded-bl-sm border border-border bg-card text-foreground"}`,
                          children: isUser ? messageText(m) : /* @__PURE__ */ jsx("div", { className: "prose prose-sm max-w-none prose-p:my-1.5 prose-ul:my-1.5 prose-li:my-0.5 prose-strong:text-foreground prose-headings:text-foreground", children: /* @__PURE__ */ jsx(ReactMarkdown, { children: messageText(m) }) })
                        }
                      )
                    },
                    m.id
                  );
                }),
                isLoading && messages[messages.length - 1]?.role === "user" && /* @__PURE__ */ jsx("div", { className: "flex justify-start", children: /* @__PURE__ */ jsx("div", { className: "flex items-center gap-1.5 rounded-2xl rounded-bl-sm border border-border bg-card px-4 py-3", children: [0, 1, 2].map((i) => /* @__PURE__ */ jsx(
                  "span",
                  {
                    className: "h-2 w-2 animate-bounce rounded-full bg-muted-foreground/60",
                    style: { animationDelay: `${i * 0.15}s` }
                  },
                  i
                )) }) }),
                error && /* @__PURE__ */ jsx("p", { className: "rounded-xl bg-destructive/10 px-3 py-2 text-xs text-destructive", children: "Something went wrong. Please try again." })
              ]
            }
          ),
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
  useEffect(() => {
    reportLovableError(error, { boundary: "tanstack_root_error_component" });
  }, [error]);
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
const Route$9 = createRootRouteWithContext()(
  {
    head: () => ({
      meta: [
        { charSet: "utf-8" },
        { name: "viewport", content: "width=device-width, initial-scale=1" },
        { title: "Lovable App" },
        { name: "description", content: "Lovable Generated Project" },
        { name: "author", content: "Lovable" },
        { property: "og:title", content: "Lovable App" },
        { property: "og:description", content: "Lovable Generated Project" },
        { property: "og:type", content: "website" },
        { name: "twitter:card", content: "summary" },
        { name: "twitter:site", content: "@Lovable" }
      ],
      links: [
        { rel: "preconnect", href: "https://fonts.googleapis.com" },
        {
          rel: "preconnect",
          href: "https://fonts.gstatic.com",
          crossOrigin: "anonymous"
        },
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
  }
);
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
  const { queryClient } = Route$9.useRouteContext();
  return /* @__PURE__ */ jsx(QueryClientProvider, { client: queryClient, children: /* @__PURE__ */ jsxs("div", { className: "relative min-h-screen bg-background", children: [
    /* @__PURE__ */ jsx(MouseGlow, {}),
    /* @__PURE__ */ jsx(Navbar, {}),
    /* @__PURE__ */ jsx("main", { children: /* @__PURE__ */ jsx(Outlet, {}) }),
    /* @__PURE__ */ jsx(Footer, {}),
    /* @__PURE__ */ jsx(ChatBot, {})
  ] }) });
}
const BASE_URL = "";
const Route$8 = createFileRoute("/sitemap.xml")({
  server: {
    handlers: {
      GET: async () => {
        const entries = [
          { path: "/", changefreq: "weekly", priority: "1.0" }
        ];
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
const $$splitComponentImporter$5 = () => import("./resources-y5hya-n4.js");
const Route$7 = createFileRoute("/resources")({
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
  component: lazyRouteComponent($$splitComponentImporter$5, "component")
});
const $$splitComponentImporter$4 = () => import("./pricing-CkSk8T3e.js");
const Route$6 = createFileRoute("/pricing")({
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
  component: lazyRouteComponent($$splitComponentImporter$4, "component")
});
const $$splitComponentImporter$3 = () => import("./luh-style-BVZVTELB.js");
const Route$5 = createFileRoute("/luh-style")({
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
  component: lazyRouteComponent($$splitComponentImporter$3, "component")
});
const aboutAtelier = "/assets/about-atelier-D1GydaaY.jpg";
const $$splitComponentImporter$2 = () => import("./about-kR6eecLy.js");
const Route$4 = createFileRoute("/about")({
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
  component: lazyRouteComponent($$splitComponentImporter$2, "component")
});
const $$splitComponentImporter$1 = () => import("./index-UGBdNdO_.js");
const Route$3 = createFileRoute("/")({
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
  component: lazyRouteComponent($$splitComponentImporter$1, "component")
});
const $$splitComponentImporter = () => import("./luh-style._-BMH65Jbl.js");
const Route$2 = createFileRoute("/luh-style/$")({
  component: lazyRouteComponent($$splitComponentImporter, "component")
});
function createLovableAiGatewayProvider(lovableApiKey) {
  return createOpenAICompatible({
    name: "lovable",
    baseURL: "https://ai.gateway.lovable.dev/v1",
    headers: {
      "Lovable-API-Key": lovableApiKey,
      "X-Lovable-AIG-SDK": "vercel-ai-sdk"
    }
  });
}
const SYSTEM_PROMPT = `You are "Loómiz Assistant", the friendly support assistant for Loómiz —
an all-in-one platform for tailoring and boutique businesses.

Loómiz has two products:
- TailorPro: business management — orders, customers, staff, payments, calendar, bookings, analytics.
- Luh Style: fashion discovery & social — trends, reels, outfits, designers and boutiques near you.

Help users understand features, pricing tiers (Starter, Growth, Atelier), how to get started,
booking appointments, growing their boutique, and general fashion/tailoring business questions.

Style rules:
- Be warm, concise and helpful. Use short paragraphs and bullet points.
- Use markdown for formatting.
- If asked something unrelated to Loómiz, gently steer back, but still be helpful for general
  fashion/tailoring business advice.
- Never invent account-specific data; suggest the relevant product area instead.`;
const Route$1 = createFileRoute("/api/chat")({
  server: {
    handlers: {
      POST: async ({ request }) => {
        const { messages } = await request.json();
        if (!Array.isArray(messages)) {
          return new Response("Messages are required", { status: 400 });
        }
        const key = process.env.LOVABLE_API_KEY;
        if (!key) {
          return new Response("Missing LOVABLE_API_KEY", { status: 500 });
        }
        const gateway = createLovableAiGatewayProvider(key);
        const model = gateway("google/gemini-3-flash-preview");
        const result = streamText({
          model,
          system: SYSTEM_PROMPT,
          messages: await convertToModelMessages(messages)
        });
        return result.toUIMessageStreamResponse({
          originalMessages: messages
        });
      }
    }
  }
});
const uri = process.env.MONGODB_URI || "mongodb://localhost:27017/luhstyle";
const options = {};
let clientPromise;
if (!process.env.MONGODB_URI) {
  if (!global._mongoClientPromise) {
    global._mongoClientPromise = MongoClient.connect(uri, options).then(
      (client2) => {
        return client2;
      }
    );
  }
  clientPromise = global._mongoClientPromise;
} else {
  clientPromise = MongoClient.connect(uri, options);
}
const transporter = nodemailer.createTransport({
  host: process.env.EMAIL_HOST || "smtp.gmail.com",
  port: parseInt(process.env.EMAIL_PORT || "587"),
  secure: false,
  auth: {
    user: process.env.EMAIL_USER || "your-email@gmail.com",
    pass: process.env.EMAIL_PASS || "your-app-password"
  }
});
async function sendEmail({ to, subject, html, text }) {
  try {
    const info = await transporter.sendMail({
      from: `"Luh Style" <${process.env.EMAIL_USER || "noreply@luhstyle.com"}>`,
      to,
      subject,
      html,
      text: text || subject
    });
    console.log("Email sent:", info.messageId);
    return { success: true, messageId: info.messageId };
  } catch (error) {
    console.error("Error sending email:", error);
    return { success: false, error };
  }
}
function generateOtpEmail(otp, recipientEmail) {
  const html = `
    <!DOCTYPE html>
    <html>
      <head>
        <meta charset="utf-8">
        <meta name="viewport" content="width=device-width, initial-scale=1.0">
        <title>Verify your email - Luh Style</title>
        <style>
          body {
            font-family: 'Plus Jakarta Sans', Arial, sans-serif;
            background: linear-gradient(135deg, #fbf8f1 0%, #fffdf8 100%);
            margin: 0;
            padding: 0;
            color: #171411;
          }
          .container {
            max-width: 600px;
            margin: 40px auto;
            padding: 20px;
          }
          .card {
            background: white;
            border-radius: 20px;
            padding: 40px;
            box-shadow: 0 10px 40px rgba(212, 165, 116, 0.15);
            border: 1px solid rgba(212, 165, 116, 0.2);
          }
          .logo {
            text-align: center;
            margin-bottom: 30px;
          }
          .logo-icon {
            display: inline-block;
            width: 60px;
            height: 60px;
            background: linear-gradient(135deg, #d4a574 0%, #b8912e 100%);
            border-radius: 50%;
            line-height: 60px;
            color: white;
            font-size: 28px;
            font-weight: bold;
            font-family: 'Fraunces', Georgia, serif;
          }
          h1 {
            font-family: 'Fraunces', Georgia, serif;
            color: #171411;
            font-size: 28px;
            margin: 0 0 10px 0;
            text-align: center;
          }
          p {
            color: #4a4540;
            line-height: 1.6;
            margin: 0 0 20px 0;
          }
          .otp-box {
            background: linear-gradient(135deg, #fbf8f1 0%, #fffdf8 100%);
            border: 2px dashed #d4a574;
            border-radius: 12px;
            padding: 20px;
            text-align: center;
            margin: 30px 0;
          }
          .otp-code {
            font-size: 32px;
            font-weight: bold;
            color: #d4a574;
            letter-spacing: 8px;
            font-family: 'Plus Jakarta Sans', monospace;
          }
          .footer {
            text-align: center;
            margin-top: 30px;
            padding-top: 20px;
            border-top: 1px solid rgba(23, 20, 17, 0.08);
            color: #4a4540;
            font-size: 12px;
          }
          .warning {
            background: #fef3c7;
            border-left: 4px solid #f59e0b;
            padding: 12px 16px;
            border-radius: 8px;
            margin: 20px 0;
            font-size: 14px;
          }
        </style>
      </head>
      <body>
        <div class="container">
          <div class="card">
            <div class="logo">
              <div class="logo-icon">L</div>
              <h1>Luh Style</h1>
            </div>
            
            <h2 style="text-align: center; margin-bottom: 20px;">Verify Your Email</h2>
            
            <p>Hi there,</p>
            <p>You're almost ready to explore the world of curated fashion. Use the verification code below to complete your signup:</p>
            
            <div class="otp-box">
              <div class="otp-code">${otp}</div>
            </div>
            
            <p style="text-align: center; font-size: 14px; color: #4a4540;">
              This code will expire in <strong>10 minutes</strong>
            </p>
            
            <div class="warning">
              <strong>Demo Mode:</strong> This is a demo email. In production, this would be sent to your actual email address.
            </div>
            
            <p>If you didn't request this code, you can safely ignore this email.</p>
            
            <div class="footer">
              <p>© 2024 Luh Style. See. Find. Stitch.</p>
              <p style="margin-top: 10px;">
                <a href="mailto:${process.env.EMAIL_USER || "support@luhstyle.com"}" style="color: #d4a574; text-decoration: none;">
                  Contact Support
                </a>
              </p>
            </div>
          </div>
        </div>
      </body>
    </html>
  `;
  return {
    to: recipientEmail,
    subject: "Verify your email - Luh Style",
    html,
    text: `Your verification code is: ${otp}. This code will expire in 10 minutes.`
  };
}
function generateOtp() {
  return Math.floor(1e5 + Math.random() * 9e5).toString();
}
async function sendOtpToEmail(email) {
  try {
    const client = await clientPromise;
    const db = client.db("luhstyle");
    const otpsCollection = db.collection("otps");
    const otp = generateOtp();
    const expiresAt = new Date(Date.now() + 10 * 60 * 1e3);
    await otpsCollection.deleteMany({ email });
    await otpsCollection.insertOne({
      email,
      otp,
      expiresAt,
      createdAt: /* @__PURE__ */ new Date()
    });
    const emailData = generateOtpEmail(otp, email);
    const emailResult = await sendEmail(emailData);
    if (emailResult.success) {
      return { success: true, message: "OTP sent successfully" };
    } else {
      console.log("Demo mode: OTP generated but email not sent");
      return { success: true, message: "OTP generated (demo mode)" };
    }
  } catch (error) {
    console.error("Error sending OTP:", error);
    return { success: false, message: "Failed to send OTP" };
  }
}
async function verifyOtp(email, otp) {
  try {
    const client = await clientPromise;
    const db = client.db("luhstyle");
    const otpsCollection = db.collection("otps");
    const usersCollection = db.collection("users");
    const otpRecord = await otpsCollection.findOne({
      email,
      otp,
      expiresAt: { $gt: /* @__PURE__ */ new Date() }
    });
    if (!otpRecord) {
      return { success: false, message: "Invalid or expired OTP" };
    }
    await otpsCollection.deleteOne({ _id: otpRecord._id });
    let user = await usersCollection.findOne({ email });
    if (!user) {
      const result = await usersCollection.insertOne({
        email,
        name: "",
        isVerified: true,
        createdAt: /* @__PURE__ */ new Date(),
        lastLogin: /* @__PURE__ */ new Date()
      });
      user = {
        _id: result.insertedId.toString(),
        email,
        name: "",
        isVerified: true,
        createdAt: /* @__PURE__ */ new Date(),
        lastLogin: /* @__PURE__ */ new Date()
      };
    } else {
      await usersCollection.updateOne(
        { _id: user._id },
        { $set: { lastLogin: /* @__PURE__ */ new Date() } }
      );
    }
    return {
      success: true,
      message: "OTP verified successfully",
      user: {
        ...user,
        _id: user._id?.toString()
      }
    };
  } catch (error) {
    console.error("Error verifying OTP:", error);
    return { success: false, message: "Failed to verify OTP" };
  }
}
async function updateUserProfile(userId, updates) {
  try {
    const client = await clientPromise;
    const db = client.db("luhstyle");
    const usersCollection = db.collection("users");
    const result = await usersCollection.findOneAndUpdate(
      { _id: new ObjectId(userId) },
      { $set: updates },
      { returnDocument: "after" }
    );
    if (!result) {
      return { success: false, message: "User not found" };
    }
    return {
      success: true,
      message: "Profile updated successfully",
      user: {
        ...result,
        _id: result._id?.toString()
      }
    };
  } catch (error) {
    console.error("Error updating profile:", error);
    return { success: false, message: "Failed to update profile" };
  }
}
async function getUserByEmail(email) {
  try {
    const client = await clientPromise;
    const db = client.db("luhstyle");
    const usersCollection = db.collection("users");
    const user = await usersCollection.findOne({ email });
    if (!user) return null;
    return {
      ...user,
      _id: user._id?.toString()
    };
  } catch (error) {
    console.error("Error fetching user:", error);
    return null;
  }
}
const jsonResponse = (data, status = 200) => new Response(JSON.stringify(data), {
  status,
  headers: { "Content-Type": "application/json" }
});
const Route = createFileRoute("/api/auth/$")({
  server: {
    handlers: {
      POST: async ({ params, request }) => {
        try {
          const action = params._splat;
          const { email, name, otp, userId } = await request.json();
          switch (action) {
            case "send-otp": {
              if (!email) {
                return jsonResponse(
                  { success: false, message: "Email is required" },
                  400
                );
              }
              return jsonResponse(await sendOtpToEmail(email));
            }
            case "verify-otp": {
              if (!email || !otp) {
                return jsonResponse(
                  { success: false, message: "Email and OTP are required" },
                  400
                );
              }
              return jsonResponse(await verifyOtp(email, otp));
            }
            case "update-profile": {
              if (!userId || !name) {
                return jsonResponse(
                  { success: false, message: "User ID and name are required" },
                  400
                );
              }
              return jsonResponse(await updateUserProfile(userId, { name }));
            }
            case "get-user": {
              if (!email) {
                return jsonResponse(
                  { success: false, message: "Email is required" },
                  400
                );
              }
              const user = await getUserByEmail(email);
              return jsonResponse({ success: true, user });
            }
            default:
              return jsonResponse(
                { success: false, message: "Invalid action" },
                400
              );
          }
        } catch (error) {
          console.error("Auth API error:", error);
          return jsonResponse(
            { success: false, message: "Internal server error" },
            500
          );
        }
      }
    }
  }
});
const SitemapDotxmlRoute = Route$8.update({
  id: "/sitemap.xml",
  path: "/sitemap.xml",
  getParentRoute: () => Route$9
});
const ResourcesRoute = Route$7.update({
  id: "/resources",
  path: "/resources",
  getParentRoute: () => Route$9
});
const PricingRoute = Route$6.update({
  id: "/pricing",
  path: "/pricing",
  getParentRoute: () => Route$9
});
const LuhStyleRoute = Route$5.update({
  id: "/luh-style",
  path: "/luh-style",
  getParentRoute: () => Route$9
});
const AboutRoute = Route$4.update({
  id: "/about",
  path: "/about",
  getParentRoute: () => Route$9
});
const IndexRoute = Route$3.update({
  id: "/",
  path: "/",
  getParentRoute: () => Route$9
});
const LuhStyleSplatRoute = Route$2.update({
  id: "/$",
  path: "/$",
  getParentRoute: () => LuhStyleRoute
});
const ApiChatRoute = Route$1.update({
  id: "/api/chat",
  path: "/api/chat",
  getParentRoute: () => Route$9
});
const ApiAuthSplatRoute = Route.update({
  id: "/api/auth/$",
  path: "/api/auth/$",
  getParentRoute: () => Route$9
});
const LuhStyleRouteChildren = {
  LuhStyleSplatRoute
};
const LuhStyleRouteWithChildren = LuhStyleRoute._addFileChildren(
  LuhStyleRouteChildren
);
const rootRouteChildren = {
  IndexRoute,
  AboutRoute,
  LuhStyleRoute: LuhStyleRouteWithChildren,
  PricingRoute,
  ResourcesRoute,
  SitemapDotxmlRoute,
  ApiChatRoute,
  ApiAuthSplatRoute
};
const routeTree = Route$9._addFileChildren(rootRouteChildren)._addFileTypes();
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
