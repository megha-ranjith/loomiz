import { jsx, jsxs, Fragment } from "react/jsx-runtime";
import { useLocation, Navigate as Navigate$1 } from "@tanstack/react-router";
import { useNavigate, NavLink, Link, useParams, Navigate, useSearchParams, Routes, Route, MemoryRouter, BrowserRouter } from "react-router-dom";
import { Search, MapPin, SlidersHorizontal, Heart, Bell, LogOut, Home, ShoppingBag, Map, Scissors, Flame, Users, Bookmark, Grid2X2, PlaySquare, HeartHandshake, Crown, CalendarDays, MessageCircle, User, Settings as Settings$1, Briefcase, DollarSign, CheckCircle2, Mail, Loader2, ArrowRight, Lock, Star, Clock, Phone, Send, Pin, ArrowUpRight, Sparkles, CalendarHeart, Plus, MoreHorizontal, Trash2, Video, Info, Navigation, UserPlus, Edit3, Share2, Clapperboard, Activity, CreditCard, PlusSquare, TrendingUp, Globe2, Clock3 } from "lucide-react";
import { create } from "zustand";
import { persist } from "zustand/middleware";
import { s as settings, b as businessSettings, a as businessProfile, c as payments, e as staffMembers, f as customers, o as orders, g as stitchingRequests, h as appointmentBookings, n as notifications, m as messageThreads, i as boards, d as designers, p as posts, j as profile, k as highlights } from "./mockData-C8yX3Ulz.js";
import { clsx } from "clsx";
import { twMerge } from "tailwind-merge";
import { useState, useEffect, useMemo } from "react";
import { motion } from "framer-motion";
const useLuhStore = create()(
  persist(
    (set) => ({
      profile,
      posts,
      designers,
      boards,
      threads: messageThreads,
      notifications,
      appointments: appointmentBookings,
      stitchingRequests,
      orders,
      customers,
      staffMembers,
      payments,
      businessProfile,
      businessSettings,
      settings,
      likedPostIds: ["p1", "p4"],
      savedPostIds: ["p1", "p2", "p5"],
      followedDesignerIds: ["label-ananya", "silk-room"],
      searchQuery: "",
      selectedCategory: "All",
      selectedBoutiqueId: "",
      setSearchQuery: (query) => set({ searchQuery: query }),
      setSelectedCategory: (category) => set({ selectedCategory: category }),
      setSelectedBoutique: (id) => set({ selectedBoutiqueId: id }),
      toggleLike: (postId) => set((state) => ({
        likedPostIds: state.likedPostIds.includes(postId) ? state.likedPostIds.filter((id) => id !== postId) : [...state.likedPostIds, postId]
      })),
      toggleSave: (postId) => set((state) => ({
        savedPostIds: state.savedPostIds.includes(postId) ? state.savedPostIds.filter((id) => id !== postId) : [...state.savedPostIds, postId]
      })),
      toggleFollow: (designerId) => set((state) => ({
        followedDesignerIds: state.followedDesignerIds.includes(designerId) ? state.followedDesignerIds.filter((id) => id !== designerId) : [...state.followedDesignerIds, designerId]
      })),
      createBoard: (name, description = "A curated board for your saved fashion inspiration.") => set((state) => ({
        boards: [
          ...state.boards,
          {
            id: crypto.randomUUID(),
            name,
            description,
            coverPostIds: [],
            postIds: [],
            updatedAt: (/* @__PURE__ */ new Date()).toISOString()
          }
        ]
      })),
      updateBoard: (boardId, patch) => set((state) => ({
        boards: state.boards.map(
          (board) => board.id === boardId ? { ...board, ...patch } : board
        )
      })),
      deleteBoard: (boardId) => set((state) => ({
        boards: state.boards.filter((board) => board.id !== boardId)
      })),
      pinToBoard: (postId, boardId) => set((state) => ({
        savedPostIds: state.savedPostIds.includes(postId) ? state.savedPostIds : [...state.savedPostIds, postId],
        boards: state.boards.map(
          (board) => board.id === boardId ? {
            ...board,
            postIds: board.postIds.includes(postId) ? board.postIds : [...board.postIds, postId],
            coverPostIds: board.coverPostIds.includes(postId) ? board.coverPostIds : [...board.coverPostIds, postId].slice(-3),
            updatedAt: (/* @__PURE__ */ new Date()).toISOString()
          } : board
        )
      })),
      sendMessage: (threadId, body) => set((state) => ({
        threads: state.threads.map(
          (thread) => thread.id === threadId ? {
            ...thread,
            messages: [
              ...thread.messages,
              {
                id: crypto.randomUUID(),
                senderId: state.profile.id,
                body,
                createdAt: (/* @__PURE__ */ new Date()).toISOString()
              }
            ]
          } : thread
        )
      })),
      ensureThread: (boutiqueId) => {
        let threadId = "";
        set((state) => {
          const existing = state.threads.find(
            (thread) => thread.participantId === boutiqueId
          );
          if (existing) {
            threadId = existing.id;
            return state;
          }
          threadId = crypto.randomUUID();
          return {
            threads: [
              ...state.threads,
              {
                id: threadId,
                participantId: boutiqueId,
                unread: 0,
                messages: [
                  {
                    id: crypto.randomUUID(),
                    senderId: boutiqueId,
                    body: "Thanks for reaching out through Luh Style. Share your inspiration or appointment preference and we will help with the next step.",
                    createdAt: (/* @__PURE__ */ new Date()).toISOString()
                  }
                ]
              }
            ]
          };
        });
        return threadId;
      },
      createAppointment: (input) => set((state) => ({
        appointments: [
          {
            ...input,
            id: crypto.randomUUID(),
            status: "requested",
            createdAt: (/* @__PURE__ */ new Date()).toISOString()
          },
          ...state.appointments
        ],
        notifications: [
          {
            id: crypto.randomUUID(),
            type: "order",
            title: "Appointment requested",
            body: "Your boutique appointment request has been saved.",
            createdAt: (/* @__PURE__ */ new Date()).toISOString(),
            read: false,
            actorId: input.boutiqueId
          },
          ...state.notifications
        ]
      })),
      createStitchingRequest: (input) => set((state) => {
        const amount = parseInt(input.budget.replace(/[^0-9]/g, ""), 10) || 4200;
        const dueDate = new Date(input.eventDate);
        const dueDays = Math.max(
          1,
          Math.round((dueDate.getTime() - Date.now()) / 864e5)
        );
        const order = {
          id: crypto.randomUUID(),
          customerId: state.profile.id,
          boutiqueId: input.boutiqueId,
          productId: input.postId,
          productName: input.service,
          orderDate: (/* @__PURE__ */ new Date()).toISOString().slice(0, 10),
          deliveryDate: input.eventDate,
          dueDays,
          status: "pending",
          paymentStatus: "pending",
          assignedStaffId: state.staffMembers[0]?.id ?? "",
          amount,
          notes: input.notes,
          createdAt: (/* @__PURE__ */ new Date()).toISOString()
        };
        return {
          savedPostIds: state.savedPostIds.includes(input.postId) ? state.savedPostIds : [...state.savedPostIds, input.postId],
          stitchingRequests: [
            {
              ...input,
              id: crypto.randomUUID(),
              status: "sent",
              createdAt: (/* @__PURE__ */ new Date()).toISOString()
            },
            ...state.stitchingRequests
          ],
          orders: [order, ...state.orders],
          notifications: [
            {
              id: crypto.randomUUID(),
              type: "order",
              title: "Stitching request sent",
              body: "Your inspiration has been converted into a boutique request.",
              createdAt: (/* @__PURE__ */ new Date()).toISOString(),
              read: false,
              actorId: input.boutiqueId,
              postId: input.postId
            },
            ...state.notifications
          ]
        };
      }),
      updateStitchingRequest: (requestId, patch) => set((state) => ({
        stitchingRequests: state.stitchingRequests.map(
          (request) => request.id === requestId ? { ...request, ...patch } : request
        )
      })),
      updateOrderStatus: (orderId, status) => set((state) => ({
        orders: state.orders.map(
          (order) => order.id === orderId ? { ...order, status } : order
        )
      })),
      assignOrderStaff: (orderId, staffId) => set((state) => ({
        orders: state.orders.map(
          (order) => order.id === orderId ? { ...order, assignedStaffId: staffId } : order
        )
      })),
      addCustomer: (customer) => set((state) => ({
        customers: [
          ...state.customers,
          {
            id: crypto.randomUUID(),
            joinedAt: (/* @__PURE__ */ new Date()).toISOString(),
            totalOrders: 0,
            totalSpent: 0,
            ...customer
          }
        ]
      })),
      updateCustomer: (customerId, patch) => set((state) => ({
        customers: state.customers.map(
          (customer) => customer.id === customerId ? { ...customer, ...patch } : customer
        )
      })),
      payStaff: (staffId, payment) => set((state) => ({
        payments: [
          ...state.payments,
          {
            ...payment,
            id: crypto.randomUUID()
          }
        ],
        staffMembers: state.staffMembers.map(
          (staff) => staff.id === staffId ? { ...staff, paymentStatus: "paid" } : staff
        )
      })),
      updateProfile: (patch) => set((state) => ({ profile: { ...state.profile, ...patch } })),
      updateSettings: (patch) => set((state) => ({ settings: { ...state.settings, ...patch } })),
      updateBusinessProfile: (patch) => set((state) => ({
        businessProfile: { ...state.businessProfile, ...patch }
      })),
      updateBusinessSettings: (patch) => set((state) => ({
        businessSettings: { ...state.businessSettings, ...patch }
      })),
      markNotificationRead: (id) => set((state) => ({
        notifications: state.notifications.map(
          (item) => item.id === id ? { ...item, read: true } : item
        )
      })),
      markAllNotificationsRead: () => set((state) => ({
        notifications: state.notifications.map((item) => ({
          ...item,
          read: true
        }))
      })),
      logout: () => set((state) => ({
        profile: {
          ...state.profile,
          isAuthenticated: false
        }
      }))
    }),
    {
      name: "tailorpro-state",
      partialize: (state) => ({
        profile: state.profile,
        boards: state.boards,
        threads: state.threads,
        notifications: state.notifications,
        appointments: state.appointments,
        stitchingRequests: state.stitchingRequests,
        orders: state.orders,
        customers: state.customers,
        staffMembers: state.staffMembers,
        payments: state.payments,
        businessProfile: state.businessProfile,
        businessSettings: state.businessSettings,
        settings: state.settings,
        likedPostIds: state.likedPostIds,
        savedPostIds: state.savedPostIds,
        followedDesignerIds: state.followedDesignerIds
      })
    }
  )
);
function cn(...inputs) {
  return twMerge(clsx(inputs));
}
function compactNumber(value) {
  if (value >= 1e3) return `${(value / 1e3).toFixed(value > 9900 ? 0 : 1)}k`;
  return String(value);
}
function nowLabel(date) {
  const diff = Date.now() - new Date(date).getTime();
  const hours = Math.max(1, Math.round(diff / 36e5));
  if (hours < 24) return `${hours}h ago`;
  return `${Math.round(hours / 24)}d ago`;
}
function Button({
  children,
  className,
  variant = "primary",
  ...props
}) {
  return /* @__PURE__ */ jsx(
    "button",
    {
      className: cn(
        "inline-flex h-10 items-center justify-center gap-2 rounded-full px-4 text-sm font-semibold transition disabled:cursor-not-allowed disabled:opacity-50",
        variant === "primary" && "bg-gold text-white shadow-soft hover:bg-[#a47d21]",
        variant === "secondary" && "bg-champagne/15 text-ink hover:bg-champagne/25",
        variant === "ghost" && "bg-transparent text-charcoal hover:bg-champagne/10",
        variant === "outline" && "border border-champagne/70 bg-white text-gold hover:bg-champagne/10",
        className
      ),
      ...props,
      children
    }
  );
}
function Header() {
  const { profile: profile2, searchQuery, setSearchQuery, notifications: notifications2, logout } = useLuhStore();
  const navigate = useNavigate();
  const unread = notifications2.some((item) => !item.read);
  const [isHovered, setIsHovered] = useState(false);
  const handleLogout = () => {
    logout();
    navigate("/");
  };
  return /* @__PURE__ */ jsx("header", { className: "sticky top-20 z-40 border-b border-line/70 bg-pearl/90 px-4 py-4 backdrop-blur-md md:px-8 xl:ml-64 animate-fade-in", children: /* @__PURE__ */ jsxs("div", { className: "mx-auto flex max-w-[1540px] items-center gap-4", children: [
    /* @__PURE__ */ jsxs("div", { className: "relative min-w-0 flex-1 group", children: [
      /* @__PURE__ */ jsx(
        Search,
        {
          className: "absolute left-4 top-1/2 -translate-y-1/2 text-charcoal/60 transition-all duration-300 group-focus-within:text-gold group-focus-within:scale-110",
          size: 19
        }
      ),
      /* @__PURE__ */ jsx(
        "input",
        {
          value: searchQuery,
          onChange: (event) => setSearchQuery(event.target.value),
          onKeyDown: (event) => {
            if (event.key === "Enter")
              navigate(
                `/search?q=${encodeURIComponent(searchQuery || "kurthi")}`
              );
          },
          placeholder: "Search kurthi, bridal, boutiques, designers...",
          className: "h-12 w-full rounded-full border border-line bg-white px-12 text-sm text-ink shadow-sm placeholder:text-charcoal/45 transition-all duration-300 focus:border-gold focus:shadow-lg focus:shadow-gold/10",
          "aria-label": "Search Luh Style"
        }
      )
    ] }),
    /* @__PURE__ */ jsxs(
      Button,
      {
        variant: "secondary",
        className: "hidden shrink-0 md:inline-flex hover-lift",
        children: [
          /* @__PURE__ */ jsx(MapPin, { size: 17 }),
          /* @__PURE__ */ jsx("span", { className: "max-w-[100px] truncate", children: profile2.location })
        ]
      }
    ),
    /* @__PURE__ */ jsx(
      Button,
      {
        variant: "ghost",
        className: "h-11 w-11 px-0 hover-lift",
        "aria-label": "Open filters",
        children: /* @__PURE__ */ jsx(
          SlidersHorizontal,
          {
            size: 19,
            className: "transition-transform duration-300 hover:rotate-90"
          }
        )
      }
    ),
    /* @__PURE__ */ jsx(
      Button,
      {
        variant: "ghost",
        className: "h-11 w-11 px-0 hover-lift",
        "aria-label": "Saved inspiration",
        children: /* @__PURE__ */ jsx(
          Heart,
          {
            size: 19,
            className: "transition-transform duration-300 hover:scale-110"
          }
        )
      }
    ),
    /* @__PURE__ */ jsxs(
      Button,
      {
        variant: "ghost",
        className: "relative h-11 w-11 px-0 hover-lift",
        "aria-label": "Notifications",
        children: [
          /* @__PURE__ */ jsx(
            Bell,
            {
              size: 19,
              className: "transition-transform duration-300 hover:rotate-12"
            }
          ),
          unread && /* @__PURE__ */ jsx("span", { className: "absolute right-2 top-2 h-2 w-2 animate-pulse-soft rounded-full bg-gold shadow-lg shadow-gold/50" })
        ]
      }
    ),
    /* @__PURE__ */ jsxs(
      "div",
      {
        className: "relative",
        onMouseEnter: () => setIsHovered(true),
        onMouseLeave: () => setIsHovered(false),
        children: [
          /* @__PURE__ */ jsx(
            "img",
            {
              src: profile2.avatar,
              alt: profile2.name,
              className: "h-11 w-11 cursor-pointer rounded-full object-cover ring-2 ring-champagne/70 transition-all duration-300 hover:ring-gold hover:shadow-lg hover:shadow-gold/20"
            }
          ),
          isHovered && /* @__PURE__ */ jsxs("div", { className: "absolute right-0 top-14 w-48 rounded-xl border border-line bg-white p-2 shadow-xl animate-scale-in", children: [
            /* @__PURE__ */ jsxs("div", { className: "border-b border-line px-3 py-2", children: [
              /* @__PURE__ */ jsx("p", { className: "text-sm font-semibold text-ink", children: profile2.name }),
              /* @__PURE__ */ jsx("p", { className: "text-xs text-charcoal/60", children: profile2.email })
            ] }),
            /* @__PURE__ */ jsxs("div", { className: "mt-2 space-y-1", children: [
              /* @__PURE__ */ jsx(
                "button",
                {
                  onClick: () => navigate("/profile"),
                  className: "flex w-full items-center gap-2 rounded-lg px-3 py-2 text-sm text-charcoal transition-colors hover:bg-champagne/10",
                  children: "View Profile"
                }
              ),
              /* @__PURE__ */ jsx(
                "button",
                {
                  onClick: () => navigate("/settings"),
                  className: "flex w-full items-center gap-2 rounded-lg px-3 py-2 text-sm text-charcoal transition-colors hover:bg-champagne/10",
                  children: "Settings"
                }
              ),
              /* @__PURE__ */ jsxs(
                "button",
                {
                  onClick: handleLogout,
                  className: "flex w-full items-center gap-2 rounded-lg px-3 py-2 text-sm text-red-600 transition-colors hover:bg-red-50",
                  children: [
                    /* @__PURE__ */ jsx(LogOut, { size: 16 }),
                    "Logout"
                  ]
                }
              )
            ] })
          ] })
        ]
      }
    )
  ] }) });
}
const nav = [
  { to: "/", label: "Discover", icon: Home },
  { to: "/search", label: "Search", icon: Search },
  { to: "/boutiques", label: "Boutiques", icon: ShoppingBag },
  { to: "/map", label: "Near Me", icon: Map },
  { to: "/stitching", label: "Custom Stitching", icon: Scissors },
  { to: "/trending", label: "Trending", icon: Flame },
  { to: "/following", label: "Following", icon: Users },
  { to: "/saved", label: "Saved", icon: Bookmark },
  { to: "/boards", label: "Boards", icon: Grid2X2 },
  { to: "/reels", label: "Reels", icon: PlaySquare },
  { to: "/lookbook", label: "Lookbook", icon: HeartHandshake },
  { to: "/designers", label: "Designers", icon: Crown },
  { to: "/bookings", label: "Bookings", icon: CalendarDays },
  { to: "/messages", label: "Messages", icon: MessageCircle },
  { to: "/notifications", label: "Notifications", icon: Bell },
  { to: "/profile", label: "Profile", icon: User },
  { to: "/settings", label: "Settings", icon: Settings$1 }
];
const businessNav = [
  { to: "/business", label: "Business dashboard", icon: Briefcase },
  { to: "/business/orders", label: "Orders", icon: ShoppingBag },
  { to: "/business/customers", label: "Customers", icon: Users },
  { to: "/business/staff", label: "Staff", icon: User },
  { to: "/business/revenue", label: "Revenue", icon: DollarSign },
  { to: "/business/calendar", label: "Calendar", icon: CalendarDays },
  { to: "/business/profile", label: "Business profile", icon: Briefcase },
  { to: "/business/settings", label: "Business settings", icon: Settings$1 }
];
function Sidebar() {
  const unreadNotifications = useLuhStore(
    (state) => state.notifications.filter((item) => !item.read).length
  );
  const unreadMessages = useLuhStore(
    (state) => state.threads.reduce((sum, thread) => sum + thread.unread, 0)
  );
  return /* @__PURE__ */ jsxs("aside", { className: "fixed left-0 top-20 z-20 hidden h-[calc(100vh-5rem)] w-64 overflow-y-auto border-r border-line/70 bg-pearl/90 px-5 py-6 backdrop-blur xl:block", children: [
    /* @__PURE__ */ jsx("div", { className: "mb-10", children: /* @__PURE__ */ jsxs("div", { className: "flex items-center gap-3", children: [
      /* @__PURE__ */ jsx("div", { className: "flex h-11 w-11 items-center justify-center rounded-full border border-champagne bg-champagne/10 text-xl font-serif text-gold", children: "L" }),
      /* @__PURE__ */ jsxs("div", { children: [
        /* @__PURE__ */ jsx("h1", { className: "font-serif text-3xl text-ink", children: "Luh Style" }),
        /* @__PURE__ */ jsx("p", { className: "text-xs text-charcoal/70", children: "See. Find. Stitch." })
      ] })
    ] }) }),
    /* @__PURE__ */ jsx("nav", { className: "space-y-1", children: nav.map((item) => {
      const Icon = item.icon;
      const count = item.label === "Messages" ? unreadMessages : item.label === "Notifications" ? unreadNotifications : 0;
      return /* @__PURE__ */ jsxs(
        NavLink,
        {
          to: item.to,
          className: ({ isActive }) => cn(
            "flex items-center justify-between rounded-full px-4 py-3 text-sm font-medium text-charcoal transition",
            isActive ? "bg-champagne/18 text-gold" : "hover:bg-champagne/10"
          ),
          children: [
            /* @__PURE__ */ jsxs("span", { className: "flex items-center gap-3", children: [
              /* @__PURE__ */ jsx(Icon, { size: 18 }),
              item.label
            ] }),
            count > 0 && /* @__PURE__ */ jsx("span", { className: "rounded-full bg-gold px-2 py-0.5 text-xs text-white", children: count })
          ]
        },
        item.to
      );
    }) }),
    /* @__PURE__ */ jsx("div", { className: "mt-8 mb-4 border-t border-line/70" }),
    /* @__PURE__ */ jsxs("nav", { className: "space-y-1", children: [
      /* @__PURE__ */ jsx("div", { className: "px-4 py-2 text-xs uppercase tracking-[0.24em] text-charcoal/60", children: "Business" }),
      businessNav.map((item) => {
        const Icon = item.icon;
        return /* @__PURE__ */ jsx(
          NavLink,
          {
            to: item.to,
            className: ({ isActive }) => cn(
              "flex items-center rounded-full px-4 py-3 text-sm font-medium text-charcoal transition",
              isActive ? "bg-champagne/18 text-gold" : "hover:bg-champagne/10"
            ),
            children: /* @__PURE__ */ jsxs("span", { className: "flex items-center gap-3", children: [
              /* @__PURE__ */ jsx(Icon, { size: 18 }),
              item.label
            ] })
          },
          item.to
        );
      })
    ] }),
    /* @__PURE__ */ jsxs("div", { className: "absolute bottom-6 left-5 right-5 rounded-lg border border-line bg-ivory p-5", children: [
      /* @__PURE__ */ jsx("p", { className: "font-serif text-xl", children: "Get it stitched." }),
      /* @__PURE__ */ jsx("p", { className: "mt-1 text-sm text-charcoal/70", children: "Turn any saved design into a boutique order." })
    ] })
  ] });
}
function AppShell({ children }) {
  return /* @__PURE__ */ jsxs("div", { className: "min-h-screen pt-20", children: [
    /* @__PURE__ */ jsx(Sidebar, {}),
    /* @__PURE__ */ jsx(Header, {}),
    /* @__PURE__ */ jsx("main", { className: "px-4 py-6 md:px-8 xl:ml-64", children: /* @__PURE__ */ jsx("div", { className: "mx-auto max-w-[1540px]", children }) })
  ] });
}
function Login() {
  const navigate = useNavigate();
  const { profile: profile2, updateProfile } = useLuhStore();
  const [step, setStep] = useState("email");
  const [email, setEmail] = useState("");
  const [otp, setOtp] = useState("");
  const [name, setName] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState("");
  const [generatedOtp, setGeneratedOtp] = useState("");
  useEffect(() => {
    if (profile2.isAuthenticated) {
      navigate("/");
    }
  }, [profile2.isAuthenticated, navigate]);
  const handleSendOtp = async () => {
    if (!email || !email.includes("@")) {
      setError("Please enter a valid email address");
      return;
    }
    setIsLoading(true);
    setError("");
    const mockOtp = Math.floor(1e5 + Math.random() * 9e5).toString();
    setGeneratedOtp(mockOtp);
    await new Promise((resolve) => setTimeout(resolve, 1500));
    console.log(`OTP sent to ${email}: ${mockOtp}`);
    alert(`Demo OTP: ${mockOtp}`);
    setIsLoading(false);
    setStep("otp");
  };
  const handleVerifyOtp = async () => {
    if (!otp || otp.length !== 6) {
      setError("Please enter a valid 6-digit OTP");
      return;
    }
    setIsLoading(true);
    setError("");
    await new Promise((resolve) => setTimeout(resolve, 1e3));
    if (otp !== generatedOtp) {
      setError("Invalid OTP. Please try again.");
      setIsLoading(false);
      return;
    }
    setIsLoading(false);
    setStep("profile");
  };
  const handleCompleteProfile = async () => {
    if (!name || name.trim().length < 2) {
      setError("Please enter your name");
      return;
    }
    setIsLoading(true);
    setError("");
    await new Promise((resolve) => setTimeout(resolve, 1500));
    updateProfile({
      name: name.trim(),
      email,
      isAuthenticated: true
    });
    setIsLoading(false);
    setStep("success");
    setTimeout(() => {
      navigate("/");
    }, 2e3);
  };
  const handleResendOtp = async () => {
    setIsLoading(true);
    setError("");
    const mockOtp = Math.floor(1e5 + Math.random() * 9e5).toString();
    setGeneratedOtp(mockOtp);
    await new Promise((resolve) => setTimeout(resolve, 1e3));
    console.log(`OTP resent to ${email}: ${mockOtp}`);
    alert(`New Demo OTP: ${mockOtp}`);
    setIsLoading(false);
  };
  return /* @__PURE__ */ jsxs("div", { className: "min-h-screen flex items-center justify-center bg-gradient-to-br from-pearl via-ivory to-champagne/20 px-4 pb-12 pt-28", children: [
    /* @__PURE__ */ jsxs("div", { className: "absolute inset-0 overflow-hidden pointer-events-none", children: [
      /* @__PURE__ */ jsx("div", { className: "absolute -top-40 -right-40 w-80 h-80 bg-gold/10 rounded-full blur-3xl animate-float" }),
      /* @__PURE__ */ jsx(
        "div",
        {
          className: "absolute top-1/2 -left-40 w-80 h-80 bg-champagne/30 rounded-full blur-3xl animate-float",
          style: { animationDelay: "1s" }
        }
      ),
      /* @__PURE__ */ jsx(
        "div",
        {
          className: "absolute -bottom-40 right-1/4 w-80 h-80 bg-gold/10 rounded-full blur-3xl animate-float",
          style: { animationDelay: "2s" }
        }
      )
    ] }),
    /* @__PURE__ */ jsxs("div", { className: "relative w-full max-w-md", children: [
      /* @__PURE__ */ jsxs("div", { className: "text-center mb-8 animate-fade-in", children: [
        /* @__PURE__ */ jsx("div", { className: "inline-flex items-center justify-center w-16 h-16 rounded-full bg-gradient-to-br from-gold to-gold-dark text-white mb-4 shadow-lg shadow-gold/30", children: /* @__PURE__ */ jsx("span", { className: "font-serif text-3xl font-bold", children: "L" }) }),
        /* @__PURE__ */ jsx("h1", { className: "font-serif text-4xl text-ink mb-2", children: "Luh Style" }),
        /* @__PURE__ */ jsx("p", { className: "text-charcoal/70 text-sm", children: "See. Find. Stitch." })
      ] }),
      /* @__PURE__ */ jsxs("div", { className: "bg-white/80 backdrop-blur-xl rounded-3xl shadow-2xl shadow-gold/10 border border-line p-8 animate-scale-in", children: [
        /* @__PURE__ */ jsx("div", { className: "flex items-center justify-center gap-2 mb-8", children: ["email", "otp", "profile"].map((s, idx) => /* @__PURE__ */ jsxs("div", { className: "flex items-center gap-2", children: [
          /* @__PURE__ */ jsx(
            "div",
            {
              className: `w-8 h-8 rounded-full flex items-center justify-center text-sm font-semibold transition-all duration-300 ${step === s ? "bg-gold text-white scale-110" : ["email", "otp", "profile"].indexOf(step) > idx ? "bg-gold/20 text-gold" : "bg-champagne/30 text-charcoal/50"}`,
              children: ["email", "otp", "profile"].indexOf(step) > idx ? /* @__PURE__ */ jsx(CheckCircle2, { size: 16 }) : idx + 1
            }
          ),
          idx < 2 && /* @__PURE__ */ jsx(
            "div",
            {
              className: `w-12 h-1 rounded-full transition-all duration-300 ${["email", "otp", "profile"].indexOf(step) > idx ? "bg-gold" : "bg-champagne/30"}`
            }
          )
        ] }, s)) }),
        error && /* @__PURE__ */ jsx("div", { className: "mb-4 p-3 rounded-lg bg-red-50 border border-red-200 text-red-600 text-sm animate-fade-in", children: error }),
        step === "email" && /* @__PURE__ */ jsxs("div", { className: "space-y-6 animate-fade-in", children: [
          /* @__PURE__ */ jsxs("div", { children: [
            /* @__PURE__ */ jsx("h2", { className: "font-serif text-2xl text-ink mb-2", children: "Welcome to Luh Style" }),
            /* @__PURE__ */ jsx("p", { className: "text-charcoal/70 text-sm", children: "Enter your email to get started with your fashion journey" })
          ] }),
          /* @__PURE__ */ jsxs("div", { className: "space-y-4", children: [
            /* @__PURE__ */ jsxs("div", { className: "relative", children: [
              /* @__PURE__ */ jsx(
                Mail,
                {
                  className: "absolute left-4 top-1/2 -translate-y-1/2 text-charcoal/40",
                  size: 18
                }
              ),
              /* @__PURE__ */ jsx(
                "input",
                {
                  type: "email",
                  value: email,
                  onChange: (e) => setEmail(e.target.value),
                  onKeyDown: (e) => e.key === "Enter" && handleSendOtp(),
                  placeholder: "Enter your email address",
                  className: "input-modern w-full pl-12 pr-4 h-12",
                  disabled: isLoading
                }
              )
            ] }),
            /* @__PURE__ */ jsx(
              Button,
              {
                onClick: handleSendOtp,
                disabled: isLoading,
                className: "w-full h-12 btn-primary",
                children: isLoading ? /* @__PURE__ */ jsxs(Fragment, { children: [
                  /* @__PURE__ */ jsx(Loader2, { className: "animate-spin", size: 18 }),
                  "Sending OTP..."
                ] }) : /* @__PURE__ */ jsxs(Fragment, { children: [
                  "Continue with Email",
                  /* @__PURE__ */ jsx(ArrowRight, { size: 18 })
                ] })
              }
            )
          ] }),
          /* @__PURE__ */ jsx("p", { className: "text-center text-xs text-charcoal/60", children: "By continuing, you agree to our Terms of Service and Privacy Policy" })
        ] }),
        step === "otp" && /* @__PURE__ */ jsxs("div", { className: "space-y-6 animate-fade-in", children: [
          /* @__PURE__ */ jsxs("div", { children: [
            /* @__PURE__ */ jsx("h2", { className: "font-serif text-2xl text-ink mb-2", children: "Verify your email" }),
            /* @__PURE__ */ jsxs("p", { className: "text-charcoal/70 text-sm", children: [
              "We've sent a 6-digit code to",
              " ",
              /* @__PURE__ */ jsx("span", { className: "font-semibold text-ink", children: email })
            ] })
          ] }),
          /* @__PURE__ */ jsxs("div", { className: "space-y-4", children: [
            /* @__PURE__ */ jsxs("div", { className: "relative", children: [
              /* @__PURE__ */ jsx(
                Lock,
                {
                  className: "absolute left-4 top-1/2 -translate-y-1/2 text-charcoal/40",
                  size: 18
                }
              ),
              /* @__PURE__ */ jsx(
                "input",
                {
                  type: "text",
                  value: otp,
                  onChange: (e) => setOtp(e.target.value.replace(/\D/g, "").slice(0, 6)),
                  onKeyDown: (e) => e.key === "Enter" && handleVerifyOtp(),
                  placeholder: "Enter 6-digit OTP",
                  className: "input-modern w-full pl-12 pr-4 h-12 text-center text-lg tracking-widest",
                  maxLength: 6,
                  disabled: isLoading
                }
              )
            ] }),
            /* @__PURE__ */ jsx(
              Button,
              {
                onClick: handleVerifyOtp,
                disabled: isLoading || otp.length !== 6,
                className: "w-full h-12 btn-primary",
                children: isLoading ? /* @__PURE__ */ jsxs(Fragment, { children: [
                  /* @__PURE__ */ jsx(Loader2, { className: "animate-spin", size: 18 }),
                  "Verifying..."
                ] }) : /* @__PURE__ */ jsxs(Fragment, { children: [
                  "Verify OTP",
                  /* @__PURE__ */ jsx(ArrowRight, { size: 18 })
                ] })
              }
            ),
            /* @__PURE__ */ jsx(
              "button",
              {
                onClick: handleResendOtp,
                disabled: isLoading,
                className: "w-full text-sm text-gold hover:text-gold-dark transition-colors disabled:opacity-50",
                children: "Resend OTP"
              }
            )
          ] })
        ] }),
        step === "profile" && /* @__PURE__ */ jsxs("div", { className: "space-y-6 animate-fade-in", children: [
          /* @__PURE__ */ jsxs("div", { children: [
            /* @__PURE__ */ jsx("h2", { className: "font-serif text-2xl text-ink mb-2", children: "Complete your profile" }),
            /* @__PURE__ */ jsx("p", { className: "text-charcoal/70 text-sm", children: "Tell us a bit about yourself to personalize your experience" })
          ] }),
          /* @__PURE__ */ jsxs("div", { className: "space-y-4", children: [
            /* @__PURE__ */ jsxs("div", { className: "relative", children: [
              /* @__PURE__ */ jsx(
                User,
                {
                  className: "absolute left-4 top-1/2 -translate-y-1/2 text-charcoal/40",
                  size: 18
                }
              ),
              /* @__PURE__ */ jsx(
                "input",
                {
                  type: "text",
                  value: name,
                  onChange: (e) => setName(e.target.value),
                  onKeyDown: (e) => e.key === "Enter" && handleCompleteProfile(),
                  placeholder: "Enter your full name",
                  className: "input-modern w-full pl-12 pr-4 h-12",
                  disabled: isLoading
                }
              )
            ] }),
            /* @__PURE__ */ jsxs("div", { className: "relative", children: [
              /* @__PURE__ */ jsx(
                Mail,
                {
                  className: "absolute left-4 top-1/2 -translate-y-1/2 text-charcoal/40",
                  size: 18
                }
              ),
              /* @__PURE__ */ jsx(
                "input",
                {
                  type: "email",
                  value: email,
                  disabled: true,
                  className: "input-modern w-full pl-12 pr-4 h-12 bg-champagne/10"
                }
              )
            ] }),
            /* @__PURE__ */ jsx(
              Button,
              {
                onClick: handleCompleteProfile,
                disabled: isLoading,
                className: "w-full h-12 btn-primary",
                children: isLoading ? /* @__PURE__ */ jsxs(Fragment, { children: [
                  /* @__PURE__ */ jsx(Loader2, { className: "animate-spin", size: 18 }),
                  "Creating account..."
                ] }) : /* @__PURE__ */ jsxs(Fragment, { children: [
                  "Complete Setup",
                  /* @__PURE__ */ jsx(ArrowRight, { size: 18 })
                ] })
              }
            )
          ] })
        ] }),
        step === "success" && /* @__PURE__ */ jsxs("div", { className: "space-y-6 text-center animate-fade-in py-8", children: [
          /* @__PURE__ */ jsx("div", { className: "inline-flex items-center justify-center w-20 h-20 rounded-full bg-green-100 mb-4", children: /* @__PURE__ */ jsx(CheckCircle2, { className: "text-green-600", size: 48 }) }),
          /* @__PURE__ */ jsxs("div", { children: [
            /* @__PURE__ */ jsx("h2", { className: "font-serif text-2xl text-ink mb-2", children: "Welcome to Luh Style!" }),
            /* @__PURE__ */ jsx("p", { className: "text-charcoal/70 text-sm", children: "Your account has been created successfully. Redirecting you to the app..." })
          ] })
        ] })
      ] }),
      /* @__PURE__ */ jsx(
        "p",
        {
          className: "text-center text-xs text-charcoal/60 mt-6 animate-fade-in",
          style: { animationDelay: "0.2s" },
          children: "Protected by enterprise-grade security"
        }
      )
    ] })
  ] });
}
function Card({
  children,
  className
}) {
  return /* @__PURE__ */ jsx(
    "section",
    {
      className: cn(
        "rounded-lg border border-line/70 bg-pearl shadow-soft",
        className
      ),
      children
    }
  );
}
function BoutiqueCard({
  boutique,
  compact = false
}) {
  const { followedDesignerIds, toggleFollow } = useLuhStore();
  const followed = followedDesignerIds.includes(boutique.id);
  return /* @__PURE__ */ jsx(Card, { className: "overflow-hidden", children: /* @__PURE__ */ jsxs(
    "div",
    {
      className: compact ? "p-4" : "grid gap-0 md:grid-cols-[280px_1fr_270px]",
      children: [
        /* @__PURE__ */ jsx("div", { className: compact ? "" : "p-4", children: /* @__PURE__ */ jsxs("div", { className: "relative overflow-hidden rounded-lg", children: [
          /* @__PURE__ */ jsx(
            "img",
            {
              src: boutique.cover,
              alt: `${boutique.name} boutique interior`,
              className: compact ? "h-36 w-full object-cover" : "h-44 w-full object-cover"
            }
          ),
          /* @__PURE__ */ jsx(
            "button",
            {
              onClick: () => toggleFollow(boutique.id),
              className: "absolute right-3 top-3 rounded-full bg-white/90 p-2 text-gold shadow",
              "aria-label": followed ? "Unfollow boutique" : "Follow boutique",
              children: /* @__PURE__ */ jsx(Heart, { size: 18, fill: followed ? "currentColor" : "none" })
            }
          )
        ] }) }),
        /* @__PURE__ */ jsxs("div", { className: compact ? "pt-4" : "border-line p-5 md:border-r", children: [
          /* @__PURE__ */ jsxs("h3", { className: "flex items-center gap-2 font-serif text-2xl text-ink", children: [
            boutique.name,
            boutique.verified && /* @__PURE__ */ jsx(CheckCircle2, { size: 17, className: "text-gold" })
          ] }),
          /* @__PURE__ */ jsx("p", { className: "mt-1 text-sm text-charcoal/70", children: boutique.specialty }),
          /* @__PURE__ */ jsxs("div", { className: "mt-3 flex flex-wrap items-center gap-3 text-sm text-charcoal/70", children: [
            /* @__PURE__ */ jsxs("span", { className: "flex items-center gap-1", children: [
              /* @__PURE__ */ jsx(Star, { size: 15, className: "text-gold", fill: "currentColor" }),
              " ",
              boutique.rating,
              " (",
              boutique.reviewCount,
              ")"
            ] }),
            /* @__PURE__ */ jsxs("span", { className: "flex items-center gap-1", children: [
              /* @__PURE__ */ jsx(MapPin, { size: 15 }),
              " ",
              boutique.area,
              " · ",
              boutique.distanceKm,
              " km"
            ] }),
            /* @__PURE__ */ jsxs("span", { className: "flex items-center gap-1", children: [
              /* @__PURE__ */ jsx(Clock, { size: 15 }),
              " ",
              boutique.hours
            ] })
          ] }),
          /* @__PURE__ */ jsx("div", { className: "mt-4 flex flex-wrap gap-2", children: boutique.services.slice(0, compact ? 3 : 5).map((service) => /* @__PURE__ */ jsx(
            "span",
            {
              className: "rounded-full bg-champagne/12 px-3 py-1 text-xs font-semibold text-gold",
              children: service
            },
            service
          )) }),
          !compact && /* @__PURE__ */ jsxs("p", { className: "mt-4 text-sm text-charcoal/70", children: [
            boutique.priceRange,
            " · Typical turnaround ",
            boutique.turnaround
          ] })
        ] }),
        !compact && /* @__PURE__ */ jsxs("div", { className: "flex flex-col justify-center gap-3 p-5 text-sm text-charcoal/75", children: [
          /* @__PURE__ */ jsxs("span", { className: "flex items-center gap-2", children: [
            /* @__PURE__ */ jsx(Phone, { size: 16 }),
            " ",
            boutique.phone
          ] }),
          /* @__PURE__ */ jsxs("span", { className: "flex items-center gap-2", children: [
            /* @__PURE__ */ jsx(Mail, { size: 16 }),
            " ",
            boutique.email
          ] }),
          /* @__PURE__ */ jsx(Link, { to: `/boutiques/${boutique.id}`, children: /* @__PURE__ */ jsx(Button, { variant: "outline", className: "mt-2 w-full", children: "View Boutique" }) }),
          /* @__PURE__ */ jsx(Link, { to: `/boutiques/${boutique.id}?book=true`, children: /* @__PURE__ */ jsx(Button, { className: "w-full", children: "Book Appointment" }) })
        ] }),
        compact && /* @__PURE__ */ jsxs("div", { className: "mt-4 flex gap-2", children: [
          /* @__PURE__ */ jsx(Link, { to: `/boutiques/${boutique.id}`, className: "flex-1", children: /* @__PURE__ */ jsx(Button, { variant: "outline", className: "w-full", children: "View" }) }),
          /* @__PURE__ */ jsx(Link, { to: `/boutiques/${boutique.id}?book=true`, className: "flex-1", children: /* @__PURE__ */ jsx(Button, { className: "w-full", children: "Book" }) })
        ] })
      ]
    }
  ) });
}
function MapPanel({ boutiques }) {
  const nearby = boutiques.slice(0, 5);
  return /* @__PURE__ */ jsxs(Card, { className: "overflow-hidden", children: [
    /* @__PURE__ */ jsxs("div", { className: "flex items-center justify-between p-5", children: [
      /* @__PURE__ */ jsx("h3", { className: "font-serif text-2xl", children: "Boutiques Near You" }),
      /* @__PURE__ */ jsx(Link, { to: "/map", className: "text-sm font-semibold text-gold", children: "View map" })
    ] }),
    /* @__PURE__ */ jsxs("div", { className: "relative mx-5 h-56 overflow-hidden rounded-lg border border-line bg-ivory", children: [
      /* @__PURE__ */ jsx(
        "div",
        {
          className: "absolute inset-0 opacity-80",
          style: {
            backgroundImage: "linear-gradient(#eadfca 1px, transparent 1px), linear-gradient(90deg, #eadfca 1px, transparent 1px)",
            backgroundSize: "34px 34px"
          }
        }
      ),
      /* @__PURE__ */ jsx("div", { className: "absolute left-1/2 top-1/2 flex h-11 w-11 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full bg-gold/20 text-gold ring-8 ring-gold/10", children: /* @__PURE__ */ jsx(MapPin, { size: 22, fill: "currentColor" }) }),
      nearby.map((boutique, index) => /* @__PURE__ */ jsx(
        Link,
        {
          to: `/boutiques/${boutique.id}`,
          className: "absolute flex h-9 w-9 items-center justify-center rounded-full bg-ink text-white shadow-soft",
          style: {
            left: `${18 + index * 17 % 68}%`,
            top: `${20 + index * 23 % 58}%`
          },
          "aria-label": boutique.name,
          title: boutique.name,
          children: /* @__PURE__ */ jsx(MapPin, { size: 17 })
        },
        boutique.id
      ))
    ] }),
    /* @__PURE__ */ jsx("div", { className: "space-y-3 p-5", children: nearby.slice(0, 3).map((boutique) => /* @__PURE__ */ jsxs(
      Link,
      {
        to: `/boutiques/${boutique.id}`,
        className: "flex items-center gap-3 rounded-lg p-2 hover:bg-champagne/10",
        children: [
          /* @__PURE__ */ jsx(
            "img",
            {
              src: boutique.cover,
              alt: "",
              className: "h-14 w-14 rounded-md object-cover"
            }
          ),
          /* @__PURE__ */ jsxs("span", { className: "min-w-0 flex-1", children: [
            /* @__PURE__ */ jsx("span", { className: "block font-semibold", children: boutique.name }),
            /* @__PURE__ */ jsx("span", { className: "block text-sm text-charcoal/65", children: boutique.area })
          ] }),
          /* @__PURE__ */ jsxs("span", { className: "text-sm text-charcoal/65", children: [
            boutique.distanceKm,
            " km"
          ] })
        ]
      },
      boutique.id
    )) })
  ] });
}
const categories = [
  "All",
  "Outfits",
  "Bridal",
  "Lehengas",
  "Sarees",
  "Kurtis",
  "Gowns",
  "Festive",
  "Minimal",
  "Pastel"
];
function useFilteredContent() {
  const { posts: posts2, designers: designers2, boards: boards2, searchQuery, selectedCategory } = useLuhStore();
  return useMemo(() => {
    const query = searchQuery.trim().toLowerCase();
    const matchesQuery = (text) => text.toLowerCase().includes(query);
    const filteredPosts = posts2.filter((post) => {
      const designer = designers2.find((item) => item.id === post.boutiqueId);
      const categoryMatch = selectedCategory === "All" || post.category === selectedCategory;
      const queryMatch = !query || [
        post.title,
        post.description,
        post.location,
        post.category,
        designer?.name ?? "",
        ...post.tags
      ].some(matchesQuery);
      return categoryMatch && queryMatch;
    });
    const filteredDesigners = designers2.filter(
      (designer) => !query || [
        designer.name,
        designer.location,
        designer.area,
        designer.specialty,
        designer.handle,
        ...designer.services,
        ...designer.collections.flatMap((collection) => [
          collection.title,
          collection.description,
          ...collection.tags
        ])
      ].some(matchesQuery)
    );
    const filteredBoards = boards2.filter(
      (board) => !query || [board.name, board.description].some(matchesQuery)
    );
    return {
      posts: filteredPosts,
      designers: filteredDesigners,
      boards: filteredBoards
    };
  }, [boards2, designers2, posts2, searchQuery, selectedCategory]);
}
function Badge({
  children,
  className
}) {
  return /* @__PURE__ */ jsx(
    "span",
    {
      className: cn(
        "inline-flex items-center rounded-full bg-champagne/15 px-3 py-1 text-xs font-semibold text-gold",
        className
      ),
      children
    }
  );
}
function PostCard({
  post,
  dense = false
}) {
  const {
    designers: designers2,
    likedPostIds,
    savedPostIds,
    toggleLike,
    toggleSave,
    pinToBoard,
    boards: boards2
  } = useLuhStore();
  const designer = designers2.find((item) => item.id === post.boutiqueId);
  const liked = likedPostIds.includes(post.id);
  const saved = savedPostIds.includes(post.id);
  return /* @__PURE__ */ jsxs(
    motion.article,
    {
      layout: true,
      initial: { opacity: 0, y: 12 },
      animate: { opacity: 1, y: 0 },
      className: "mb-4 break-inside-avoid overflow-hidden rounded-lg border border-line bg-pearl shadow-soft",
      children: [
        /* @__PURE__ */ jsxs("div", { className: "relative", children: [
          /* @__PURE__ */ jsx(
            "img",
            {
              src: post.image,
              alt: post.title,
              className: dense ? "h-56 w-full object-cover" : "h-[360px] w-full object-cover"
            }
          ),
          /* @__PURE__ */ jsx(
            "button",
            {
              onClick: () => toggleSave(post.id),
              className: "absolute right-3 top-3 rounded-full bg-white/90 p-2 text-gold shadow",
              "aria-label": saved ? "Unsave post" : "Save post",
              children: /* @__PURE__ */ jsx(Bookmark, { size: 18, fill: saved ? "currentColor" : "none" })
            }
          ),
          /* @__PURE__ */ jsxs("div", { className: "absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/70 to-transparent p-4 text-white", children: [
            /* @__PURE__ */ jsx(Badge, { className: "mb-2 bg-white/85 text-gold", children: post.type }),
            /* @__PURE__ */ jsx("h3", { className: "text-lg font-semibold", children: post.title }),
            /* @__PURE__ */ jsxs("p", { className: "text-sm text-white/85", children: [
              designer.name,
              " · ",
              post.location
            ] })
          ] })
        ] }),
        /* @__PURE__ */ jsxs("div", { className: "space-y-4 p-4", children: [
          /* @__PURE__ */ jsx("div", { className: "flex flex-wrap gap-2", children: post.tags.slice(0, 3).map((tag) => /* @__PURE__ */ jsxs("span", { className: "text-xs font-medium text-gold", children: [
            "#",
            tag
          ] }, tag)) }),
          /* @__PURE__ */ jsx("p", { className: "text-sm text-charcoal/75", children: post.description }),
          /* @__PURE__ */ jsxs("div", { className: "flex items-center justify-between gap-2", children: [
            /* @__PURE__ */ jsxs("div", { className: "flex items-center gap-3 text-sm text-charcoal/70", children: [
              /* @__PURE__ */ jsxs(
                "button",
                {
                  onClick: () => toggleLike(post.id),
                  className: "flex items-center gap-1",
                  "aria-label": liked ? "Unlike" : "Like",
                  children: [
                    /* @__PURE__ */ jsx(
                      Heart,
                      {
                        size: 17,
                        className: liked ? "text-gold" : "",
                        fill: liked ? "currentColor" : "none"
                      }
                    ),
                    " ",
                    compactNumber(post.likes + (liked ? 1 : 0))
                  ]
                }
              ),
              /* @__PURE__ */ jsxs("span", { className: "flex items-center gap-1", children: [
                /* @__PURE__ */ jsx(Bookmark, { size: 16 }),
                " ",
                compactNumber(post.saves + (saved ? 1 : 0))
              ] }),
              /* @__PURE__ */ jsxs("span", { className: "flex items-center gap-1", children: [
                /* @__PURE__ */ jsx(MessageCircle, { size: 16 }),
                " ",
                post.comments
              ] })
            ] }),
            /* @__PURE__ */ jsxs("div", { className: "flex gap-2", children: [
              /* @__PURE__ */ jsx(Button, { variant: "ghost", className: "h-9 w-9 px-0", "aria-label": "Share", children: /* @__PURE__ */ jsx(Send, { size: 16 }) }),
              /* @__PURE__ */ jsx(Link, { to: `/stitch/${post.id}`, children: /* @__PURE__ */ jsx(Button, { className: "h-9 px-3", children: "Get This Stitched" }) }),
              /* @__PURE__ */ jsxs(
                Button,
                {
                  variant: "outline",
                  className: "h-9 px-3",
                  onClick: () => boards2[0] && pinToBoard(post.id, boards2[0].id),
                  children: [
                    /* @__PURE__ */ jsx(Pin, { size: 15 }),
                    " Pin"
                  ]
                }
              )
            ] })
          ] })
        ] })
      ]
    }
  );
}
function DesignerCard({ designer }) {
  const { followedDesignerIds, toggleFollow } = useLuhStore();
  const followed = followedDesignerIds.includes(designer.id);
  return /* @__PURE__ */ jsxs(Card, { className: "overflow-hidden", children: [
    /* @__PURE__ */ jsx(
      "img",
      {
        src: designer.cover,
        alt: `${designer.name} portfolio`,
        className: "h-36 w-full object-cover"
      }
    ),
    /* @__PURE__ */ jsxs("div", { className: "p-5", children: [
      /* @__PURE__ */ jsxs("div", { className: "flex items-start gap-3", children: [
        /* @__PURE__ */ jsx(
          "img",
          {
            src: designer.avatar,
            alt: designer.name,
            className: "h-12 w-12 rounded-full object-cover ring-2 ring-champagne/60"
          }
        ),
        /* @__PURE__ */ jsxs("div", { className: "min-w-0 flex-1", children: [
          /* @__PURE__ */ jsxs("h3", { className: "flex items-center gap-1 font-semibold text-ink", children: [
            designer.name,
            " ",
            designer.verified && /* @__PURE__ */ jsx(CheckCircle2, { size: 16, className: "text-gold" })
          ] }),
          /* @__PURE__ */ jsx("p", { className: "text-sm text-charcoal/65", children: designer.handle })
        ] }),
        /* @__PURE__ */ jsx(
          Button,
          {
            variant: followed ? "secondary" : "outline",
            onClick: () => toggleFollow(designer.id),
            children: followed ? "Following" : "Follow"
          }
        )
      ] }),
      /* @__PURE__ */ jsx("p", { className: "mt-4 text-sm text-charcoal/75", children: designer.specialty }),
      /* @__PURE__ */ jsxs("div", { className: "mt-4 flex items-center justify-between text-sm text-charcoal/70", children: [
        /* @__PURE__ */ jsxs("span", { className: "flex items-center gap-1", children: [
          /* @__PURE__ */ jsx(MapPin, { size: 15 }),
          " ",
          designer.location
        ] }),
        /* @__PURE__ */ jsxs("span", { className: "flex items-center gap-1", children: [
          /* @__PURE__ */ jsx(Star, { size: 15, className: "text-gold", fill: "currentColor" }),
          " ",
          designer.rating
        ] })
      ] })
    ] })
  ] });
}
function PageTitle({
  title,
  subtitle,
  action
}) {
  return /* @__PURE__ */ jsxs("div", { className: "mb-6 flex flex-wrap items-end justify-between gap-4", children: [
    /* @__PURE__ */ jsxs("div", { children: [
      /* @__PURE__ */ jsx("h2", { className: "font-serif text-3xl text-ink", children: title }),
      /* @__PURE__ */ jsx("p", { className: "mt-1 text-sm text-charcoal/70", children: subtitle })
    ] }),
    action
  ] });
}
function Discover() {
  const { posts: posts2, designers: designers2 } = useFilteredContent();
  const { selectedCategory, setSelectedCategory } = useLuhStore();
  const trending = posts2.slice(0, 5);
  return /* @__PURE__ */ jsxs("div", { className: "grid gap-6 2xl:grid-cols-[1fr_340px]", children: [
    /* @__PURE__ */ jsxs("div", { children: [
      /* @__PURE__ */ jsx(
        PageTitle,
        {
          title: "Discover",
          subtitle: "See a design, find a nearby boutique, and get it stitched from one unified fashion ecosystem.",
          action: /* @__PURE__ */ jsx(Link, { to: "/search?q=kurthi", children: /* @__PURE__ */ jsxs(Button, { children: [
            /* @__PURE__ */ jsx(Scissors, { size: 16 }),
            " Search kurthi"
          ] }) })
        }
      ),
      /* @__PURE__ */ jsx("section", { className: "mb-8 grid gap-4 md:grid-cols-3", children: [
        [
          "Discover inspiration",
          "Browse posts, reels, boards, and lookbooks from boutiques."
        ],
        [
          "Find boutiques nearby",
          "Compare services, distance, reviews, collections, and availability."
        ],
        [
          "Convert into orders",
          "Send any saved inspiration as a custom stitching request."
        ]
      ].map(([title, body]) => /* @__PURE__ */ jsxs(Card, { className: "p-5", children: [
        /* @__PURE__ */ jsx("p", { className: "font-serif text-2xl", children: title }),
        /* @__PURE__ */ jsx("p", { className: "mt-2 text-sm text-charcoal/70", children: body })
      ] }, title)) }),
      /* @__PURE__ */ jsxs("section", { className: "mb-8", children: [
        /* @__PURE__ */ jsxs("div", { className: "mb-4 flex items-center justify-between", children: [
          /* @__PURE__ */ jsxs("h3", { className: "flex items-center gap-2 font-serif text-2xl", children: [
            /* @__PURE__ */ jsx(ArrowUpRight, { className: "text-gold" }),
            " Trending Now"
          ] }),
          /* @__PURE__ */ jsx(Button, { variant: "ghost", children: "See all" })
        ] }),
        /* @__PURE__ */ jsx("div", { className: "grid gap-4 md:grid-cols-5", children: trending.map((post) => /* @__PURE__ */ jsxs(
          "article",
          {
            className: "relative h-72 overflow-hidden rounded-lg border border-line shadow-soft",
            children: [
              /* @__PURE__ */ jsx(
                "img",
                {
                  src: post.image,
                  alt: post.title,
                  className: "h-full w-full object-cover"
                }
              ),
              /* @__PURE__ */ jsx("div", { className: "absolute inset-0 bg-gradient-to-t from-black/70 to-transparent" }),
              /* @__PURE__ */ jsxs("div", { className: "absolute bottom-4 left-4 right-4 text-white", children: [
                /* @__PURE__ */ jsx("p", { className: "text-lg font-semibold", children: post.title }),
                /* @__PURE__ */ jsxs("p", { className: "text-sm text-white/80", children: [
                  post.saves.toLocaleString(),
                  " saves"
                ] })
              ] })
            ]
          },
          post.id
        )) })
      ] }),
      /* @__PURE__ */ jsxs("section", { className: "mb-8", children: [
        /* @__PURE__ */ jsxs("div", { className: "mb-4 flex items-center gap-2", children: [
          /* @__PURE__ */ jsx(Sparkles, { className: "text-gold" }),
          /* @__PURE__ */ jsx("h3", { className: "font-serif text-2xl", children: "Seasonal Edit" })
        ] }),
        /* @__PURE__ */ jsx("div", { className: "flex flex-wrap gap-3", children: categories.map((category) => /* @__PURE__ */ jsx(
          "button",
          {
            onClick: () => setSelectedCategory(category),
            className: `rounded-full border px-5 py-3 text-sm font-semibold transition ${selectedCategory === category ? "border-gold bg-champagne/20 text-gold" : "border-line bg-white text-charcoal hover:bg-champagne/10"}`,
            children: category
          },
          category
        )) })
      ] }),
      /* @__PURE__ */ jsx("div", { className: "masonry", children: posts2.map((post) => /* @__PURE__ */ jsx(PostCard, { post }, post.id)) })
    ] }),
    /* @__PURE__ */ jsxs("aside", { className: "space-y-5", children: [
      /* @__PURE__ */ jsx(MapPanel, { boutiques: designers2 }),
      /* @__PURE__ */ jsxs(Card, { className: "p-5", children: [
        /* @__PURE__ */ jsxs("h3", { className: "mb-4 flex items-center gap-2 font-serif text-2xl", children: [
          /* @__PURE__ */ jsx(MapPin, { className: "text-gold" }),
          " Nearby for Custom Stitching"
        ] }),
        /* @__PURE__ */ jsx("div", { className: "space-y-4", children: designers2.slice(0, 2).map((designer) => /* @__PURE__ */ jsx(BoutiqueCard, { boutique: designer, compact: true }, designer.id)) })
      ] }),
      /* @__PURE__ */ jsxs(Card, { className: "p-5", children: [
        /* @__PURE__ */ jsx("h3", { className: "font-serif text-2xl", children: "Story Highlights" }),
        /* @__PURE__ */ jsx("div", { className: "mt-4 grid grid-cols-3 gap-3", children: highlights.map((item) => /* @__PURE__ */ jsxs("div", { className: "text-center", children: [
          /* @__PURE__ */ jsx(
            "img",
            {
              src: item.image,
              alt: item.title,
              className: "mx-auto h-16 w-16 rounded-full object-cover ring-2 ring-champagne"
            }
          ),
          /* @__PURE__ */ jsx("p", { className: "mt-2 text-xs font-medium", children: item.title })
        ] }, item.id)) })
      ] }),
      /* @__PURE__ */ jsxs(Card, { className: "p-5", children: [
        /* @__PURE__ */ jsxs("h3", { className: "mb-4 flex items-center gap-2 font-serif text-2xl", children: [
          /* @__PURE__ */ jsx(CalendarHeart, { className: "text-gold" }),
          " Suggested Designers"
        ] }),
        /* @__PURE__ */ jsx("div", { className: "space-y-4", children: designers2.slice(0, 3).map((designer) => /* @__PURE__ */ jsx(DesignerCard, { designer }, designer.id)) })
      ] })
    ] })
  ] });
}
function FeedPage({
  mode
}) {
  const { posts: allPosts } = useFilteredContent();
  const {
    savedPostIds,
    followedDesignerIds,
    selectedCategory,
    setSelectedCategory
  } = useLuhStore();
  const posts2 = allPosts.filter((post) => {
    if (mode === "Saved") return savedPostIds.includes(post.id);
    if (mode === "Following")
      return followedDesignerIds.includes(post.boutiqueId);
    if (mode === "Reels") return post.type === "reel";
    if (mode === "Lookbook") return post.type === "lookbook";
    return true;
  });
  return /* @__PURE__ */ jsxs(Fragment, { children: [
    /* @__PURE__ */ jsx(
      PageTitle,
      {
        title: mode,
        subtitle: mode === "Saved" ? "Everything you saved and pinned is kept here." : "Filter, sort, and explore fashion content from the Luh Style community.",
        action: /* @__PURE__ */ jsx(Button, { variant: "outline", children: "Most Recent" })
      }
    ),
    /* @__PURE__ */ jsx("div", { className: "mb-6 flex flex-wrap gap-3", children: categories.map((category) => /* @__PURE__ */ jsx(
      "button",
      {
        onClick: () => setSelectedCategory(category),
        className: `rounded-full border px-5 py-2.5 text-sm font-semibold transition ${selectedCategory === category ? "border-gold bg-champagne/20 text-gold" : "border-line bg-white text-charcoal hover:bg-champagne/10"}`,
        children: category
      },
      category
    )) }),
    posts2.length ? /* @__PURE__ */ jsx("div", { className: "grid gap-5 md:grid-cols-2 2xl:grid-cols-4", children: posts2.map((post) => /* @__PURE__ */ jsx(PostCard, { post, dense: true }, post.id)) }) : /* @__PURE__ */ jsxs("div", { className: "rounded-lg border border-dashed border-champagne bg-white p-12 text-center", children: [
      /* @__PURE__ */ jsx("h3", { className: "font-serif text-2xl", children: "No pieces here yet" }),
      /* @__PURE__ */ jsx("p", { className: "mt-2 text-charcoal/70", children: "Try another category or save a post from Discover." })
    ] })
  ] });
}
function Boards() {
  const { boards: boards2, posts: posts2, createBoard, deleteBoard } = useLuhStore();
  const [activeBoardId, setActiveBoardId] = useState(boards2[0]?.id ?? "");
  const [name, setName] = useState("");
  const activeBoard = boards2.find((board) => board.id === activeBoardId) ?? boards2[0];
  const boardPosts = activeBoard ? posts2.filter((post) => activeBoard.postIds.includes(post.id)) : [];
  function submit(event) {
    event.preventDefault();
    if (!name.trim()) return;
    createBoard(name.trim());
    setName("");
  }
  return /* @__PURE__ */ jsxs(Fragment, { children: [
    /* @__PURE__ */ jsx(
      PageTitle,
      {
        title: "Boards",
        subtitle: "Create moodboards, pin inspirations, and organize your boutique workflow."
      }
    ),
    /* @__PURE__ */ jsxs("div", { className: "grid gap-6 xl:grid-cols-[360px_1fr]", children: [
      /* @__PURE__ */ jsxs("div", { className: "space-y-4", children: [
        /* @__PURE__ */ jsx(Card, { className: "p-5", children: /* @__PURE__ */ jsxs("form", { onSubmit: submit, className: "flex gap-2", children: [
          /* @__PURE__ */ jsx(
            "input",
            {
              value: name,
              onChange: (event) => setName(event.target.value),
              placeholder: "New board name",
              className: "min-w-0 flex-1 rounded-full border border-line px-4 text-sm"
            }
          ),
          /* @__PURE__ */ jsxs(Button, { type: "submit", children: [
            /* @__PURE__ */ jsx(Plus, { size: 16 }),
            " Create"
          ] })
        ] }) }),
        boards2.map((board) => {
          const covers = posts2.filter((post) => board.coverPostIds.includes(post.id)).slice(0, 3);
          return /* @__PURE__ */ jsxs(
            "button",
            {
              onClick: () => setActiveBoardId(board.id),
              className: `w-full rounded-lg border p-4 text-left transition ${activeBoard?.id === board.id ? "border-gold bg-champagne/15" : "border-line bg-white hover:bg-champagne/10"}`,
              children: [
                /* @__PURE__ */ jsx("div", { className: "grid h-28 grid-cols-3 gap-1 overflow-hidden rounded-md", children: covers.length ? covers.map((post) => /* @__PURE__ */ jsx(
                  "img",
                  {
                    src: post.image,
                    alt: "",
                    className: "h-full w-full object-cover"
                  },
                  post.id
                )) : /* @__PURE__ */ jsx("div", { className: "col-span-3 flex items-center justify-center bg-ivory text-gold", children: /* @__PURE__ */ jsx(Plus, {}) }) }),
                /* @__PURE__ */ jsxs("div", { className: "mt-3 flex items-center justify-between", children: [
                  /* @__PURE__ */ jsxs("div", { children: [
                    /* @__PURE__ */ jsx("h3", { className: "font-semibold", children: board.name }),
                    /* @__PURE__ */ jsxs("p", { className: "text-sm text-charcoal/65", children: [
                      board.postIds.length,
                      " pins"
                    ] })
                  ] }),
                  /* @__PURE__ */ jsx(MoreHorizontal, { size: 18, className: "text-charcoal/50" })
                ] })
              ]
            },
            board.id
          );
        })
      ] }),
      /* @__PURE__ */ jsxs("section", { children: [
        activeBoard && /* @__PURE__ */ jsxs("div", { className: "mb-5 flex items-center justify-between rounded-lg border border-line bg-pearl p-5 shadow-soft", children: [
          /* @__PURE__ */ jsxs("div", { children: [
            /* @__PURE__ */ jsx("h3", { className: "font-serif text-3xl", children: activeBoard.name }),
            /* @__PURE__ */ jsx("p", { className: "text-sm text-charcoal/70", children: activeBoard.description })
          ] }),
          /* @__PURE__ */ jsxs(
            Button,
            {
              variant: "outline",
              onClick: () => deleteBoard(activeBoard.id),
              children: [
                /* @__PURE__ */ jsx(Trash2, { size: 16 }),
                " Delete"
              ]
            }
          )
        ] }),
        boardPosts.length ? /* @__PURE__ */ jsx("div", { className: "grid gap-5 md:grid-cols-2 2xl:grid-cols-3", children: boardPosts.map((post) => /* @__PURE__ */ jsx(PostCard, { post, dense: true }, post.id)) }) : /* @__PURE__ */ jsx(Card, { className: "p-12 text-center", children: /* @__PURE__ */ jsx("p", { className: "font-serif text-2xl", children: "Pin posts from Discover into this board." }) })
      ] })
    ] })
  ] });
}
function Bookings() {
  const { appointments, stitchingRequests: stitchingRequests2, designers: designers2, posts: posts2 } = useLuhStore();
  return /* @__PURE__ */ jsxs(Fragment, { children: [
    /* @__PURE__ */ jsx(
      PageTitle,
      {
        title: "Bookings",
        subtitle: "Appointments and stitching requests created from your discovery journey.",
        action: /* @__PURE__ */ jsx(Link, { to: "/stitching", children: /* @__PURE__ */ jsx(Button, { children: "Request Custom Design" }) })
      }
    ),
    /* @__PURE__ */ jsxs("div", { className: "grid gap-6 xl:grid-cols-2", children: [
      /* @__PURE__ */ jsxs(Card, { className: "p-6", children: [
        /* @__PURE__ */ jsxs("h3", { className: "flex items-center gap-2 font-serif text-2xl", children: [
          /* @__PURE__ */ jsx(CalendarDays, { className: "text-gold" }),
          " Appointments"
        ] }),
        /* @__PURE__ */ jsxs("div", { className: "mt-5 space-y-4", children: [
          appointments.map((booking) => {
            const boutique = designers2.find(
              (item) => item.id === booking.boutiqueId
            );
            return /* @__PURE__ */ jsxs(
              "article",
              {
                className: "rounded-lg border border-line bg-white p-4",
                children: [
                  /* @__PURE__ */ jsxs("div", { className: "flex items-start justify-between gap-3", children: [
                    /* @__PURE__ */ jsxs("div", { children: [
                      /* @__PURE__ */ jsx("h4", { className: "font-semibold", children: boutique?.name }),
                      /* @__PURE__ */ jsxs("p", { className: "text-sm text-charcoal/65", children: [
                        booking.service,
                        " · ",
                        booking.date,
                        " at ",
                        booking.time
                      ] })
                    ] }),
                    /* @__PURE__ */ jsx(Badge, { children: booking.status })
                  ] }),
                  /* @__PURE__ */ jsx("p", { className: "mt-3 text-sm text-charcoal/70", children: booking.notes || "No extra notes added." })
                ]
              },
              booking.id
            );
          }),
          !appointments.length && /* @__PURE__ */ jsx("p", { className: "text-sm text-charcoal/65", children: "No appointments yet." })
        ] })
      ] }),
      /* @__PURE__ */ jsxs(Card, { className: "p-6", children: [
        /* @__PURE__ */ jsxs("h3", { className: "flex items-center gap-2 font-serif text-2xl", children: [
          /* @__PURE__ */ jsx(Scissors, { className: "text-gold" }),
          " Stitching Requests"
        ] }),
        /* @__PURE__ */ jsxs("div", { className: "mt-5 space-y-4", children: [
          stitchingRequests2.map((request) => {
            const boutique = designers2.find(
              (item) => item.id === request.boutiqueId
            );
            const post = posts2.find((item) => item.id === request.postId);
            return /* @__PURE__ */ jsx(
              "article",
              {
                className: "rounded-lg border border-line bg-white p-4",
                children: /* @__PURE__ */ jsxs("div", { className: "flex gap-4", children: [
                  post && /* @__PURE__ */ jsx(
                    "img",
                    {
                      src: post.image,
                      alt: post.title,
                      className: "h-24 w-20 rounded-md object-cover"
                    }
                  ),
                  /* @__PURE__ */ jsxs("div", { className: "min-w-0 flex-1", children: [
                    /* @__PURE__ */ jsxs("div", { className: "flex items-start justify-between gap-3", children: [
                      /* @__PURE__ */ jsxs("div", { children: [
                        /* @__PURE__ */ jsx("h4", { className: "font-semibold", children: post?.title }),
                        /* @__PURE__ */ jsxs("p", { className: "text-sm text-charcoal/65", children: [
                          boutique?.name,
                          " · ",
                          request.budget
                        ] })
                      ] }),
                      /* @__PURE__ */ jsx(Badge, { children: request.status })
                    ] }),
                    /* @__PURE__ */ jsx("p", { className: "mt-2 text-sm text-charcoal/70", children: request.notes })
                  ] })
                ] })
              },
              request.id
            );
          }),
          !stitchingRequests2.length && /* @__PURE__ */ jsx("p", { className: "text-sm text-charcoal/65", children: "No stitching requests yet." })
        ] })
      ] })
    ] })
  ] });
}
function BookingForm({ boutique }) {
  const createAppointment = useLuhStore((state) => state.createAppointment);
  const [service, setService] = useState(
    boutique.services[0] ?? "Consultation"
  );
  const [date, setDate] = useState(
    new Date(Date.now() + 2 * 864e5).toISOString().slice(0, 10)
  );
  const [time, setTime] = useState("11:00");
  const [notes, setNotes] = useState("");
  const [saved, setSaved] = useState(false);
  function submit(event) {
    event.preventDefault();
    createAppointment({ boutiqueId: boutique.id, date, time, service, notes });
    setSaved(true);
  }
  return /* @__PURE__ */ jsxs("form", { onSubmit: submit, className: "space-y-4", children: [
    /* @__PURE__ */ jsxs("label", { className: "block text-sm font-semibold", children: [
      "Service",
      /* @__PURE__ */ jsx(
        "select",
        {
          value: service,
          onChange: (event) => setService(event.target.value),
          className: "mt-2 h-11 w-full rounded-lg border border-line bg-white px-3 font-normal",
          children: boutique.services.map((item) => /* @__PURE__ */ jsx("option", { children: item }, item))
        }
      )
    ] }),
    /* @__PURE__ */ jsxs("div", { className: "grid grid-cols-2 gap-3", children: [
      /* @__PURE__ */ jsxs("label", { className: "block text-sm font-semibold", children: [
        "Date",
        /* @__PURE__ */ jsx(
          "input",
          {
            type: "date",
            value: date,
            onChange: (event) => setDate(event.target.value),
            className: "mt-2 h-11 w-full rounded-lg border border-line px-3 font-normal"
          }
        )
      ] }),
      /* @__PURE__ */ jsxs("label", { className: "block text-sm font-semibold", children: [
        "Time",
        /* @__PURE__ */ jsx(
          "input",
          {
            type: "time",
            value: time,
            onChange: (event) => setTime(event.target.value),
            className: "mt-2 h-11 w-full rounded-lg border border-line px-3 font-normal"
          }
        )
      ] })
    ] }),
    /* @__PURE__ */ jsxs("label", { className: "block text-sm font-semibold", children: [
      "Notes",
      /* @__PURE__ */ jsx(
        "textarea",
        {
          value: notes,
          onChange: (event) => setNotes(event.target.value),
          rows: 3,
          className: "mt-2 w-full rounded-lg border border-line px-3 py-2 font-normal",
          placeholder: "Share occasion, measurements, or fabric preference."
        }
      )
    ] }),
    /* @__PURE__ */ jsx(Button, { type: "submit", className: "w-full", children: saved ? "Appointment Requested" : "Book Appointment" })
  ] });
}
function BoutiqueProfile() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { designers: designers2, posts: posts2, ensureThread, createStitchingRequest } = useLuhStore();
  const boutique = designers2.find((item) => item.id === id);
  const [postId, setPostId] = useState(
    posts2.find((post) => post.boutiqueId === id)?.id ?? posts2[0]?.id ?? ""
  );
  const [notes, setNotes] = useState("");
  const [sent, setSent] = useState(false);
  if (!boutique) return /* @__PURE__ */ jsx(Navigate, { to: "/boutiques", replace: true });
  const boutiquePosts = posts2.filter((post) => post.boutiqueId === boutique.id);
  function messageBoutique() {
    if (!boutique) return;
    const threadId = ensureThread(boutique.id);
    navigate(`/messages?thread=${threadId}`);
  }
  function submitRequest(event) {
    event.preventDefault();
    if (!boutique) return;
    createStitchingRequest({
      postId,
      boutiqueId: boutique.id,
      service: "Custom stitching from inspiration",
      measurements: "Use saved profile measurements",
      budget: boutique.priceRange,
      eventDate: new Date(Date.now() + 14 * 864e5).toISOString().slice(0, 10),
      notes: notes || `Use inspiration ${postId} as the design reference.`
    });
    setSent(true);
  }
  return /* @__PURE__ */ jsxs(Fragment, { children: [
    /* @__PURE__ */ jsx(
      PageTitle,
      {
        title: boutique.name,
        subtitle: "Boutique profile, services, gallery, reviews, map, contact, appointments, and stitching requests."
      }
    ),
    /* @__PURE__ */ jsxs(Card, { className: "mb-6 overflow-hidden", children: [
      /* @__PURE__ */ jsxs("div", { className: "relative h-80", children: [
        /* @__PURE__ */ jsx(
          "img",
          {
            src: boutique.cover,
            alt: `${boutique.name} cover`,
            className: "h-full w-full object-cover"
          }
        ),
        /* @__PURE__ */ jsx("div", { className: "absolute inset-0 bg-gradient-to-t from-black/65 to-transparent" }),
        /* @__PURE__ */ jsxs("div", { className: "absolute bottom-6 left-6 right-6 flex flex-wrap items-end justify-between gap-4 text-white", children: [
          /* @__PURE__ */ jsxs("div", { children: [
            /* @__PURE__ */ jsxs("h2", { className: "flex items-center gap-2 font-serif text-5xl", children: [
              boutique.name,
              " ",
              boutique.verified && /* @__PURE__ */ jsx(CheckCircle2, { size: 24 })
            ] }),
            /* @__PURE__ */ jsx("p", { className: "mt-2", children: boutique.specialty }),
            /* @__PURE__ */ jsxs("p", { className: "mt-2 flex items-center gap-2 text-sm text-white/85", children: [
              /* @__PURE__ */ jsx(MapPin, { size: 16 }),
              " ",
              boutique.location,
              " · ",
              boutique.distanceKm,
              " ",
              "km away"
            ] })
          ] }),
          /* @__PURE__ */ jsxs("div", { className: "flex gap-3", children: [
            /* @__PURE__ */ jsxs(Button, { variant: "secondary", onClick: messageBoutique, children: [
              /* @__PURE__ */ jsx(MessageCircle, { size: 16 }),
              " Message"
            ] }),
            /* @__PURE__ */ jsx(Link, { to: `/stitch/${postId}`, children: /* @__PURE__ */ jsxs(Button, { children: [
              /* @__PURE__ */ jsx(Scissors, { size: 16 }),
              " Get This Stitched"
            ] }) })
          ] })
        ] })
      ] }),
      /* @__PURE__ */ jsxs("div", { className: "grid gap-4 p-6 md:grid-cols-4", children: [
        /* @__PURE__ */ jsx(Stat, { label: "Rating", value: `${boutique.rating} / 5` }),
        /* @__PURE__ */ jsx(Stat, { label: "Reviews", value: boutique.reviewCount.toString() }),
        /* @__PURE__ */ jsx(Stat, { label: "Turnaround", value: boutique.turnaround }),
        /* @__PURE__ */ jsx(Stat, { label: "Price", value: boutique.priceRange })
      ] })
    ] }),
    /* @__PURE__ */ jsxs("div", { className: "grid gap-6 2xl:grid-cols-[1fr_360px]", children: [
      /* @__PURE__ */ jsxs("div", { className: "space-y-6", children: [
        /* @__PURE__ */ jsxs(Card, { className: "p-6", children: [
          /* @__PURE__ */ jsx("h3", { className: "font-serif text-2xl", children: "Services" }),
          /* @__PURE__ */ jsx("div", { className: "mt-4 flex flex-wrap gap-3", children: boutique.services.map((service) => /* @__PURE__ */ jsx(
            "span",
            {
              className: "rounded-full bg-champagne/15 px-4 py-2 text-sm font-semibold text-gold",
              children: service
            },
            service
          )) })
        ] }),
        /* @__PURE__ */ jsxs(Card, { className: "p-6", children: [
          /* @__PURE__ */ jsx("h3", { className: "font-serif text-2xl", children: "Collections" }),
          /* @__PURE__ */ jsx("div", { className: "mt-4 grid gap-4 md:grid-cols-2", children: boutique.collections.map((collection) => /* @__PURE__ */ jsxs(
            "article",
            {
              className: "overflow-hidden rounded-lg border border-line bg-white",
              children: [
                /* @__PURE__ */ jsx(
                  "img",
                  {
                    src: collection.image,
                    alt: collection.title,
                    className: "h-48 w-full object-cover"
                  }
                ),
                /* @__PURE__ */ jsxs("div", { className: "p-4", children: [
                  /* @__PURE__ */ jsx("h4", { className: "font-semibold", children: collection.title }),
                  /* @__PURE__ */ jsx("p", { className: "mt-1 text-sm text-charcoal/70", children: collection.description }),
                  /* @__PURE__ */ jsxs("p", { className: "mt-3 text-sm font-semibold text-gold", children: [
                    "From Rs ",
                    collection.priceFrom.toLocaleString("en-IN")
                  ] })
                ] })
              ]
            },
            collection.id
          )) })
        ] }),
        /* @__PURE__ */ jsxs(Card, { className: "p-6", children: [
          /* @__PURE__ */ jsx("h3", { className: "font-serif text-2xl", children: "Gallery" }),
          /* @__PURE__ */ jsx("div", { className: "mt-4 grid gap-4 md:grid-cols-3", children: boutique.portfolio.map((image) => /* @__PURE__ */ jsx(
            "img",
            {
              src: image,
              alt: "Boutique portfolio",
              className: "h-48 rounded-lg object-cover"
            },
            image
          )) })
        ] }),
        /* @__PURE__ */ jsxs(Card, { className: "p-6", children: [
          /* @__PURE__ */ jsx("h3", { className: "font-serif text-2xl", children: "Reviews" }),
          /* @__PURE__ */ jsx("div", { className: "mt-4 space-y-4", children: boutique.reviews.map((review) => /* @__PURE__ */ jsxs(
            "article",
            {
              className: "rounded-lg border border-line bg-white p-4",
              children: [
                /* @__PURE__ */ jsxs("div", { className: "flex items-center justify-between", children: [
                  /* @__PURE__ */ jsx("strong", { children: review.author }),
                  /* @__PURE__ */ jsxs("span", { className: "flex items-center gap-1 text-gold", children: [
                    /* @__PURE__ */ jsx(Star, { size: 15, fill: "currentColor" }),
                    " ",
                    review.rating
                  ] })
                ] }),
                /* @__PURE__ */ jsx("p", { className: "mt-2 text-sm text-charcoal/70", children: review.body })
              ]
            },
            review.id
          )) })
        ] }),
        boutiquePosts.length > 0 && /* @__PURE__ */ jsxs("section", { children: [
          /* @__PURE__ */ jsxs("h3", { className: "mb-4 font-serif text-2xl", children: [
            "Inspirations from ",
            boutique.name
          ] }),
          /* @__PURE__ */ jsx("div", { className: "grid gap-5 md:grid-cols-2 2xl:grid-cols-3", children: boutiquePosts.map((post) => /* @__PURE__ */ jsx(PostCard, { post, dense: true }, post.id)) })
        ] })
      ] }),
      /* @__PURE__ */ jsxs("aside", { className: "space-y-5", children: [
        /* @__PURE__ */ jsxs(Card, { className: "p-5", children: [
          /* @__PURE__ */ jsx("h3", { className: "font-serif text-2xl", children: "Contact" }),
          /* @__PURE__ */ jsxs("div", { className: "mt-4 space-y-3 text-sm text-charcoal/75", children: [
            /* @__PURE__ */ jsxs("p", { className: "flex items-center gap-2", children: [
              /* @__PURE__ */ jsx(Phone, { size: 16 }),
              " ",
              boutique.phone
            ] }),
            /* @__PURE__ */ jsxs("p", { className: "flex items-center gap-2", children: [
              /* @__PURE__ */ jsx(Mail, { size: 16 }),
              " ",
              boutique.email
            ] }),
            /* @__PURE__ */ jsxs("p", { className: "flex items-center gap-2", children: [
              /* @__PURE__ */ jsx(MapPin, { size: 16 }),
              " ",
              boutique.location
            ] })
          ] })
        ] }),
        /* @__PURE__ */ jsxs(Card, { className: "p-5", children: [
          /* @__PURE__ */ jsx("h3", { className: "font-serif text-2xl", children: "Book Appointment" }),
          /* @__PURE__ */ jsx("div", { className: "mt-4", children: /* @__PURE__ */ jsx(BookingForm, { boutique }) })
        ] }),
        /* @__PURE__ */ jsxs(Card, { className: "p-5", children: [
          /* @__PURE__ */ jsx("h3", { className: "font-serif text-2xl", children: "Request Stitching" }),
          /* @__PURE__ */ jsxs("form", { onSubmit: submitRequest, className: "mt-4 space-y-4", children: [
            /* @__PURE__ */ jsx(
              "select",
              {
                value: postId,
                onChange: (event) => setPostId(event.target.value),
                className: "h-11 w-full rounded-lg border border-line bg-white px-3",
                children: posts2.map((post) => /* @__PURE__ */ jsx("option", { value: post.id, children: post.title }, post.id))
              }
            ),
            /* @__PURE__ */ jsx(
              "textarea",
              {
                value: notes,
                onChange: (event) => setNotes(event.target.value),
                rows: 3,
                className: "w-full rounded-lg border border-line px-3 py-2",
                placeholder: "Describe sleeve, fabric, budget, or event date."
              }
            ),
            /* @__PURE__ */ jsx(Button, { type: "submit", className: "w-full", children: sent ? "Request Sent" : "Send Request" })
          ] })
        ] }),
        /* @__PURE__ */ jsxs(Card, { className: "overflow-hidden p-5", children: [
          /* @__PURE__ */ jsx("h3", { className: "font-serif text-2xl", children: "Map" }),
          /* @__PURE__ */ jsxs("div", { className: "relative mt-4 h-52 overflow-hidden rounded-lg border border-line bg-ivory", children: [
            /* @__PURE__ */ jsx(
              "div",
              {
                className: "absolute inset-0",
                style: {
                  backgroundImage: "linear-gradient(#eadfca 1px, transparent 1px), linear-gradient(90deg, #eadfca 1px, transparent 1px)",
                  backgroundSize: "32px 32px"
                }
              }
            ),
            /* @__PURE__ */ jsx("div", { className: "absolute left-1/2 top-1/2 flex h-11 w-11 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full bg-gold text-white", children: /* @__PURE__ */ jsx(MapPin, {}) })
          ] })
        ] })
      ] })
    ] })
  ] });
}
function Stat({ label, value }) {
  return /* @__PURE__ */ jsxs("div", { className: "rounded-lg border border-line bg-ivory p-4 text-center", children: [
    /* @__PURE__ */ jsx("p", { className: "font-serif text-2xl", children: value }),
    /* @__PURE__ */ jsx("p", { className: "text-xs uppercase text-charcoal/55", children: label })
  ] });
}
function Boutiques() {
  const boutiques = useLuhStore((state) => state.designers).slice().sort((a, b) => a.distanceKm - b.distanceKm);
  return /* @__PURE__ */ jsxs("div", { className: "grid gap-6 2xl:grid-cols-[1fr_360px]", children: [
    /* @__PURE__ */ jsxs("div", { children: [
      /* @__PURE__ */ jsx(
        PageTitle,
        {
          title: "Boutiques",
          subtitle: "Find nearby boutiques, custom stitching providers, and designers ready to turn inspiration into orders.",
          action: /* @__PURE__ */ jsxs(Button, { variant: "outline", children: [
            /* @__PURE__ */ jsx(SlidersHorizontal, { size: 16 }),
            " Filters"
          ] })
        }
      ),
      /* @__PURE__ */ jsx("div", { className: "mb-5 flex flex-wrap gap-3", children: [
        "All",
        "Custom Stitching",
        "4+ & above",
        "Women Owned",
        "COD Available",
        "Kurthi Specialist"
      ].map((filter, index) => /* @__PURE__ */ jsx(
        Button,
        {
          variant: index === 0 ? "primary" : "secondary",
          children: filter
        },
        filter
      )) }),
      /* @__PURE__ */ jsx("div", { className: "space-y-4", children: boutiques.map((boutique) => /* @__PURE__ */ jsx(BoutiqueCard, { boutique }, boutique.id)) })
    ] }),
    /* @__PURE__ */ jsxs("aside", { className: "space-y-5", children: [
      /* @__PURE__ */ jsx(MapPanel, { boutiques }),
      /* @__PURE__ */ jsxs(Card, { className: "p-5", children: [
        /* @__PURE__ */ jsx("h3", { className: "font-serif text-2xl", children: "Why boutique discovery?" }),
        /* @__PURE__ */ jsxs("div", { className: "mt-4 space-y-4 text-sm text-charcoal/70", children: [
          /* @__PURE__ */ jsxs("p", { children: [
            /* @__PURE__ */ jsx("strong", { className: "text-ink", children: "Unique designs." }),
            " Find work you will not see everywhere."
          ] }),
          /* @__PURE__ */ jsxs("p", { children: [
            /* @__PURE__ */ jsx("strong", { className: "text-ink", children: "Personalized fit." }),
            " Convert references into stitched pieces."
          ] }),
          /* @__PURE__ */ jsxs("p", { children: [
            /* @__PURE__ */ jsx("strong", { className: "text-ink", children: "Trusted and verified." }),
            " ",
            "Review-backed boutiques near you."
          ] })
        ] }),
        /* @__PURE__ */ jsx(Link, { to: "/stitching", children: /* @__PURE__ */ jsx(Button, { className: "mt-5 w-full", children: "Request Custom Design" }) })
      ] })
    ] })
  ] });
}
function Designers() {
  const { designers: designers2 } = useFilteredContent();
  return /* @__PURE__ */ jsxs(Fragment, { children: [
    /* @__PURE__ */ jsx(
      PageTitle,
      {
        title: "Designers",
        subtitle: "Follow boutiques, inspect portfolio previews, and start conversations."
      }
    ),
    /* @__PURE__ */ jsx("div", { className: "grid gap-5 md:grid-cols-2 2xl:grid-cols-3", children: designers2.map((designer) => /* @__PURE__ */ jsx(DesignerCard, { designer }, designer.id)) })
  ] });
}
function Messages() {
  const { threads, designers: designers2, profile: profile2, sendMessage } = useLuhStore();
  const [params] = useSearchParams();
  const [activeId, setActiveId] = useState(
    params.get("thread") ?? threads[0]?.id ?? ""
  );
  const [body, setBody] = useState("");
  const active = threads.find((thread) => thread.id === activeId) ?? threads[0];
  const designer = designers2.find((item) => item.id === active?.participantId);
  function submit(event) {
    event.preventDefault();
    if (!active || !body.trim()) return;
    sendMessage(active.id, body.trim());
    setBody("");
  }
  return /* @__PURE__ */ jsxs(Fragment, { children: [
    /* @__PURE__ */ jsx(
      PageTitle,
      {
        title: "Messages",
        subtitle: "Chat with boutiques and designers without leaving your inspiration workflow."
      }
    ),
    /* @__PURE__ */ jsxs("div", { className: "grid h-[calc(100vh-190px)] min-h-[620px] gap-5 xl:grid-cols-[360px_1fr_320px]", children: [
      /* @__PURE__ */ jsxs(Card, { className: "overflow-hidden", children: [
        /* @__PURE__ */ jsx("div", { className: "border-b border-line p-4", children: /* @__PURE__ */ jsx(
          "input",
          {
            className: "h-11 w-full rounded-full border border-line px-4 text-sm",
            placeholder: "Search conversations..."
          }
        ) }),
        /* @__PURE__ */ jsx("div", { className: "gold-scroll h-full overflow-auto p-3", children: threads.map((thread) => {
          const participant = designers2.find(
            (item) => item.id === thread.participantId
          );
          const last = thread.messages[thread.messages.length - 1];
          return /* @__PURE__ */ jsxs(
            "button",
            {
              onClick: () => setActiveId(thread.id),
              className: `mb-2 flex w-full items-center gap-3 rounded-lg p-3 text-left ${active?.id === thread.id ? "bg-champagne/15" : "hover:bg-champagne/10"}`,
              children: [
                /* @__PURE__ */ jsx(
                  "img",
                  {
                    src: participant.avatar,
                    alt: participant.name,
                    className: "h-12 w-12 rounded-full object-cover"
                  }
                ),
                /* @__PURE__ */ jsxs("div", { className: "min-w-0 flex-1", children: [
                  /* @__PURE__ */ jsx("p", { className: "font-semibold", children: participant.name }),
                  /* @__PURE__ */ jsx("p", { className: "truncate text-sm text-charcoal/65", children: last?.body })
                ] }),
                thread.unread > 0 && /* @__PURE__ */ jsx("span", { className: "rounded-full bg-gold px-2 py-0.5 text-xs text-white", children: thread.unread })
              ]
            },
            thread.id
          );
        }) })
      ] }),
      /* @__PURE__ */ jsx(Card, { className: "flex min-h-0 flex-col overflow-hidden", children: designer && active && /* @__PURE__ */ jsxs(Fragment, { children: [
        /* @__PURE__ */ jsxs("div", { className: "flex items-center justify-between border-b border-line p-4", children: [
          /* @__PURE__ */ jsxs("div", { className: "flex items-center gap-3", children: [
            /* @__PURE__ */ jsx(
              "img",
              {
                src: designer.avatar,
                alt: designer.name,
                className: "h-12 w-12 rounded-full object-cover"
              }
            ),
            /* @__PURE__ */ jsxs("div", { children: [
              /* @__PURE__ */ jsx("h3", { className: "font-semibold", children: designer.name }),
              /* @__PURE__ */ jsx("p", { className: "text-sm text-gold", children: "Active now" })
            ] })
          ] }),
          /* @__PURE__ */ jsxs("div", { className: "flex gap-2", children: [
            /* @__PURE__ */ jsx(Button, { variant: "ghost", className: "h-10 w-10 px-0", children: /* @__PURE__ */ jsx(Phone, { size: 18 }) }),
            /* @__PURE__ */ jsx(Button, { variant: "ghost", className: "h-10 w-10 px-0", children: /* @__PURE__ */ jsx(Video, { size: 18 }) }),
            /* @__PURE__ */ jsx(Button, { variant: "ghost", className: "h-10 w-10 px-0", children: /* @__PURE__ */ jsx(Info, { size: 18 }) })
          ] })
        ] }),
        /* @__PURE__ */ jsx("div", { className: "gold-scroll flex-1 space-y-4 overflow-auto p-5", children: active.messages.map((message) => {
          const mine = message.senderId === profile2.id;
          return /* @__PURE__ */ jsx(
            "div",
            {
              className: `flex ${mine ? "justify-end" : "justify-start"}`,
              children: /* @__PURE__ */ jsxs(
                "div",
                {
                  className: `max-w-[70%] rounded-lg px-4 py-3 shadow-sm ${mine ? "bg-gold text-white" : "bg-white text-ink"}`,
                  children: [
                    /* @__PURE__ */ jsx("p", { className: "text-sm", children: message.body }),
                    message.attachments && /* @__PURE__ */ jsx("div", { className: "mt-3 grid grid-cols-2 gap-2", children: message.attachments.map((src) => /* @__PURE__ */ jsx(
                      "img",
                      {
                        src,
                        alt: "Shared media",
                        className: "h-24 rounded-md object-cover"
                      },
                      src
                    )) }),
                    /* @__PURE__ */ jsx(
                      "p",
                      {
                        className: `mt-2 text-right text-xs ${mine ? "text-white/75" : "text-charcoal/55"}`,
                        children: nowLabel(message.createdAt)
                      }
                    )
                  ]
                }
              )
            },
            message.id
          );
        }) }),
        /* @__PURE__ */ jsxs(
          "form",
          {
            onSubmit: submit,
            className: "flex gap-3 border-t border-line p-4",
            children: [
              /* @__PURE__ */ jsx(
                "input",
                {
                  value: body,
                  onChange: (event) => setBody(event.target.value),
                  placeholder: "Type a message...",
                  className: "h-11 min-w-0 flex-1 rounded-full border border-line px-4 text-sm"
                }
              ),
              /* @__PURE__ */ jsxs(Button, { type: "submit", children: [
                /* @__PURE__ */ jsx(Send, { size: 16 }),
                " Send"
              ] })
            ]
          }
        )
      ] }) }),
      designer && /* @__PURE__ */ jsxs(Card, { className: "p-5", children: [
        /* @__PURE__ */ jsx(
          "img",
          {
            src: designer.avatar,
            alt: designer.name,
            className: "mx-auto h-24 w-24 rounded-full object-cover ring-2 ring-champagne"
          }
        ),
        /* @__PURE__ */ jsx("h3", { className: "mt-3 text-center font-serif text-2xl", children: designer.name }),
        /* @__PURE__ */ jsx("p", { className: "text-center text-sm text-charcoal/65", children: designer.location }),
        /* @__PURE__ */ jsx("p", { className: "mt-4 text-sm text-charcoal/75", children: designer.specialty }),
        /* @__PURE__ */ jsx("div", { className: "mt-4 grid grid-cols-3 gap-2", children: designer.portfolio.map((src) => /* @__PURE__ */ jsx(
          "img",
          {
            src,
            alt: "",
            className: "h-24 rounded-md object-cover"
          },
          src
        )) }),
        /* @__PURE__ */ jsx(Button, { className: "mt-5 w-full", variant: "outline", children: "View Profile" })
      ] })
    ] })
  ] });
}
function MapView() {
  const boutiques = useLuhStore((state) => state.designers).slice().sort((a, b) => a.distanceKm - b.distanceKm);
  return /* @__PURE__ */ jsxs(Fragment, { children: [
    /* @__PURE__ */ jsx(
      PageTitle,
      {
        title: "Near Me",
        subtitle: "Map-first boutique discovery for custom stitching, collections, and appointments around Bangalore."
      }
    ),
    /* @__PURE__ */ jsxs("div", { className: "grid gap-6 xl:grid-cols-[1fr_430px]", children: [
      /* @__PURE__ */ jsxs(Card, { className: "relative h-[680px] overflow-hidden bg-ivory", children: [
        /* @__PURE__ */ jsx(
          "div",
          {
            className: "absolute inset-0 opacity-80",
            style: {
              backgroundImage: "linear-gradient(#eadfca 1px, transparent 1px), linear-gradient(90deg, #eadfca 1px, transparent 1px)",
              backgroundSize: "44px 44px"
            }
          }
        ),
        /* @__PURE__ */ jsx("div", { className: "absolute left-1/2 top-1/2 flex h-16 w-16 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full bg-gold/20 text-gold ring-[18px] ring-gold/10", children: /* @__PURE__ */ jsx(Navigation, { size: 26, fill: "currentColor" }) }),
        boutiques.map((boutique, index) => /* @__PURE__ */ jsx(
          Link,
          {
            to: `/boutiques/${boutique.id}`,
            className: "absolute rounded-full bg-ink px-3 py-2 text-xs font-semibold text-white shadow-soft",
            style: {
              left: `${14 + index * 17 % 72}%`,
              top: `${18 + index * 19 % 64}%`
            },
            children: /* @__PURE__ */ jsxs("span", { className: "flex items-center gap-1", children: [
              /* @__PURE__ */ jsx(MapPin, { size: 14 }),
              " ",
              boutique.name
            ] })
          },
          boutique.id
        ))
      ] }),
      /* @__PURE__ */ jsx("div", { className: "gold-scroll max-h-[680px] space-y-4 overflow-auto pr-2", children: boutiques.map((boutique) => /* @__PURE__ */ jsx(BoutiqueCard, { boutique, compact: true }, boutique.id)) })
    ] })
  ] });
}
const icons = {
  like: Heart,
  comment: MessageCircle,
  follow: UserPlus,
  save: Bookmark,
  order: Send,
  mention: Bell
};
function Notifications() {
  const { notifications: notifications2, markNotificationRead, markAllNotificationsRead } = useLuhStore();
  return /* @__PURE__ */ jsxs(Fragment, { children: [
    /* @__PURE__ */ jsx(
      PageTitle,
      {
        title: "Notifications",
        subtitle: "Track likes, comments, follows, saves, mentions, and boutique inquiries.",
        action: /* @__PURE__ */ jsx(Button, { variant: "outline", onClick: markAllNotificationsRead, children: "Mark all read" })
      }
    ),
    /* @__PURE__ */ jsx(Card, { className: "divide-y divide-line", children: notifications2.map((item) => {
      const Icon = icons[item.type];
      return /* @__PURE__ */ jsxs(
        "button",
        {
          onClick: () => markNotificationRead(item.id),
          className: "flex w-full items-center gap-4 p-5 text-left hover:bg-champagne/10",
          children: [
            /* @__PURE__ */ jsx("span", { className: "flex h-12 w-12 items-center justify-center rounded-full bg-champagne/15 text-gold", children: /* @__PURE__ */ jsx(Icon, { size: 20 }) }),
            /* @__PURE__ */ jsxs("span", { className: "min-w-0 flex-1", children: [
              /* @__PURE__ */ jsx("span", { className: "block font-semibold", children: item.title }),
              /* @__PURE__ */ jsx("span", { className: "block text-sm text-charcoal/70", children: item.body })
            ] }),
            /* @__PURE__ */ jsx("span", { className: "text-sm text-charcoal/55", children: nowLabel(item.createdAt) }),
            !item.read && /* @__PURE__ */ jsx("span", { className: "h-2.5 w-2.5 rounded-full bg-gold" })
          ]
        },
        item.id
      );
    }) })
  ] });
}
function Profile() {
  const { profile: profile2, posts: posts2, savedPostIds, updateProfile } = useLuhStore();
  const [editing, setEditing] = useState(false);
  const [name, setName] = useState(profile2.name);
  const [bio, setBio] = useState(profile2.bio);
  const gallery = posts2.filter((post) => savedPostIds.includes(post.id)).slice(0, 6);
  function submit(event) {
    event.preventDefault();
    updateProfile({ name, bio });
    setEditing(false);
  }
  return /* @__PURE__ */ jsxs(Fragment, { children: [
    /* @__PURE__ */ jsx(
      PageTitle,
      {
        title: "Profile",
        subtitle: "Your public social presence, gallery, stats, and styling identity."
      }
    ),
    /* @__PURE__ */ jsxs(Card, { className: "mb-6 overflow-hidden", children: [
      /* @__PURE__ */ jsx(
        "img",
        {
          src: posts2[0].image,
          alt: "Profile cover",
          className: "h-64 w-full object-cover"
        }
      ),
      /* @__PURE__ */ jsxs("div", { className: "-mt-14 flex flex-wrap items-end justify-between gap-4 p-6", children: [
        /* @__PURE__ */ jsxs("div", { className: "flex items-end gap-4", children: [
          /* @__PURE__ */ jsx(
            "img",
            {
              src: profile2.avatar,
              alt: profile2.name,
              className: "h-28 w-28 rounded-full object-cover ring-4 ring-pearl"
            }
          ),
          /* @__PURE__ */ jsxs("div", { children: [
            /* @__PURE__ */ jsx("h2", { className: "font-serif text-4xl", children: profile2.name }),
            /* @__PURE__ */ jsxs("p", { className: "text-sm text-charcoal/70", children: [
              profile2.handle,
              " · ",
              profile2.location
            ] })
          ] })
        ] }),
        /* @__PURE__ */ jsxs("div", { className: "flex gap-3", children: [
          /* @__PURE__ */ jsxs(
            Button,
            {
              variant: "outline",
              onClick: () => setEditing((value) => !value),
              children: [
                /* @__PURE__ */ jsx(Edit3, { size: 16 }),
                " Edit Profile"
              ]
            }
          ),
          /* @__PURE__ */ jsxs(Button, { children: [
            /* @__PURE__ */ jsx(Share2, { size: 16 }),
            " Share"
          ] })
        ] })
      ] }),
      /* @__PURE__ */ jsxs("div", { className: "grid gap-4 px-6 pb-6 md:grid-cols-[1fr_420px]", children: [
        /* @__PURE__ */ jsxs("div", { children: [
          /* @__PURE__ */ jsx("p", { className: "text-charcoal/75", children: profile2.bio }),
          /* @__PURE__ */ jsx("div", { className: "mt-5 flex flex-wrap gap-3", children: highlights.map((item) => /* @__PURE__ */ jsxs("div", { className: "text-center", children: [
            /* @__PURE__ */ jsx(
              "img",
              {
                src: item.image,
                alt: item.title,
                className: "h-16 w-16 rounded-full object-cover ring-2 ring-champagne"
              }
            ),
            /* @__PURE__ */ jsx("p", { className: "mt-1 text-xs", children: item.title })
          ] }, item.id)) })
        ] }),
        /* @__PURE__ */ jsx("div", { className: "grid grid-cols-4 gap-3", children: Object.entries(profile2.stats).map(([key, value]) => /* @__PURE__ */ jsxs(
          "div",
          {
            className: "rounded-lg border border-line bg-ivory p-4 text-center",
            children: [
              /* @__PURE__ */ jsx("p", { className: "font-serif text-2xl", children: value }),
              /* @__PURE__ */ jsx("p", { className: "text-xs uppercase tracking-wide text-charcoal/55", children: key })
            ]
          },
          key
        )) })
      ] })
    ] }),
    editing && /* @__PURE__ */ jsx(Card, { className: "mb-6 p-5", children: /* @__PURE__ */ jsxs("form", { onSubmit: submit, className: "grid gap-4 md:grid-cols-2", children: [
      /* @__PURE__ */ jsx(
        "input",
        {
          value: name,
          onChange: (event) => setName(event.target.value),
          className: "rounded-lg border border-line px-4 py-3"
        }
      ),
      /* @__PURE__ */ jsx(
        "textarea",
        {
          value: bio,
          onChange: (event) => setBio(event.target.value),
          className: "rounded-lg border border-line px-4 py-3 md:col-span-2",
          rows: 3
        }
      ),
      /* @__PURE__ */ jsx(Button, { type: "submit", children: "Save Changes" })
    ] }) }),
    /* @__PURE__ */ jsx("div", { className: "grid gap-5 md:grid-cols-2 2xl:grid-cols-3", children: gallery.map((post) => /* @__PURE__ */ jsx(PostCard, { post, dense: true }, post.id)) })
  ] });
}
const includes = (value, query) => value.toLowerCase().includes(query.toLowerCase());
function searchEcosystem(query, posts2, boutiques) {
  const q = query.trim().toLowerCase();
  const matchesPost = (post) => {
    const boutique = boutiques.find((item) => item.id === post.boutiqueId);
    return !q || [
      post.title,
      post.description,
      post.category,
      post.location,
      boutique?.name ?? "",
      ...post.tags
    ].some((value) => includes(value, q));
  };
  const matchesBoutique = (boutique) => !q || [
    boutique.name,
    boutique.handle,
    boutique.location,
    boutique.area,
    boutique.specialty,
    ...boutique.services,
    ...boutique.collections.flatMap((collection) => [
      collection.title,
      collection.description,
      ...collection.tags
    ])
  ].some((value) => includes(value, q));
  const matchedPosts = posts2.filter(matchesPost);
  const matchedBoutiques = boutiques.filter(matchesBoutique).sort((a, b) => a.distanceKm - b.distanceKm);
  const collections = boutiques.flatMap(
    (boutique) => boutique.collections.filter(
      (collection) => !q || [collection.title, collection.description, ...collection.tags].some(
        (value) => includes(value, q)
      )
    ).map((collection) => ({
      ...collection,
      boutiqueId: boutique.id,
      boutiqueName: boutique.name
    }))
  );
  return {
    posts: matchedPosts.filter((post) => post.type !== "reel"),
    reels: matchedPosts.filter((post) => post.type === "reel"),
    designers: matchedBoutiques.filter(
      (boutique) => boutique.followers !== "0"
    ),
    boutiques: matchedBoutiques,
    stitchingProviders: matchedBoutiques.filter(
      (boutique) => boutique.services.some((service) => includes(service, "stitch"))
    ),
    collections
  };
}
function boutiqueCapabilityScore(post, boutique) {
  const haystack = [
    ...boutique.services,
    boutique.specialty,
    ...boutique.collections.flatMap((collection) => collection.tags)
  ].join(" ").toLowerCase();
  const categoryScore = haystack.includes(post.category.toLowerCase()) ? 30 : 0;
  const tagScore = post.tags.reduce(
    (score, tag) => score + (haystack.includes(tag.toLowerCase()) ? 10 : 0),
    0
  );
  const ratingScore = boutique.rating * 10;
  const distanceScore = Math.max(0, 20 - boutique.distanceKm);
  return Math.round(categoryScore + tagScore + ratingScore + distanceScore);
}
function capableBoutiquesForPost(post, boutiques) {
  return boutiques.filter(
    (boutique) => boutique.services.some(
      (service) => service.toLowerCase().includes("stitch")
    )
  ).map((boutique) => ({
    boutique,
    score: boutiqueCapabilityScore(post, boutique)
  })).sort((a, b) => b.score - a.score);
}
function SearchResults() {
  const [params] = useSearchParams();
  const { posts: posts2, designers: designers2, searchQuery, setSearchQuery } = useLuhStore();
  const query = params.get("q") || searchQuery || "kurthi";
  const results = searchEcosystem(query, posts2, designers2);
  return /* @__PURE__ */ jsxs("div", { className: "grid gap-6 2xl:grid-cols-[1fr_360px]", children: [
    /* @__PURE__ */ jsxs("div", { children: [
      /* @__PURE__ */ jsx(
        PageTitle,
        {
          title: `Search: ${query}`,
          subtitle: "One search brings back inspiration, reels, boutiques, designers, stitching providers, and collections.",
          action: /* @__PURE__ */ jsxs(Button, { variant: "outline", children: [
            /* @__PURE__ */ jsx(Search, { size: 16 }),
            " Filters"
          ] })
        }
      ),
      /* @__PURE__ */ jsxs("div", { className: "mb-6 grid gap-3 md:grid-cols-6", children: [
        /* @__PURE__ */ jsx(
          ResultStat,
          {
            icon: Bookmark,
            label: "Posts",
            value: results.posts.length
          }
        ),
        /* @__PURE__ */ jsx(
          ResultStat,
          {
            icon: Clapperboard,
            label: "Reels",
            value: results.reels.length
          }
        ),
        /* @__PURE__ */ jsx(
          ResultStat,
          {
            icon: ShoppingBag,
            label: "Boutiques",
            value: results.boutiques.length
          }
        ),
        /* @__PURE__ */ jsx(
          ResultStat,
          {
            icon: Crown,
            label: "Designers",
            value: results.designers.length
          }
        ),
        /* @__PURE__ */ jsx(
          ResultStat,
          {
            icon: Scissors,
            label: "Stitching",
            value: results.stitchingProviders.length
          }
        ),
        /* @__PURE__ */ jsx(
          ResultStat,
          {
            icon: Bookmark,
            label: "Collections",
            value: results.collections.length
          }
        )
      ] }),
      /* @__PURE__ */ jsx(Card, { className: "mb-6 p-4", children: /* @__PURE__ */ jsx("div", { className: "flex flex-wrap gap-3", children: [
        "kurthi",
        "bridal",
        "custom stitching",
        "nearby boutiques",
        "saree blouse",
        "lehenga"
      ].map((item) => /* @__PURE__ */ jsx(
        Link,
        {
          to: `/search?q=${encodeURIComponent(item)}`,
          onClick: () => setSearchQuery(item),
          children: /* @__PURE__ */ jsx(Badge, { className: item === query ? "bg-gold text-white" : "", children: item })
        },
        item
      )) }) }),
      /* @__PURE__ */ jsxs("section", { className: "mb-8", children: [
        /* @__PURE__ */ jsxs("h3", { className: "mb-4 font-serif text-2xl", children: [
          'Boutiques for "',
          query,
          '"'
        ] }),
        /* @__PURE__ */ jsx("div", { className: "space-y-4", children: results.boutiques.map((boutique) => /* @__PURE__ */ jsx(BoutiqueCard, { boutique }, boutique.id)) })
      ] }),
      /* @__PURE__ */ jsxs("section", { className: "mb-8", children: [
        /* @__PURE__ */ jsx("h3", { className: "mb-4 font-serif text-2xl", children: "Inspiration You Can Stitch" }),
        /* @__PURE__ */ jsx("div", { className: "grid gap-5 md:grid-cols-2 2xl:grid-cols-3", children: [...results.posts, ...results.reels].slice(0, 6).map((post) => /* @__PURE__ */ jsx(PostCard, { post, dense: true }, post.id)) })
      ] }),
      /* @__PURE__ */ jsxs("section", { className: "mb-8", children: [
        /* @__PURE__ */ jsx("h3", { className: "mb-4 font-serif text-2xl", children: "Collections" }),
        /* @__PURE__ */ jsx("div", { className: "grid gap-4 md:grid-cols-3", children: results.collections.map((collection) => /* @__PURE__ */ jsx(
          Link,
          {
            to: `/boutiques/${collection.boutiqueId}`,
            children: /* @__PURE__ */ jsxs(Card, { className: "overflow-hidden", children: [
              /* @__PURE__ */ jsx(
                "img",
                {
                  src: collection.image,
                  alt: collection.title,
                  className: "h-44 w-full object-cover"
                }
              ),
              /* @__PURE__ */ jsxs("div", { className: "p-4", children: [
                /* @__PURE__ */ jsx("h4", { className: "font-semibold", children: collection.title }),
                /* @__PURE__ */ jsxs("p", { className: "text-sm text-charcoal/65", children: [
                  collection.boutiqueName,
                  " · from Rs",
                  " ",
                  collection.priceFrom.toLocaleString("en-IN")
                ] })
              ] })
            ] })
          },
          `${collection.boutiqueId}-${collection.id}`
        )) })
      ] })
    ] }),
    /* @__PURE__ */ jsxs("aside", { className: "space-y-5", children: [
      /* @__PURE__ */ jsx(MapPanel, { boutiques: results.boutiques }),
      /* @__PURE__ */ jsxs(Card, { className: "p-5", children: [
        /* @__PURE__ */ jsx("h3", { className: "mb-4 font-serif text-2xl", children: "Designers" }),
        /* @__PURE__ */ jsx("div", { className: "space-y-4", children: results.designers.slice(0, 2).map((designer) => /* @__PURE__ */ jsx(DesignerCard, { designer }, designer.id)) })
      ] })
    ] })
  ] });
}
function ResultStat({
  icon: Icon,
  label,
  value
}) {
  return /* @__PURE__ */ jsxs(Card, { className: "p-4", children: [
    /* @__PURE__ */ jsx(Icon, { size: 18, className: "text-gold" }),
    /* @__PURE__ */ jsx("p", { className: "mt-2 font-serif text-2xl", children: value }),
    /* @__PURE__ */ jsx("p", { className: "text-xs uppercase text-charcoal/55", children: label })
  ] });
}
function Settings() {
  const { profile: profile2, settings: settings2, updateProfile, updateSettings } = useLuhStore();
  const [name, setName] = useState(profile2.name);
  const [email, setEmail] = useState(profile2.email);
  const [website, setWebsite] = useState(profile2.website);
  function submit(event) {
    event.preventDefault();
    updateProfile({ name, email, website });
  }
  return /* @__PURE__ */ jsxs(Fragment, { children: [
    /* @__PURE__ */ jsx(
      PageTitle,
      {
        title: "Settings",
        subtitle: "Manage account, privacy, notifications, preferences, and brand controls."
      }
    ),
    /* @__PURE__ */ jsxs("div", { className: "grid gap-5 xl:grid-cols-2", children: [
      /* @__PURE__ */ jsxs(Card, { className: "p-6", children: [
        /* @__PURE__ */ jsx("h3", { className: "font-serif text-2xl", children: "Account" }),
        /* @__PURE__ */ jsxs("form", { onSubmit: submit, className: "mt-5 grid gap-4", children: [
          /* @__PURE__ */ jsxs("label", { className: "text-sm font-semibold", children: [
            "Full name",
            /* @__PURE__ */ jsx(
              "input",
              {
                value: name,
                onChange: (event) => setName(event.target.value),
                className: "mt-2 h-11 w-full rounded-lg border border-line px-4 font-normal"
              }
            )
          ] }),
          /* @__PURE__ */ jsxs("label", { className: "text-sm font-semibold", children: [
            "Email",
            /* @__PURE__ */ jsx(
              "input",
              {
                value: email,
                onChange: (event) => setEmail(event.target.value),
                className: "mt-2 h-11 w-full rounded-lg border border-line px-4 font-normal"
              }
            )
          ] }),
          /* @__PURE__ */ jsxs("label", { className: "text-sm font-semibold", children: [
            "Website",
            /* @__PURE__ */ jsx(
              "input",
              {
                value: website,
                onChange: (event) => setWebsite(event.target.value),
                className: "mt-2 h-11 w-full rounded-lg border border-line px-4 font-normal"
              }
            )
          ] }),
          /* @__PURE__ */ jsx(Button, { type: "submit", className: "justify-self-start", children: "Save Changes" })
        ] })
      ] }),
      /* @__PURE__ */ jsxs(Card, { className: "p-6", children: [
        /* @__PURE__ */ jsx("h3", { className: "font-serif text-2xl", children: "Privacy" }),
        /* @__PURE__ */ jsx(
          SettingToggle,
          {
            label: "Private profile",
            value: settings2.privateProfile,
            onChange: (value) => updateSettings({ privateProfile: value })
          }
        ),
        /* @__PURE__ */ jsx(
          SettingToggle,
          {
            label: "Allow messages from boutiques",
            value: settings2.allowMessages,
            onChange: (value) => updateSettings({ allowMessages: value })
          }
        )
      ] }),
      /* @__PURE__ */ jsxs(Card, { className: "p-6", children: [
        /* @__PURE__ */ jsx("h3", { className: "font-serif text-2xl", children: "Notifications" }),
        /* @__PURE__ */ jsx(
          SettingToggle,
          {
            label: "Push alerts",
            value: settings2.pushAlerts,
            onChange: (value) => updateSettings({ pushAlerts: value })
          }
        ),
        /* @__PURE__ */ jsx(
          SettingToggle,
          {
            label: "Email alerts",
            value: settings2.emailAlerts,
            onChange: (value) => updateSettings({ emailAlerts: value })
          }
        )
      ] }),
      /* @__PURE__ */ jsxs(Card, { className: "p-6", children: [
        /* @__PURE__ */ jsx("h3", { className: "font-serif text-2xl", children: "Brand Controls" }),
        /* @__PURE__ */ jsx("p", { className: "mt-3 text-sm text-charcoal/70", children: "Keep Luh Style in ivory, champagne gold, and charcoal for a consistent premium boutique identity." }),
        /* @__PURE__ */ jsx("div", { className: "mt-5 grid grid-cols-3 gap-3", children: ["Ivory", "Champagne", "Charcoal"].map((item) => /* @__PURE__ */ jsx(
          "div",
          {
            className: "rounded-lg border border-line bg-ivory p-4 text-center text-sm font-semibold",
            children: item
          },
          item
        )) })
      ] })
    ] })
  ] });
}
function SettingToggle({
  label,
  value,
  onChange
}) {
  return /* @__PURE__ */ jsxs("div", { className: "mt-5 flex items-center justify-between rounded-lg border border-line bg-white p-4", children: [
    /* @__PURE__ */ jsx("span", { className: "font-medium", children: label }),
    /* @__PURE__ */ jsx(
      "button",
      {
        onClick: () => onChange(!value),
        className: `h-7 w-12 rounded-full p-1 transition ${value ? "bg-gold" : "bg-line"}`,
        "aria-pressed": value,
        children: /* @__PURE__ */ jsx(
          "span",
          {
            className: `block h-5 w-5 rounded-full bg-white transition ${value ? "translate-x-5" : ""}`
          }
        )
      }
    )
  ] });
}
function Stitching({ generic = false }) {
  const { postId } = useParams();
  const navigate = useNavigate();
  const { posts: posts2, designers: designers2, createStitchingRequest, ensureThread } = useLuhStore();
  const post = posts2.find((item) => item.id === postId) ?? posts2.find((item) => item.category === "Kurtis") ?? posts2[0];
  const [boutiqueId, setBoutiqueId] = useState("");
  const [service, setService] = useState("Custom stitching");
  const [budget, setBudget] = useState("Rs 4,000 - Rs 8,000");
  const [eventDate, setEventDate] = useState(
    new Date(Date.now() + 14 * 864e5).toISOString().slice(0, 10)
  );
  const [measurements, setMeasurements] = useState(
    "Use saved profile measurements"
  );
  const [notes, setNotes] = useState("");
  const matches = useMemo(
    () => capableBoutiquesForPost(post, designers2),
    [designers2, post]
  );
  const selectedBoutiqueId = boutiqueId || matches[0]?.boutique.id || "";
  if (!post) return /* @__PURE__ */ jsx(Navigate, { to: "/", replace: true });
  function submit(event) {
    event.preventDefault();
    createStitchingRequest({
      postId: post.id,
      boutiqueId: selectedBoutiqueId,
      service,
      measurements,
      budget,
      eventDate,
      notes: notes || `Please recreate this inspiration with boutique guidance: ${post.title}.`
    });
    ensureThread(selectedBoutiqueId);
    navigate("/bookings");
  }
  return /* @__PURE__ */ jsxs("div", { className: "grid gap-6 2xl:grid-cols-[1fr_420px]", children: [
    /* @__PURE__ */ jsxs("div", { children: [
      /* @__PURE__ */ jsx(
        PageTitle,
        {
          title: generic ? "Custom Stitching" : "Get This Stitched",
          subtitle: "See a design, find a capable boutique, and convert the inspiration into a stitching request."
        }
      ),
      /* @__PURE__ */ jsx(Card, { className: "mb-6 overflow-hidden", children: /* @__PURE__ */ jsxs("div", { className: "grid md:grid-cols-[360px_1fr]", children: [
        /* @__PURE__ */ jsx(
          "img",
          {
            src: post.image,
            alt: post.title,
            className: "h-full min-h-96 w-full object-cover"
          }
        ),
        /* @__PURE__ */ jsxs("div", { className: "p-6", children: [
          /* @__PURE__ */ jsx("p", { className: "text-sm font-semibold text-gold", children: "Inspiration reference" }),
          /* @__PURE__ */ jsx("h2", { className: "mt-2 font-serif text-4xl", children: post.title }),
          /* @__PURE__ */ jsx("p", { className: "mt-3 text-charcoal/70", children: post.description }),
          /* @__PURE__ */ jsx("div", { className: "mt-5 flex flex-wrap gap-2", children: post.tags.map((tag) => /* @__PURE__ */ jsxs(
            "span",
            {
              className: "rounded-full bg-champagne/15 px-3 py-1 text-xs font-semibold text-gold",
              children: [
                "#",
                tag
              ]
            },
            tag
          )) }),
          /* @__PURE__ */ jsx(Link, { to: `/search?q=${encodeURIComponent(post.category)}`, children: /* @__PURE__ */ jsx(Button, { variant: "outline", className: "mt-6", children: "Find similar inspiration" }) })
        ] })
      ] }) }),
      /* @__PURE__ */ jsx("h3", { className: "mb-4 font-serif text-2xl", children: "Best boutiques for this design" }),
      /* @__PURE__ */ jsx("div", { className: "space-y-4", children: matches.map(({ boutique, score }) => /* @__PURE__ */ jsxs(
        "div",
        {
          className: selectedBoutiqueId === boutique.id ? "rounded-lg ring-2 ring-gold" : "",
          children: [
            /* @__PURE__ */ jsxs(
              "button",
              {
                onClick: () => setBoutiqueId(boutique.id),
                className: "mb-2 rounded-full bg-champagne/15 px-3 py-1 text-sm font-semibold text-gold",
                children: [
                  "Match score ",
                  score
                ]
              }
            ),
            /* @__PURE__ */ jsx(BoutiqueCard, { boutique })
          ]
        },
        boutique.id
      )) })
    ] }),
    /* @__PURE__ */ jsx("aside", { children: /* @__PURE__ */ jsxs(Card, { className: "sticky top-24 p-6", children: [
      /* @__PURE__ */ jsx("h3", { className: "font-serif text-2xl", children: "Request Details" }),
      /* @__PURE__ */ jsxs("form", { onSubmit: submit, className: "mt-5 space-y-4", children: [
        /* @__PURE__ */ jsxs("label", { className: "block text-sm font-semibold", children: [
          "Boutique",
          /* @__PURE__ */ jsx(
            "select",
            {
              value: selectedBoutiqueId,
              onChange: (event) => setBoutiqueId(event.target.value),
              className: "mt-2 h-11 w-full rounded-lg border border-line bg-white px-3 font-normal",
              children: matches.map(({ boutique }) => /* @__PURE__ */ jsx("option", { value: boutique.id, children: boutique.name }, boutique.id))
            }
          )
        ] }),
        /* @__PURE__ */ jsxs("label", { className: "block text-sm font-semibold", children: [
          "Service",
          /* @__PURE__ */ jsx(
            "input",
            {
              value: service,
              onChange: (event) => setService(event.target.value),
              className: "mt-2 h-11 w-full rounded-lg border border-line px-3 font-normal"
            }
          )
        ] }),
        /* @__PURE__ */ jsxs("label", { className: "block text-sm font-semibold", children: [
          "Budget",
          /* @__PURE__ */ jsx(
            "input",
            {
              value: budget,
              onChange: (event) => setBudget(event.target.value),
              className: "mt-2 h-11 w-full rounded-lg border border-line px-3 font-normal"
            }
          )
        ] }),
        /* @__PURE__ */ jsxs("label", { className: "block text-sm font-semibold", children: [
          "Event date",
          /* @__PURE__ */ jsx(
            "input",
            {
              type: "date",
              value: eventDate,
              onChange: (event) => setEventDate(event.target.value),
              className: "mt-2 h-11 w-full rounded-lg border border-line px-3 font-normal"
            }
          )
        ] }),
        /* @__PURE__ */ jsxs("label", { className: "block text-sm font-semibold", children: [
          "Measurements",
          /* @__PURE__ */ jsx(
            "input",
            {
              value: measurements,
              onChange: (event) => setMeasurements(event.target.value),
              className: "mt-2 h-11 w-full rounded-lg border border-line px-3 font-normal"
            }
          )
        ] }),
        /* @__PURE__ */ jsxs("label", { className: "block text-sm font-semibold", children: [
          "Notes",
          /* @__PURE__ */ jsx(
            "textarea",
            {
              value: notes,
              onChange: (event) => setNotes(event.target.value),
              rows: 4,
              className: "mt-2 w-full rounded-lg border border-line px-3 py-2 font-normal"
            }
          )
        ] }),
        /* @__PURE__ */ jsx(Button, { type: "submit", className: "w-full", children: "Send Stitching Request" })
      ] })
    ] }) })
  ] });
}
const statusMap = {
  pending: "Pending",
  ready: "Ready",
  delivered: "Delivered",
  overdue: "Overdue"
};
function Dashboard() {
  const { orders: orders2, customers: customers2, appointments, payments: payments2, designers: designers2 } = useLuhStore();
  const totalCustomers = customers2.length;
  const pendingOrders = orders2.filter(
    (order) => order.status === "pending"
  ).length;
  orders2.filter(
    (order) => order.status === "overdue"
  ).length;
  const readyOrders = orders2.filter((order) => order.status === "ready").length;
  const totalRevenue = payments2.filter((payment) => payment.status === "paid").reduce((sum, item) => sum + item.amount, 0);
  const nextAppointments = appointments.slice(0, 3);
  const dueOrders = orders2.filter((order) => order.dueDays >= 0).sort((a, b) => a.dueDays - b.dueDays).slice(0, 4);
  return /* @__PURE__ */ jsxs("div", { className: "space-y-6", children: [
    /* @__PURE__ */ jsx(
      PageTitle,
      {
        title: "Business Dashboard",
        subtitle: "A luxury operations view for boutique management, orders, revenue, and customer relationships.",
        action: /* @__PURE__ */ jsx(Button, { variant: "outline", children: "Export report" })
      }
    ),
    /* @__PURE__ */ jsxs("div", { className: "grid gap-5 md:grid-cols-2 xl:grid-cols-4", children: [
      /* @__PURE__ */ jsx(
        MetricCard,
        {
          icon: /* @__PURE__ */ jsx(Users, { size: 20 }),
          label: "Customers",
          value: totalCustomers.toString()
        }
      ),
      /* @__PURE__ */ jsx(
        MetricCard,
        {
          icon: /* @__PURE__ */ jsx(Activity, { size: 20 }),
          label: "Pending Orders",
          value: pendingOrders.toString(),
          accent: "bg-gold/15 text-gold"
        }
      ),
      /* @__PURE__ */ jsx(
        MetricCard,
        {
          icon: /* @__PURE__ */ jsx(CalendarDays, { size: 20 }),
          label: "Ready for delivery",
          value: readyOrders.toString()
        }
      ),
      /* @__PURE__ */ jsx(
        MetricCard,
        {
          icon: /* @__PURE__ */ jsx(DollarSign, { size: 20 }),
          label: "Revenue",
          value: `Rs ${totalRevenue.toLocaleString("en-IN")}`,
          accent: "bg-champagne/15 text-gold"
        }
      )
    ] }),
    /* @__PURE__ */ jsxs("div", { className: "grid gap-6 xl:grid-cols-[1fr_360px]", children: [
      /* @__PURE__ */ jsxs(Card, { className: "p-6", children: [
        /* @__PURE__ */ jsxs("div", { className: "mb-6 flex items-center justify-between", children: [
          /* @__PURE__ */ jsxs("div", { children: [
            /* @__PURE__ */ jsx("h3", { className: "font-serif text-2xl", children: "Orders due this week" }),
            /* @__PURE__ */ jsx("p", { className: "text-sm text-charcoal/70", children: "Track high-priority deliveries and boutique assignments." })
          ] }),
          /* @__PURE__ */ jsx(Button, { variant: "outline", children: "View all orders" })
        ] }),
        /* @__PURE__ */ jsx("div", { className: "space-y-4", children: dueOrders.map((order) => /* @__PURE__ */ jsxs(
          "div",
          {
            className: "grid gap-3 rounded-3xl border border-line bg-ivory p-4 md:grid-cols-[1fr_auto]",
            children: [
              /* @__PURE__ */ jsxs("div", { children: [
                /* @__PURE__ */ jsx("p", { className: "text-sm uppercase tracking-[0.2em] text-charcoal/60", children: order.productName }),
                /* @__PURE__ */ jsxs("p", { className: "mt-1 font-semibold text-ink", children: [
                  order.orderDate,
                  " → ",
                  order.deliveryDate
                ] }),
                /* @__PURE__ */ jsx("p", { className: "mt-2 text-sm text-charcoal/70", children: order.notes })
              ] }),
              /* @__PURE__ */ jsxs("div", { className: "space-y-2 text-right", children: [
                /* @__PURE__ */ jsx(
                  Badge,
                  {
                    className: order.status === "overdue" ? "bg-[#f8dfc0] text-amber-900" : void 0,
                    children: statusMap[order.status]
                  }
                ),
                /* @__PURE__ */ jsxs("p", { className: "text-sm text-charcoal/75", children: [
                  "Due in ",
                  order.dueDays,
                  " days"
                ] })
              ] })
            ]
          },
          order.id
        )) })
      ] }),
      /* @__PURE__ */ jsxs(Card, { className: "p-6", children: [
        /* @__PURE__ */ jsx("h3", { className: "font-serif text-2xl", children: "Upcoming appointments" }),
        /* @__PURE__ */ jsx("div", { className: "mt-5 space-y-4", children: nextAppointments.map((appointment) => {
          const boutique = designers2.find(
            (item) => item.id === appointment.boutiqueId
          );
          return /* @__PURE__ */ jsxs(
            "div",
            {
              className: "rounded-3xl border border-line bg-white p-4",
              children: [
                /* @__PURE__ */ jsxs("p", { className: "text-sm text-charcoal/60", children: [
                  appointment.date,
                  " · ",
                  appointment.time
                ] }),
                /* @__PURE__ */ jsx("p", { className: "mt-2 font-semibold text-ink", children: appointment.service }),
                /* @__PURE__ */ jsxs("p", { className: "mt-2 text-sm text-charcoal/70", children: [
                  boutique?.name,
                  " · ",
                  appointment.status
                ] })
              ]
            },
            appointment.id
          );
        }) })
      ] })
    ] }),
    /* @__PURE__ */ jsxs(Card, { className: "p-6", children: [
      /* @__PURE__ */ jsxs("div", { className: "mb-6 flex items-center justify-between", children: [
        /* @__PURE__ */ jsxs("div", { children: [
          /* @__PURE__ */ jsx("h3", { className: "font-serif text-2xl", children: "Recent orders" }),
          /* @__PURE__ */ jsx("p", { className: "text-sm text-charcoal/70", children: "Review the most recent orders and confirm next steps." })
        ] }),
        /* @__PURE__ */ jsx(Button, { variant: "outline", children: "Manage orders" })
      ] }),
      /* @__PURE__ */ jsx("div", { className: "grid gap-4", children: orders2.slice(0, 5).map((order) => /* @__PURE__ */ jsxs(
        "div",
        {
          className: "grid gap-4 rounded-3xl border border-line bg-pearl p-4 md:grid-cols-[1fr_auto]",
          children: [
            /* @__PURE__ */ jsxs("div", { children: [
              /* @__PURE__ */ jsx("p", { className: "font-semibold text-ink", children: order.productName }),
              /* @__PURE__ */ jsxs("p", { className: "mt-1 text-sm text-charcoal/70", children: [
                "Order ",
                order.id,
                " · ",
                order.deliveryDate,
                " · Rs",
                " ",
                order.amount.toLocaleString("en-IN")
              ] })
            ] }),
            /* @__PURE__ */ jsxs("div", { className: "flex flex-col items-start gap-2 md:items-end", children: [
              /* @__PURE__ */ jsx(Badge, { children: statusMap[order.status] }),
              /* @__PURE__ */ jsx(
                Badge,
                {
                  className: order.paymentStatus === "paid" ? "bg-gold/15 text-gold" : "bg-[#f3e2ba] text-amber-950",
                  children: order.paymentStatus
                }
              )
            ] })
          ]
        },
        order.id
      )) })
    ] })
  ] });
}
function MetricCard({
  icon,
  label,
  value,
  accent
}) {
  return /* @__PURE__ */ jsxs(Card, { className: `p-6 ${accent ?? ""}`, children: [
    /* @__PURE__ */ jsxs("div", { className: "flex items-center gap-3 text-charcoal/70", children: [
      icon,
      /* @__PURE__ */ jsx("span", { className: "text-sm uppercase tracking-[0.2em] text-charcoal/60", children: label })
    ] }),
    /* @__PURE__ */ jsx("p", { className: "mt-6 text-4xl font-serif text-ink", children: value })
  ] });
}
const orderStatuses = [
  "All",
  "pending",
  "ready",
  "delivered",
  "overdue"
];
function Orders() {
  const {
    orders: orders2,
    customers: customers2,
    designers: designers2,
    staffMembers: staffMembers2,
    updateOrderStatus,
    assignOrderStaff
  } = useLuhStore();
  const [statusFilter, setStatusFilter] = useState("All");
  const filteredOrders = useMemo(
    () => orders2.filter(
      (order) => statusFilter === "All" ? true : order.status === statusFilter
    ),
    [orders2, statusFilter]
  );
  return /* @__PURE__ */ jsxs("div", { className: "space-y-6", children: [
    /* @__PURE__ */ jsx(
      PageTitle,
      {
        title: "Orders",
        subtitle: "Manage incoming requests, deliveries, staff assignments, and payment status.",
        action: /* @__PURE__ */ jsx(Button, { variant: "outline", children: "Sync inventory" })
      }
    ),
    /* @__PURE__ */ jsx("div", { className: "flex flex-wrap gap-3", children: orderStatuses.map((status) => /* @__PURE__ */ jsx(
      "button",
      {
        onClick: () => setStatusFilter(status),
        className: `rounded-full border px-4 py-2 text-sm font-semibold transition ${statusFilter === status ? "border-gold bg-champagne/20 text-gold" : "border-line bg-white text-charcoal hover:bg-champagne/10"}`,
        children: status === "All" ? "All" : status.charAt(0).toUpperCase() + status.slice(1)
      },
      status
    )) }),
    /* @__PURE__ */ jsxs(Card, { className: "overflow-hidden", children: [
      /* @__PURE__ */ jsxs("div", { className: "grid gap-3 border-b border-line bg-ivory px-5 py-4 text-sm font-semibold text-charcoal/70 md:grid-cols-[1.5fr_1fr_1fr_1fr_1fr]", children: [
        /* @__PURE__ */ jsx("span", { children: "Order" }),
        /* @__PURE__ */ jsx("span", { children: "Customer" }),
        /* @__PURE__ */ jsx("span", { children: "Boutique" }),
        /* @__PURE__ */ jsx("span", { children: "Due" }),
        /* @__PURE__ */ jsx("span", { children: "Staff" })
      ] }),
      /* @__PURE__ */ jsx("div", { className: "divide-y divide-line", children: filteredOrders.map((order) => {
        const customer = customers2.find(
          (item) => item.id === order.customerId
        );
        const boutique = designers2.find(
          (item) => item.id === order.boutiqueId
        );
        return /* @__PURE__ */ jsxs(
          "div",
          {
            className: "grid gap-3 px-5 py-4 text-sm text-charcoal md:grid-cols-[1.5fr_1fr_1fr_1fr_1fr]",
            children: [
              /* @__PURE__ */ jsxs("div", { children: [
                /* @__PURE__ */ jsx("p", { className: "font-semibold text-ink", children: order.productName }),
                /* @__PURE__ */ jsxs("p", { className: "mt-1 text-xs text-charcoal/65", children: [
                  order.orderDate,
                  " · Rs",
                  " ",
                  order.amount.toLocaleString("en-IN")
                ] }),
                /* @__PURE__ */ jsx(
                  Badge,
                  {
                    className: order.paymentStatus === "paid" ? "bg-gold/15 text-gold" : "bg-[#f3e2ba] text-amber-950",
                    children: order.paymentStatus
                  }
                )
              ] }),
              /* @__PURE__ */ jsxs("div", { children: [
                /* @__PURE__ */ jsx("p", { className: "font-semibold", children: customer?.name }),
                /* @__PURE__ */ jsx("p", { className: "text-xs text-charcoal/65", children: customer?.location })
              ] }),
              /* @__PURE__ */ jsxs("div", { children: [
                /* @__PURE__ */ jsx("p", { className: "font-semibold", children: boutique?.name }),
                /* @__PURE__ */ jsx("p", { className: "text-xs text-charcoal/65", children: boutique?.area })
              ] }),
              /* @__PURE__ */ jsxs("div", { children: [
                /* @__PURE__ */ jsx(
                  Badge,
                  {
                    className: order.status === "overdue" ? "bg-[#f8dfc0] text-amber-950" : void 0,
                    children: order.status
                  }
                ),
                /* @__PURE__ */ jsxs("p", { className: "mt-2 text-xs text-charcoal/65", children: [
                  "Due in ",
                  order.dueDays,
                  "d"
                ] })
              ] }),
              /* @__PURE__ */ jsxs("div", { className: "space-y-2", children: [
                /* @__PURE__ */ jsx(
                  "select",
                  {
                    value: order.assignedStaffId,
                    onChange: (event) => assignOrderStaff(order.id, event.target.value),
                    className: "w-full rounded-lg border border-line bg-white px-3 py-2 text-sm",
                    children: staffMembers2.map((staff) => /* @__PURE__ */ jsx("option", { value: staff.id, children: staff.name }, staff.id))
                  }
                ),
                /* @__PURE__ */ jsx(
                  "select",
                  {
                    value: order.status,
                    onChange: (event) => updateOrderStatus(
                      order.id,
                      event.target.value
                    ),
                    className: "w-full rounded-lg border border-line bg-white px-3 py-2 text-sm",
                    children: orderStatuses.filter((value) => value !== "All").map((status) => /* @__PURE__ */ jsx("option", { value: status, children: status.charAt(0).toUpperCase() + status.slice(1) }, status))
                  }
                )
              ] })
            ]
          },
          order.id
        );
      }) })
    ] }),
    /* @__PURE__ */ jsxs("div", { className: "grid gap-6 lg:grid-cols-2", children: [
      /* @__PURE__ */ jsx(
        SummaryCard,
        {
          icon: /* @__PURE__ */ jsx(CreditCard, { size: 20 }),
          label: "Payments to process",
          value: `${orders2.filter((order) => order.paymentStatus !== "paid").length}`
        }
      ),
      /* @__PURE__ */ jsx(
        SummaryCard,
        {
          icon: /* @__PURE__ */ jsx(Clock, { size: 20 }),
          label: "Orders overdue",
          value: `${orders2.filter((order) => order.status === "overdue").length}`
        }
      )
    ] })
  ] });
}
function SummaryCard({
  icon,
  label,
  value
}) {
  return /* @__PURE__ */ jsxs(Card, { className: "p-6", children: [
    /* @__PURE__ */ jsxs("div", { className: "flex items-center gap-3 text-charcoal/70", children: [
      icon,
      /* @__PURE__ */ jsx("span", { className: "text-sm uppercase tracking-[0.2em] text-charcoal/60", children: label })
    ] }),
    /* @__PURE__ */ jsx("p", { className: "mt-5 text-4xl font-serif text-ink", children: value })
  ] });
}
function Customers() {
  const { customers: customers2, addCustomer } = useLuhStore();
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [location, setLocation] = useState("");
  function submit(event) {
    event.preventDefault();
    if (!name.trim() || !email.trim()) return;
    addCustomer({
      name: name.trim(),
      email: email.trim(),
      phone: phone.trim() || "Unknown",
      location: location.trim() || "Bangalore, India",
      notes: "Added via business customer flow."
    });
    setName("");
    setEmail("");
    setPhone("");
    setLocation("");
  }
  return /* @__PURE__ */ jsxs("div", { className: "space-y-6", children: [
    /* @__PURE__ */ jsx(
      PageTitle,
      {
        title: "Customers",
        subtitle: "Customer profiles, order histories, preferences, and ongoing service relationships.",
        action: /* @__PURE__ */ jsxs(Button, { variant: "outline", children: [
          /* @__PURE__ */ jsx(UserPlus, { size: 16 }),
          " New customer"
        ] })
      }
    ),
    /* @__PURE__ */ jsxs("div", { className: "grid gap-6 lg:grid-cols-[360px_1fr]", children: [
      /* @__PURE__ */ jsxs(Card, { className: "p-6", children: [
        /* @__PURE__ */ jsx("h3", { className: "font-serif text-2xl", children: "Add a customer" }),
        /* @__PURE__ */ jsxs("form", { onSubmit: submit, className: "mt-5 grid gap-4", children: [
          /* @__PURE__ */ jsxs("label", { className: "block text-sm font-semibold", children: [
            "Name",
            /* @__PURE__ */ jsx(
              "input",
              {
                value: name,
                onChange: (event) => setName(event.target.value),
                className: "mt-2 h-11 w-full rounded-lg border border-line px-4"
              }
            )
          ] }),
          /* @__PURE__ */ jsxs("label", { className: "block text-sm font-semibold", children: [
            "Email",
            /* @__PURE__ */ jsx(
              "input",
              {
                value: email,
                onChange: (event) => setEmail(event.target.value),
                className: "mt-2 h-11 w-full rounded-lg border border-line px-4"
              }
            )
          ] }),
          /* @__PURE__ */ jsxs("label", { className: "block text-sm font-semibold", children: [
            "Phone",
            /* @__PURE__ */ jsx(
              "input",
              {
                value: phone,
                onChange: (event) => setPhone(event.target.value),
                className: "mt-2 h-11 w-full rounded-lg border border-line px-4"
              }
            )
          ] }),
          /* @__PURE__ */ jsxs("label", { className: "block text-sm font-semibold", children: [
            "Location",
            /* @__PURE__ */ jsx(
              "input",
              {
                value: location,
                onChange: (event) => setLocation(event.target.value),
                className: "mt-2 h-11 w-full rounded-lg border border-line px-4"
              }
            )
          ] }),
          /* @__PURE__ */ jsxs(Button, { type: "submit", className: "w-full", children: [
            /* @__PURE__ */ jsx(PlusSquare, { size: 16 }),
            " Add customer"
          ] })
        ] })
      ] }),
      /* @__PURE__ */ jsxs(Card, { className: "overflow-hidden", children: [
        /* @__PURE__ */ jsx("div", { className: "border-b border-line px-5 py-4 text-sm font-semibold uppercase tracking-[0.2em] text-charcoal/70", children: "Customer list" }),
        /* @__PURE__ */ jsx("div", { className: "divide-y divide-line", children: customers2.map((customer) => /* @__PURE__ */ jsxs("div", { className: "flex flex-col gap-2 px-5 py-4", children: [
          /* @__PURE__ */ jsxs("div", { className: "flex items-center justify-between gap-4", children: [
            /* @__PURE__ */ jsxs("div", { children: [
              /* @__PURE__ */ jsx("p", { className: "font-semibold text-ink", children: customer.name }),
              /* @__PURE__ */ jsx("p", { className: "text-sm text-charcoal/65", children: customer.email })
            ] }),
            /* @__PURE__ */ jsxs(Badge, { children: [
              customer.totalOrders,
              " orders"
            ] })
          ] }),
          /* @__PURE__ */ jsxs("div", { className: "flex flex-wrap items-center gap-3 text-sm text-charcoal/65", children: [
            /* @__PURE__ */ jsx("span", { children: customer.location }),
            /* @__PURE__ */ jsxs("span", { children: [
              "Spent Rs ",
              customer.totalSpent.toLocaleString("en-IN")
            ] })
          ] })
        ] }, customer.id)) })
      ] })
    ] })
  ] });
}
function Staff() {
  const { staffMembers: staffMembers2, payStaff } = useLuhStore();
  const [selectedStaffId, setSelectedStaffId] = useState("");
  return /* @__PURE__ */ jsxs("div", { className: "space-y-6", children: [
    /* @__PURE__ */ jsx(
      PageTitle,
      {
        title: "Staff",
        subtitle: "Manage boutique team members, schedules, attendance, and payroll.",
        action: /* @__PURE__ */ jsxs(Button, { variant: "outline", children: [
          /* @__PURE__ */ jsx(User, { size: 16 }),
          " Preview roster"
        ] })
      }
    ),
    /* @__PURE__ */ jsx("div", { className: "grid gap-6 lg:grid-cols-2", children: staffMembers2.map((staff) => /* @__PURE__ */ jsxs(Card, { className: "p-6", children: [
      /* @__PURE__ */ jsxs("div", { className: "flex items-center justify-between gap-3", children: [
        /* @__PURE__ */ jsxs("div", { children: [
          /* @__PURE__ */ jsx("p", { className: "font-serif text-2xl text-ink", children: staff.name }),
          /* @__PURE__ */ jsx("p", { className: "text-sm text-charcoal/70", children: staff.role })
        ] }),
        /* @__PURE__ */ jsx(Badge, { children: staff.paymentStatus })
      ] }),
      /* @__PURE__ */ jsxs("div", { className: "mt-5 grid gap-3 text-sm text-charcoal/70", children: [
        /* @__PURE__ */ jsxs("p", { children: [
          /* @__PURE__ */ jsx("strong", { children: "Schedule:" }),
          " ",
          staff.schedule
        ] }),
        /* @__PURE__ */ jsxs("p", { children: [
          /* @__PURE__ */ jsx("strong", { children: "Hours:" }),
          " ",
          staff.workingHours
        ] }),
        /* @__PURE__ */ jsxs("p", { children: [
          /* @__PURE__ */ jsx("strong", { children: "Salary:" }),
          " Rs",
          " ",
          staff.salary.toLocaleString("en-IN")
        ] }),
        /* @__PURE__ */ jsxs("p", { children: [
          /* @__PURE__ */ jsx("strong", { children: "Task progress:" }),
          " ",
          staff.taskProgress,
          "%"
        ] })
      ] }),
      /* @__PURE__ */ jsx("div", { className: "mt-5 flex flex-wrap gap-2", children: staff.assignedTasks.map((task) => /* @__PURE__ */ jsx(Badge, { children: task }, task)) }),
      /* @__PURE__ */ jsxs("div", { className: "mt-5 flex items-center justify-between gap-3", children: [
        /* @__PURE__ */ jsxs("div", { className: "rounded-3xl bg-ivory px-4 py-3 text-sm text-charcoal/75", children: [
          "Attendance:",
          " ",
          staff.attendance.filter((item) => item.status === "present").length,
          " ",
          "days"
        ] }),
        /* @__PURE__ */ jsxs(
          Button,
          {
            variant: "outline",
            onClick: () => payStaff(staff.id, {
              orderId: "",
              amount: staff.salary,
              method: "UPI",
              status: "paid",
              date: (/* @__PURE__ */ new Date()).toISOString().slice(0, 10),
              reference: `PAY-${staff.id.slice(-4)}`
            }),
            children: [
              /* @__PURE__ */ jsx(DollarSign, { size: 16 }),
              " Mark paid"
            ]
          }
        )
      ] })
    ] }, staff.id)) }),
    /* @__PURE__ */ jsxs(Card, { className: "p-6", children: [
      /* @__PURE__ */ jsxs("div", { className: "flex items-center justify-between gap-3", children: [
        /* @__PURE__ */ jsxs("div", { children: [
          /* @__PURE__ */ jsx("h3", { className: "font-serif text-2xl", children: "Team performance" }),
          /* @__PURE__ */ jsx("p", { className: "text-sm text-charcoal/70", children: "Review staff support levels and payroll status at a glance." })
        ] }),
        /* @__PURE__ */ jsxs(
          "select",
          {
            value: selectedStaffId,
            onChange: (event) => setSelectedStaffId(event.target.value),
            className: "h-11 rounded-full border border-line bg-white px-4 text-sm text-charcoal",
            children: [
              /* @__PURE__ */ jsx("option", { value: "", children: "Select team member" }),
              staffMembers2.map((staff) => /* @__PURE__ */ jsx("option", { value: staff.id, children: staff.name }, staff.id))
            ]
          }
        )
      ] }),
      selectedStaffId && /* @__PURE__ */ jsxs("div", { className: "mt-6 rounded-3xl border border-line bg-ivory p-5", children: [
        /* @__PURE__ */ jsxs("p", { className: "font-semibold text-ink", children: [
          "Performance details for",
          " ",
          staffMembers2.find((staff) => staff.id === selectedStaffId)?.name
        ] }),
        /* @__PURE__ */ jsxs("div", { className: "mt-4 grid gap-4 sm:grid-cols-3", children: [
          /* @__PURE__ */ jsxs("div", { className: "rounded-3xl bg-white p-4 text-sm", children: [
            "Attendance",
            " ",
            /* @__PURE__ */ jsx("strong", { className: "block mt-2 text-2xl text-ink", children: staffMembers2.find((staff) => staff.id === selectedStaffId)?.attendance.length })
          ] }),
          /* @__PURE__ */ jsxs("div", { className: "rounded-3xl bg-white p-4 text-sm", children: [
            "Sick leave",
            " ",
            /* @__PURE__ */ jsx("strong", { className: "block mt-2 text-2xl text-ink", children: staffMembers2.find((staff) => staff.id === selectedStaffId)?.sickLeave })
          ] }),
          /* @__PURE__ */ jsxs("div", { className: "rounded-3xl bg-white p-4 text-sm", children: [
            "Progress",
            " ",
            /* @__PURE__ */ jsxs("strong", { className: "block mt-2 text-2xl text-ink", children: [
              staffMembers2.find((staff) => staff.id === selectedStaffId)?.taskProgress,
              "%"
            ] })
          ] })
        ] })
      ] })
    ] })
  ] });
}
function Revenue() {
  const { payments: payments2, orders: orders2 } = useLuhStore();
  const totalRevenue = payments2.filter((payment) => payment.status === "paid").reduce((sum, payment) => sum + payment.amount, 0);
  const pendingRevenue = orders2.filter((order) => order.paymentStatus !== "paid").reduce((sum, order) => sum + order.amount, 0);
  const averageOrder = orders2.length ? Math.round(totalRevenue / orders2.length) : 0;
  const recentPayments = payments2.slice(0, 5);
  return /* @__PURE__ */ jsxs("div", { className: "space-y-6", children: [
    /* @__PURE__ */ jsx(
      PageTitle,
      {
        title: "Revenue",
        subtitle: "Track boutique cashflow, payout status, and recent transactions.",
        action: /* @__PURE__ */ jsx(Button, { variant: "outline", children: "Download ledger" })
      }
    ),
    /* @__PURE__ */ jsxs("div", { className: "grid gap-5 md:grid-cols-2 xl:grid-cols-3", children: [
      /* @__PURE__ */ jsx(
        FinanceCard,
        {
          icon: /* @__PURE__ */ jsx(TrendingUp, { size: 20 }),
          label: "Total revenue",
          value: `Rs ${totalRevenue.toLocaleString("en-IN")}`
        }
      ),
      /* @__PURE__ */ jsx(
        FinanceCard,
        {
          icon: /* @__PURE__ */ jsx(CreditCard, { size: 20 }),
          label: "Pending revenue",
          value: `Rs ${pendingRevenue.toLocaleString("en-IN")}`
        }
      ),
      /* @__PURE__ */ jsx(
        FinanceCard,
        {
          icon: /* @__PURE__ */ jsx(TrendingUp, { size: 20 }),
          label: "Avg order",
          value: `Rs ${averageOrder.toLocaleString("en-IN")}`
        }
      )
    ] }),
    /* @__PURE__ */ jsxs(Card, { className: "p-6", children: [
      /* @__PURE__ */ jsxs("div", { className: "mb-5 flex items-center justify-between gap-3", children: [
        /* @__PURE__ */ jsxs("div", { children: [
          /* @__PURE__ */ jsx("h3", { className: "font-serif text-2xl", children: "Recent transactions" }),
          /* @__PURE__ */ jsx("p", { className: "text-sm text-charcoal/70", children: "Latest payments from boutique orders and booking flows." })
        ] }),
        /* @__PURE__ */ jsx(Button, { variant: "outline", children: "View all" })
      ] }),
      /* @__PURE__ */ jsx("div", { className: "space-y-4", children: recentPayments.map((payment) => /* @__PURE__ */ jsxs(
        "div",
        {
          className: "grid gap-4 rounded-3xl border border-line bg-ivory p-4 md:grid-cols-[1fr_auto]",
          children: [
            /* @__PURE__ */ jsxs("div", { children: [
              /* @__PURE__ */ jsx("p", { className: "font-semibold text-ink", children: payment.reference }),
              /* @__PURE__ */ jsxs("p", { className: "mt-1 text-sm text-charcoal/70", children: [
                payment.method,
                " · ",
                payment.date
              ] })
            ] }),
            /* @__PURE__ */ jsxs("div", { className: "text-right", children: [
              /* @__PURE__ */ jsxs("p", { className: "font-semibold text-ink", children: [
                "Rs ",
                payment.amount.toLocaleString("en-IN")
              ] }),
              /* @__PURE__ */ jsx("p", { className: "text-sm text-charcoal/70", children: payment.status })
            ] })
          ]
        },
        payment.id
      )) })
    ] })
  ] });
}
function FinanceCard({
  icon,
  label,
  value
}) {
  return /* @__PURE__ */ jsxs(Card, { className: "p-6", children: [
    /* @__PURE__ */ jsxs("div", { className: "flex items-center gap-3 text-charcoal/70", children: [
      icon,
      /* @__PURE__ */ jsx("span", { className: "text-sm uppercase tracking-[0.2em] text-charcoal/60", children: label })
    ] }),
    /* @__PURE__ */ jsx("p", { className: "mt-6 text-4xl font-serif text-ink", children: value })
  ] });
}
function BusinessCalendar() {
  const { appointments, orders: orders2, designers: designers2 } = useLuhStore();
  const upcomingEvents = useMemo(
    () => [
      ...appointments.map((appointment) => ({
        id: appointment.id,
        type: "appointment",
        date: appointment.date,
        time: appointment.time,
        subject: appointment.service,
        boutiqueId: appointment.boutiqueId,
        detail: appointment.status
      })),
      ...orders2.map((order) => ({
        id: order.id,
        type: "delivery",
        date: order.deliveryDate,
        time: "End of day",
        subject: order.productName,
        boutiqueId: order.boutiqueId,
        detail: `${order.status} · Rs ${order.amount.toLocaleString("en-IN")}`
      }))
    ].sort(
      (a, b) => (/* @__PURE__ */ new Date(
        `${a.date}T${a.time === "End of day" ? "23:59:59" : a.time}`
      )).getTime() - (/* @__PURE__ */ new Date(
        `${b.date}T${b.time === "End of day" ? "23:59:59" : b.time}`
      )).getTime()
    ).slice(0, 10),
    [appointments, orders2]
  );
  return /* @__PURE__ */ jsxs("div", { className: "space-y-6", children: [
    /* @__PURE__ */ jsx(
      PageTitle,
      {
        title: "Smart calendar",
        subtitle: "Plan appointments, deliveries, and boutique service windows in one place."
      }
    ),
    /* @__PURE__ */ jsxs("div", { className: "grid gap-6 xl:grid-cols-[1fr_360px]", children: [
      /* @__PURE__ */ jsxs(Card, { className: "p-6", children: [
        /* @__PURE__ */ jsxs("div", { className: "mb-6 flex items-center justify-between gap-3", children: [
          /* @__PURE__ */ jsxs("div", { children: [
            /* @__PURE__ */ jsx("h3", { className: "font-serif text-2xl", children: "Upcoming schedule" }),
            /* @__PURE__ */ jsx("p", { className: "text-sm text-charcoal/70", children: "A consolidated view of the next boutique commitments." })
          ] }),
          /* @__PURE__ */ jsxs(Badge, { className: "bg-gold/15 text-gold", children: [
            upcomingEvents.length,
            " items"
          ] })
        ] }),
        /* @__PURE__ */ jsx("div", { className: "space-y-4", children: upcomingEvents.map((event) => {
          const boutique = designers2.find(
            (item) => item.id === event.boutiqueId
          );
          return /* @__PURE__ */ jsxs(
            "div",
            {
              className: "rounded-3xl border border-line bg-ivory p-5",
              children: [
                /* @__PURE__ */ jsxs("div", { className: "flex items-center justify-between gap-3 text-sm text-charcoal/70", children: [
                  /* @__PURE__ */ jsx("span", { children: event.date }),
                  /* @__PURE__ */ jsx(Badge, { children: event.type === "appointment" ? "Appointment" : "Delivery" })
                ] }),
                /* @__PURE__ */ jsx("p", { className: "mt-3 text-xl font-semibold text-ink", children: event.subject }),
                /* @__PURE__ */ jsxs("div", { className: "mt-3 grid gap-3 sm:grid-cols-2 text-sm text-charcoal/75", children: [
                  /* @__PURE__ */ jsxs("span", { className: "inline-flex items-center gap-2", children: [
                    /* @__PURE__ */ jsx(Clock, { size: 16 }),
                    event.time
                  ] }),
                  /* @__PURE__ */ jsxs("span", { className: "inline-flex items-center gap-2", children: [
                    /* @__PURE__ */ jsx(MapPin, { size: 16 }),
                    boutique?.name
                  ] })
                ] }),
                /* @__PURE__ */ jsx("p", { className: "mt-4 text-sm text-charcoal/70", children: event.detail })
              ]
            },
            event.id
          );
        }) })
      ] }),
      /* @__PURE__ */ jsxs(Card, { className: "p-6", children: [
        /* @__PURE__ */ jsxs("div", { className: "flex items-center gap-3 text-charcoal/70", children: [
          /* @__PURE__ */ jsx(CalendarDays, { size: 18 }),
          /* @__PURE__ */ jsxs("div", { children: [
            /* @__PURE__ */ jsx("p", { className: "text-sm uppercase tracking-[0.24em]", children: "Today" }),
            /* @__PURE__ */ jsx("p", { className: "font-semibold text-ink", children: (/* @__PURE__ */ new Date()).toLocaleDateString("en-IN", {
              weekday: "long",
              month: "short",
              day: "numeric"
            }) })
          ] })
        ] }),
        /* @__PURE__ */ jsxs("div", { className: "mt-6 space-y-4", children: [
          /* @__PURE__ */ jsxs("div", { className: "rounded-3xl border border-line bg-white p-4", children: [
            /* @__PURE__ */ jsx("p", { className: "text-sm text-charcoal/70", children: "Focus item" }),
            /* @__PURE__ */ jsx("p", { className: "mt-2 text-lg font-semibold text-ink", children: "Confirm the delivery schedule for your priority orders and guest fittings." })
          ] }),
          /* @__PURE__ */ jsxs("div", { className: "rounded-3xl border border-line bg-ivory p-4", children: [
            /* @__PURE__ */ jsx("p", { className: "text-sm text-charcoal/70", children: "Tip" }),
            /* @__PURE__ */ jsx("p", { className: "mt-2 text-sm text-charcoal/80", children: "Use the Staff page to assign a team member before the next appointment and keep delivery status on track." })
          ] })
        ] })
      ] })
    ] })
  ] });
}
function BusinessProfile() {
  const { businessProfile: businessProfile2, updateBusinessProfile } = useLuhStore();
  const [draft, setDraft] = useState(businessProfile2);
  function save() {
    updateBusinessProfile(draft);
  }
  return /* @__PURE__ */ jsxs("div", { className: "space-y-6", children: [
    /* @__PURE__ */ jsx(
      PageTitle,
      {
        title: "Business profile",
        subtitle: "Refine your boutique brand story, contact details, and boutique credentials.",
        action: /* @__PURE__ */ jsxs(Button, { variant: "outline", children: [
          /* @__PURE__ */ jsx(Edit3, { size: 16 }),
          " Edit profile"
        ] })
      }
    ),
    /* @__PURE__ */ jsxs("div", { className: "grid gap-6 lg:grid-cols-[1fr_380px]", children: [
      /* @__PURE__ */ jsx(Card, { className: "p-6", children: /* @__PURE__ */ jsxs("div", { className: "space-y-5", children: [
        /* @__PURE__ */ jsxs("div", { children: [
          /* @__PURE__ */ jsx("p", { className: "text-sm uppercase tracking-[0.24em] text-charcoal/60", children: "Brand story" }),
          /* @__PURE__ */ jsx("h3", { className: "mt-3 font-serif text-2xl text-ink", children: businessProfile2.name }),
          /* @__PURE__ */ jsx("p", { className: "mt-3 text-sm leading-7 text-charcoal/75", children: businessProfile2.description })
        ] }),
        /* @__PURE__ */ jsxs("div", { className: "grid gap-4 sm:grid-cols-2", children: [
          /* @__PURE__ */ jsx(
            InfoTile,
            {
              icon: /* @__PURE__ */ jsx(MapPin, { size: 18 }),
              label: "Address",
              value: businessProfile2.address
            }
          ),
          /* @__PURE__ */ jsx(
            InfoTile,
            {
              icon: /* @__PURE__ */ jsx(Phone, { size: 18 }),
              label: "Phone",
              value: businessProfile2.phone
            }
          ),
          /* @__PURE__ */ jsx(
            InfoTile,
            {
              icon: /* @__PURE__ */ jsx(Mail, { size: 18 }),
              label: "Email",
              value: businessProfile2.email
            }
          ),
          /* @__PURE__ */ jsx(
            InfoTile,
            {
              icon: /* @__PURE__ */ jsx(Globe2, { size: 18 }),
              label: "Website",
              value: businessProfile2.website
            }
          )
        ] }),
        /* @__PURE__ */ jsxs("div", { className: "space-y-3", children: [
          /* @__PURE__ */ jsx("p", { className: "text-sm uppercase tracking-[0.24em] text-charcoal/60", children: "Social links" }),
          /* @__PURE__ */ jsx("div", { className: "flex flex-wrap gap-3", children: businessProfile2.socialLinks.map((link) => /* @__PURE__ */ jsx(
            "span",
            {
              className: "rounded-full border border-line bg-ivory px-3 py-2 text-sm text-charcoal",
              children: link
            },
            link
          )) })
        ] })
      ] }) }),
      /* @__PURE__ */ jsxs(Card, { className: "p-6", children: [
        /* @__PURE__ */ jsx("h3", { className: "font-serif text-2xl", children: "Edit boutique details" }),
        /* @__PURE__ */ jsxs("div", { className: "mt-5 space-y-4", children: [
          /* @__PURE__ */ jsx(
            Field$1,
            {
              label: "Name",
              value: draft.name,
              onChange: (value) => setDraft((prev) => ({ ...prev, name: value }))
            }
          ),
          /* @__PURE__ */ jsx(
            Field$1,
            {
              label: "Tagline",
              value: draft.tagline,
              onChange: (value) => setDraft((prev) => ({ ...prev, tagline: value }))
            }
          ),
          /* @__PURE__ */ jsx(
            Field$1,
            {
              label: "Email",
              value: draft.email,
              onChange: (value) => setDraft((prev) => ({ ...prev, email: value }))
            }
          ),
          /* @__PURE__ */ jsx(
            Field$1,
            {
              label: "Phone",
              value: draft.phone,
              onChange: (value) => setDraft((prev) => ({ ...prev, phone: value }))
            }
          ),
          /* @__PURE__ */ jsx(
            Field$1,
            {
              label: "Website",
              value: draft.website,
              onChange: (value) => setDraft((prev) => ({ ...prev, website: value }))
            }
          ),
          /* @__PURE__ */ jsx(
            Field$1,
            {
              label: "Address",
              value: draft.address,
              onChange: (value) => setDraft((prev) => ({ ...prev, address: value })),
              textarea: true
            }
          )
        ] }),
        /* @__PURE__ */ jsx(Button, { className: "mt-6", onClick: save, children: "Save changes" })
      ] })
    ] })
  ] });
}
function InfoTile({
  icon,
  label,
  value
}) {
  return /* @__PURE__ */ jsxs("div", { className: "rounded-3xl border border-line bg-ivory p-4", children: [
    /* @__PURE__ */ jsxs("div", { className: "flex items-center gap-3 text-charcoal/70", children: [
      icon,
      /* @__PURE__ */ jsx("span", { className: "text-xs uppercase tracking-[0.24em]", children: label })
    ] }),
    /* @__PURE__ */ jsx("p", { className: "mt-3 text-sm text-charcoal/80", children: value })
  ] });
}
function Field$1({
  label,
  value,
  onChange,
  textarea
}) {
  return /* @__PURE__ */ jsxs("label", { className: "block text-sm font-semibold text-charcoal", children: [
    label,
    textarea ? /* @__PURE__ */ jsx(
      "textarea",
      {
        value,
        onChange: (event) => onChange(event.target.value),
        className: "mt-2 h-24 w-full rounded-xl border border-line bg-white p-3 text-sm text-charcoal shadow-sm"
      }
    ) : /* @__PURE__ */ jsx(
      "input",
      {
        value,
        onChange: (event) => onChange(event.target.value),
        className: "mt-2 h-11 w-full rounded-xl border border-line bg-white px-4 text-sm text-charcoal shadow-sm"
      }
    )
  ] });
}
function BusinessSettings() {
  const { businessSettings: businessSettings2, updateBusinessSettings } = useLuhStore();
  const [draft, setDraft] = useState(businessSettings2);
  function saveSettings() {
    updateBusinessSettings(draft);
  }
  return /* @__PURE__ */ jsxs("div", { className: "space-y-6", children: [
    /* @__PURE__ */ jsx(
      PageTitle,
      {
        title: "Business settings",
        subtitle: "Control boutique billing, timezone, and notifications.",
        action: /* @__PURE__ */ jsxs(Button, { variant: "outline", children: [
          /* @__PURE__ */ jsx(Clock3, { size: 16 }),
          " Update preferences"
        ] })
      }
    ),
    /* @__PURE__ */ jsxs("div", { className: "grid gap-6 lg:grid-cols-[1fr_360px]", children: [
      /* @__PURE__ */ jsx(Card, { className: "p-6", children: /* @__PURE__ */ jsxs("div", { className: "space-y-5", children: [
        /* @__PURE__ */ jsxs("div", { className: "grid gap-4 md:grid-cols-2", children: [
          /* @__PURE__ */ jsx(
            SettingItem,
            {
              icon: /* @__PURE__ */ jsx(DollarSign, { size: 18 }),
              headline: "Currency",
              description: draft.currency
            }
          ),
          /* @__PURE__ */ jsx(
            SettingItem,
            {
              icon: /* @__PURE__ */ jsx(Clock3, { size: 18 }),
              headline: "Timezone",
              description: draft.timezone
            }
          ),
          /* @__PURE__ */ jsx(
            SettingItem,
            {
              icon: /* @__PURE__ */ jsx(Mail, { size: 18 }),
              headline: "Business email",
              description: draft.businessEmail
            }
          ),
          /* @__PURE__ */ jsx(
            SettingItem,
            {
              icon: /* @__PURE__ */ jsx(Bell, { size: 18 }),
              headline: "Notifications",
              description: draft.notifications ? "Enabled" : "Disabled"
            }
          )
        ] }),
        /* @__PURE__ */ jsx("p", { className: "text-sm text-charcoal/70", children: "These settings are used across boutique invoices, payment reminders, and internal operations notifications." })
      ] }) }),
      /* @__PURE__ */ jsxs(Card, { className: "p-6", children: [
        /* @__PURE__ */ jsx("h3", { className: "font-serif text-2xl", children: "Update settings" }),
        /* @__PURE__ */ jsxs("div", { className: "mt-5 space-y-4", children: [
          /* @__PURE__ */ jsx(
            Field,
            {
              label: "Tax ID",
              value: draft.taxId,
              onChange: (value) => setDraft((prev) => ({ ...prev, taxId: value }))
            }
          ),
          /* @__PURE__ */ jsx(
            Field,
            {
              label: "Business email",
              value: draft.businessEmail,
              onChange: (value) => setDraft((prev) => ({ ...prev, businessEmail: value }))
            }
          ),
          /* @__PURE__ */ jsx(
            Field,
            {
              label: "Phone",
              value: draft.phone,
              onChange: (value) => setDraft((prev) => ({ ...prev, phone: value }))
            }
          ),
          /* @__PURE__ */ jsx(
            Field,
            {
              label: "Currency",
              value: draft.currency,
              onChange: (value) => setDraft((prev) => ({ ...prev, currency: value }))
            }
          ),
          /* @__PURE__ */ jsx(
            Field,
            {
              label: "Timezone",
              value: draft.timezone,
              onChange: (value) => setDraft((prev) => ({ ...prev, timezone: value }))
            }
          ),
          /* @__PURE__ */ jsxs("div", { className: "flex items-center gap-3 rounded-3xl border border-line bg-ivory p-4", children: [
            /* @__PURE__ */ jsx(
              "input",
              {
                id: "notifications",
                type: "checkbox",
                checked: draft.notifications,
                onChange: (event) => setDraft((prev) => ({
                  ...prev,
                  notifications: event.target.checked
                })),
                className: "h-4 w-4 rounded border border-charcoal/30 bg-white"
              }
            ),
            /* @__PURE__ */ jsx("label", { htmlFor: "notifications", className: "text-sm text-charcoal", children: "Receive boutique notifications and billing alerts." })
          ] })
        ] }),
        /* @__PURE__ */ jsx(Button, { className: "mt-6", onClick: saveSettings, children: "Save changes" })
      ] })
    ] })
  ] });
}
function SettingItem({
  icon,
  headline,
  description
}) {
  return /* @__PURE__ */ jsxs("div", { className: "rounded-3xl border border-line bg-ivory p-5", children: [
    /* @__PURE__ */ jsxs("div", { className: "flex items-center gap-3 text-charcoal/70", children: [
      icon,
      /* @__PURE__ */ jsx("span", { className: "text-sm font-semibold", children: headline })
    ] }),
    /* @__PURE__ */ jsx("p", { className: "mt-4 text-sm text-charcoal/80", children: description })
  ] });
}
function Field({
  label,
  value,
  onChange
}) {
  return /* @__PURE__ */ jsxs("label", { className: "block text-sm font-semibold text-charcoal", children: [
    label,
    /* @__PURE__ */ jsx(
      "input",
      {
        value,
        onChange: (event) => onChange(event.target.value),
        className: "mt-2 h-11 w-full rounded-xl border border-line bg-white px-4 text-sm text-charcoal shadow-sm"
      }
    )
  ] });
}
function App() {
  return /* @__PURE__ */ jsxs(Routes, { children: [
    /* @__PURE__ */ jsx(Route, { path: "/login", element: /* @__PURE__ */ jsx(Login, {}) }),
    /* @__PURE__ */ jsx(Route, { path: "/signup", element: /* @__PURE__ */ jsx(Login, {}) }),
    /* @__PURE__ */ jsx(
      Route,
      {
        path: "/",
        element: /* @__PURE__ */ jsx(AppShell, { children: /* @__PURE__ */ jsx(Discover, {}) })
      }
    ),
    /* @__PURE__ */ jsx(
      Route,
      {
        path: "/search",
        element: /* @__PURE__ */ jsx(AppShell, { children: /* @__PURE__ */ jsx(SearchResults, {}) })
      }
    ),
    /* @__PURE__ */ jsx(
      Route,
      {
        path: "/boutiques",
        element: /* @__PURE__ */ jsx(AppShell, { children: /* @__PURE__ */ jsx(Boutiques, {}) })
      }
    ),
    /* @__PURE__ */ jsx(
      Route,
      {
        path: "/boutiques/:id",
        element: /* @__PURE__ */ jsx(AppShell, { children: /* @__PURE__ */ jsx(BoutiqueProfile, {}) })
      }
    ),
    /* @__PURE__ */ jsx(
      Route,
      {
        path: "/map",
        element: /* @__PURE__ */ jsx(AppShell, { children: /* @__PURE__ */ jsx(MapView, {}) })
      }
    ),
    /* @__PURE__ */ jsx(
      Route,
      {
        path: "/stitching",
        element: /* @__PURE__ */ jsx(AppShell, { children: /* @__PURE__ */ jsx(Stitching, { generic: true }) })
      }
    ),
    /* @__PURE__ */ jsx(
      Route,
      {
        path: "/stitch/:postId",
        element: /* @__PURE__ */ jsx(AppShell, { children: /* @__PURE__ */ jsx(Stitching, {}) })
      }
    ),
    /* @__PURE__ */ jsx(
      Route,
      {
        path: "/trending",
        element: /* @__PURE__ */ jsx(AppShell, { children: /* @__PURE__ */ jsx(FeedPage, { mode: "Trending" }) })
      }
    ),
    /* @__PURE__ */ jsx(
      Route,
      {
        path: "/following",
        element: /* @__PURE__ */ jsx(AppShell, { children: /* @__PURE__ */ jsx(FeedPage, { mode: "Following" }) })
      }
    ),
    /* @__PURE__ */ jsx(
      Route,
      {
        path: "/saved",
        element: /* @__PURE__ */ jsx(AppShell, { children: /* @__PURE__ */ jsx(FeedPage, { mode: "Saved" }) })
      }
    ),
    /* @__PURE__ */ jsx(
      Route,
      {
        path: "/boards",
        element: /* @__PURE__ */ jsx(AppShell, { children: /* @__PURE__ */ jsx(Boards, {}) })
      }
    ),
    /* @__PURE__ */ jsx(
      Route,
      {
        path: "/reels",
        element: /* @__PURE__ */ jsx(AppShell, { children: /* @__PURE__ */ jsx(FeedPage, { mode: "Reels" }) })
      }
    ),
    /* @__PURE__ */ jsx(
      Route,
      {
        path: "/lookbook",
        element: /* @__PURE__ */ jsx(AppShell, { children: /* @__PURE__ */ jsx(FeedPage, { mode: "Lookbook" }) })
      }
    ),
    /* @__PURE__ */ jsx(
      Route,
      {
        path: "/designers",
        element: /* @__PURE__ */ jsx(AppShell, { children: /* @__PURE__ */ jsx(Designers, {}) })
      }
    ),
    /* @__PURE__ */ jsx(
      Route,
      {
        path: "/bookings",
        element: /* @__PURE__ */ jsx(AppShell, { children: /* @__PURE__ */ jsx(Bookings, {}) })
      }
    ),
    /* @__PURE__ */ jsx(
      Route,
      {
        path: "/messages",
        element: /* @__PURE__ */ jsx(AppShell, { children: /* @__PURE__ */ jsx(Messages, {}) })
      }
    ),
    /* @__PURE__ */ jsx(
      Route,
      {
        path: "/notifications",
        element: /* @__PURE__ */ jsx(AppShell, { children: /* @__PURE__ */ jsx(Notifications, {}) })
      }
    ),
    /* @__PURE__ */ jsx(
      Route,
      {
        path: "/profile",
        element: /* @__PURE__ */ jsx(AppShell, { children: /* @__PURE__ */ jsx(Profile, {}) })
      }
    ),
    /* @__PURE__ */ jsx(
      Route,
      {
        path: "/settings",
        element: /* @__PURE__ */ jsx(AppShell, { children: /* @__PURE__ */ jsx(Settings, {}) })
      }
    ),
    /* @__PURE__ */ jsx(
      Route,
      {
        path: "/business",
        element: /* @__PURE__ */ jsx(AppShell, { children: /* @__PURE__ */ jsx(Dashboard, {}) })
      }
    ),
    /* @__PURE__ */ jsx(
      Route,
      {
        path: "/business/orders",
        element: /* @__PURE__ */ jsx(AppShell, { children: /* @__PURE__ */ jsx(Orders, {}) })
      }
    ),
    /* @__PURE__ */ jsx(
      Route,
      {
        path: "/business/customers",
        element: /* @__PURE__ */ jsx(AppShell, { children: /* @__PURE__ */ jsx(Customers, {}) })
      }
    ),
    /* @__PURE__ */ jsx(
      Route,
      {
        path: "/business/staff",
        element: /* @__PURE__ */ jsx(AppShell, { children: /* @__PURE__ */ jsx(Staff, {}) })
      }
    ),
    /* @__PURE__ */ jsx(
      Route,
      {
        path: "/business/revenue",
        element: /* @__PURE__ */ jsx(AppShell, { children: /* @__PURE__ */ jsx(Revenue, {}) })
      }
    ),
    /* @__PURE__ */ jsx(
      Route,
      {
        path: "/business/calendar",
        element: /* @__PURE__ */ jsx(AppShell, { children: /* @__PURE__ */ jsx(BusinessCalendar, {}) })
      }
    ),
    /* @__PURE__ */ jsx(
      Route,
      {
        path: "/business/profile",
        element: /* @__PURE__ */ jsx(AppShell, { children: /* @__PURE__ */ jsx(BusinessProfile, {}) })
      }
    ),
    /* @__PURE__ */ jsx(
      Route,
      {
        path: "/business/settings",
        element: /* @__PURE__ */ jsx(AppShell, { children: /* @__PURE__ */ jsx(BusinessSettings, {}) })
      }
    ),
    /* @__PURE__ */ jsx(Route, { path: "*", element: /* @__PURE__ */ jsx(Navigate, { to: "/", replace: true }) })
  ] });
}
const LUH_APP_BASE = "/luh-style/app";
const LUH_PUBLIC_BASE = "/luh-style";
function LuhStyleCatchAll() {
  const location = useLocation();
  const isClient = typeof window !== "undefined";
  if (!location.pathname.startsWith(LUH_APP_BASE)) {
    const legacyPath = location.pathname.replace(new RegExp(`^${LUH_PUBLIC_BASE}/?`), "").replace(/^\/+/, "");
    return /* @__PURE__ */ jsx(Navigate$1, { to: "/luh-style/$", params: {
      _splat: legacyPath ? `app/${legacyPath}` : "app"
    }, replace: true });
  }
  if (!isClient) {
    return /* @__PURE__ */ jsx(MemoryRouter, { basename: LUH_APP_BASE, initialEntries: [location.pathname], children: /* @__PURE__ */ jsx(App, {}) });
  }
  return /* @__PURE__ */ jsx(BrowserRouter, { basename: LUH_APP_BASE, children: /* @__PURE__ */ jsx(App, {}) });
}
export {
  LuhStyleCatchAll as component
};
