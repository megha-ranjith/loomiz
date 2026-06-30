const img = (id) => `https://images.unsplash.com/${id}?auto=format&fit=crop&w=1200&q=85`;
const profile = {
  id: "user-luh",
  name: "Luh Ananya",
  handle: "@luhananya",
  avatar: img("photo-1494790108377-be9c29b29330"),
  location: "Bangalore, India",
  bio: "Curating refined occasionwear, boutique discoveries, and handcrafted design notes.",
  website: "www.luhstyle.studio",
  email: "hello@luhstyle.studio",
  category: "Women's Ethnic Wear",
  socialLinks: ["instagram.com/luhstyle", "pinterest.com/luhstyle"],
  isAuthenticated: true,
  stats: { posts: 128, followers: "48K", following: 112, saves: "1.2M" }
};
const businessProfile = {
  name: "Luh Atelier",
  tagline: "The premium fashion operating system for curated boutiques.",
  description: "TailorPro unites boutique operations and customer experiences through a single luxurious workspace for orders, appointments, and style discovery.",
  address: "1A, Brigade Road, Bangalore",
  phone: "+91 98765 43210",
  email: "hello@luhatelier.studio",
  website: "www.luhatelier.studio",
  socialLinks: ["instagram.com/luhatelier", "linkedin.com/company/luhatelier"]
};
const businessSettings = {
  taxId: "GSTIN 29AABCU9603R1ZV",
  businessEmail: "accounts@luhatelier.studio",
  phone: "+91 98765 43210",
  currency: "INR",
  timezone: "Asia/Kolkata",
  notifications: true
};
const reviews = [
  {
    id: "r1",
    author: "Meera Nair",
    rating: 5,
    body: "The fitting was precise and the finish felt boutique-grade.",
    createdAt: new Date(Date.now() - 5 * 864e5).toISOString()
  },
  {
    id: "r2",
    author: "Rhea Kapoor",
    rating: 5,
    body: "They translated my saved inspiration into a wearable festive outfit.",
    createdAt: new Date(Date.now() - 12 * 864e5).toISOString()
  },
  {
    id: "r3",
    author: "Anika Rao",
    rating: 4,
    body: "Clear consultation, beautiful fabric options, and timely delivery.",
    createdAt: new Date(Date.now() - 18 * 864e5).toISOString()
  }
];
const designers = [
  {
    id: "label-ananya",
    name: "Label Ananya",
    handle: "@labelananya",
    avatar: img("photo-1496747611176-843222e1e57c"),
    cover: img("photo-1610030469983-98e550d6193c"),
    location: "Koramangala, Bangalore",
    area: "Koramangala",
    distanceKm: 2.1,
    specialty: "Elevated ethnic wear and hand-embroidered bridal lehengas",
    followers: "48K",
    rating: 4.9,
    reviewCount: 325,
    verified: true,
    phone: "+91 98765 43210",
    email: "hello@labelananya.in",
    hours: "10:00 AM - 8:00 PM",
    services: [
      "Custom Stitching",
      "Kurti Specialist",
      "Bridal Lehenga",
      "Embroidery",
      "Alterations"
    ],
    collections: [
      {
        id: "c1",
        title: "Champagne Bridal",
        description: "Soft gold ceremony lehengas with heirloom handwork.",
        image: img("photo-1610030469983-98e550d6193c"),
        priceFrom: 18500,
        tags: ["bridal", "lehenga", "zari"]
      },
      {
        id: "c2",
        title: "Kurthi Atelier",
        description: "Tailored festive kurthis with premium lining.",
        image: img("photo-1603252109303-2751441dd157"),
        priceFrom: 4200,
        tags: ["kurthi", "custom stitching"]
      }
    ],
    reviews,
    coordinates: { lat: 12.9352, lng: 77.6245 },
    priceRange: "Rs 4,200 - Rs 48,000",
    turnaround: "7-21 days",
    womenOwned: true,
    codAvailable: true,
    portfolio: [
      img("photo-1610030469983-98e550d6193c"),
      img("photo-1612336307429-8a898d10e223"),
      img("photo-1594736797933-d0501ba2fe65")
    ]
  },
  {
    id: "silk-room",
    name: "The Silk Room",
    handle: "@thesilkroom",
    avatar: img("photo-1524504388940-b1c1722653e1"),
    cover: img("photo-1622122201714-77da0ca8e5d2"),
    location: "Jayanagar, Bangalore",
    area: "Jayanagar",
    distanceKm: 3.4,
    specialty: "Sarees, drapes, and occasion styling",
    followers: "56.4K",
    rating: 4.8,
    reviewCount: 189,
    verified: true,
    phone: "+91 98876 54321",
    email: "care@thesilkroom.in",
    hours: "10:30 AM - 8:30 PM",
    services: [
      "Custom Stitching",
      "Saree Blouses",
      "Drape Styling",
      "Premium Fabrics",
      "Wedding Consultation"
    ],
    collections: [
      {
        id: "c3",
        title: "Pastel Saree Edit",
        description: "Quiet luxury sarees and stitched blouses.",
        image: img("photo-1622122201714-77da0ca8e5d2"),
        priceFrom: 6200,
        tags: ["saree", "pastel", "blouse"]
      },
      {
        id: "c4",
        title: "Antique Zari",
        description: "Traditional zari borders with modern silhouettes.",
        image: img("photo-1591369822096-ffd140ec948f"),
        priceFrom: 7600,
        tags: ["zari", "occasionwear"]
      }
    ],
    reviews,
    coordinates: { lat: 12.925, lng: 77.5938 },
    priceRange: "Rs 3,800 - Rs 32,000",
    turnaround: "5-14 days",
    womenOwned: true,
    codAvailable: false,
    portfolio: [
      img("photo-1622122201714-77da0ca8e5d2"),
      img("photo-1591369822096-ffd140ec948f"),
      img("photo-1609357605129-26f69add5d6e")
    ]
  },
  {
    id: "vaani",
    name: "Vaani Boutique",
    handle: "@vaaniboutique",
    avatar: img("photo-1534528741775-53994a69daeb"),
    cover: img("photo-1603252109303-2751441dd157"),
    location: "Banashankari, Bangalore",
    area: "Banashankari",
    distanceKm: 4.2,
    specialty: "Festive kurtis and made-to-measure sets",
    followers: "22K",
    rating: 4.7,
    reviewCount: 256,
    verified: true,
    phone: "+91 98450 11223",
    email: "info@vaaniboutique.in",
    hours: "11:00 AM - 8:00 PM",
    services: [
      "Custom Stitching",
      "Kurthi Specialist",
      "Office Wear",
      "Festive Sets",
      "Bespoke Tailoring"
    ],
    collections: [
      {
        id: "c5",
        title: "Golden Kurthi Studio",
        description: "Daily-to-festive kurthis stitched to your measurements.",
        image: img("photo-1603252109303-2751441dd157"),
        priceFrom: 2800,
        tags: ["kurthi", "festive", "cotton silk"]
      },
      {
        id: "c6",
        title: "Reception Glow",
        description: "Soft gold anarkalis and partywear sets.",
        image: img("photo-1509631179647-0177331693ae"),
        priceFrom: 9800,
        tags: ["anarkali", "partywear"]
      }
    ],
    reviews,
    coordinates: { lat: 12.9255, lng: 77.5468 },
    priceRange: "Rs 2,800 - Rs 24,000",
    turnaround: "4-12 days",
    womenOwned: false,
    codAvailable: true,
    portfolio: [
      img("photo-1603252109303-2751441dd157"),
      img("photo-1509631179647-0177331693ae"),
      img("photo-1617922001439-4a2e6562f328")
    ]
  },
  {
    id: "thread-tales",
    name: "Thread & Tales",
    handle: "@threadtales",
    avatar: img("photo-1502823403499-6ccfcf4fb453"),
    cover: img("photo-1502716119720-b23a93e5fe1b"),
    location: "Indiranagar, Bangalore",
    area: "Indiranagar",
    distanceKm: 5.3,
    specialty: "Minimal ivory gowns and resort edits",
    followers: "31K",
    rating: 4.8,
    reviewCount: 208,
    verified: false,
    phone: "+91 97311 77890",
    email: "hello@threadtales.in",
    hours: "10:00 AM - 7:30 PM",
    services: [
      "Custom Stitching",
      "Gowns",
      "Resort Wear",
      "Design Consultation",
      "Express Alterations"
    ],
    collections: [
      {
        id: "c7",
        title: "Ivory Lookbook",
        description: "Minimal gowns and tonal embroidery.",
        image: img("photo-1502716119720-b23a93e5fe1b"),
        priceFrom: 7200,
        tags: ["gown", "minimal"]
      },
      {
        id: "c8",
        title: "Soft Occasion Sets",
        description: "Modern ethnic coordinates for intimate functions.",
        image: img("photo-1483985988355-763728e1935b"),
        priceFrom: 5400,
        tags: ["co-ord", "occasionwear"]
      }
    ],
    reviews,
    coordinates: { lat: 12.9784, lng: 77.6408 },
    priceRange: "Rs 5,400 - Rs 28,000",
    turnaround: "6-16 days",
    womenOwned: true,
    codAvailable: true,
    portfolio: [
      img("photo-1502716119720-b23a93e5fe1b"),
      img("photo-1483985988355-763728e1935b"),
      img("photo-1529139574466-a303027c1d8b")
    ]
  },
  {
    id: "stitch-sage",
    name: "Stitch & Sage",
    handle: "@stitchsage",
    avatar: img("photo-1517841905240-472988babdf9"),
    cover: img("photo-1512436991641-6745cdb1723f"),
    location: "Whitefield, Bangalore",
    area: "Whitefield",
    distanceKm: 7.6,
    specialty: "Textile details and handwork",
    followers: "19K",
    rating: 4.6,
    reviewCount: 143,
    verified: true,
    phone: "+91 96112 33445",
    email: "connect@stitchandsage.com",
    hours: "11:00 AM - 8:00 PM",
    services: [
      "Custom Stitching",
      "Embroidery",
      "Handblock Prints",
      "Fabric Sourcing",
      "Kurti Specialist"
    ],
    collections: [
      {
        id: "c9",
        title: "Handwork Details",
        description: "Embroidery-led inspiration translated into tailored pieces.",
        image: img("photo-1512436991641-6745cdb1723f"),
        priceFrom: 3600,
        tags: ["embroidery", "handwork"]
      },
      {
        id: "c10",
        title: "Workwear Kurtis",
        description: "Clean office kurtis with polished finishing.",
        image: img("photo-1485462537746-965f33f7f6a7"),
        priceFrom: 2400,
        tags: ["kurthi", "office wear"]
      }
    ],
    reviews,
    coordinates: { lat: 12.9698, lng: 77.75 },
    priceRange: "Rs 2,400 - Rs 18,000",
    turnaround: "5-10 days",
    womenOwned: false,
    codAvailable: true,
    portfolio: [
      img("photo-1512436991641-6745cdb1723f"),
      img("photo-1515886657613-9f3515b0c78f"),
      img("photo-1485462537746-965f33f7f6a7")
    ]
  }
];
const postSeed = [
  [
    "p1",
    "Timeless Champagne Lehenga",
    "label-ananya",
    "Bridal",
    "photo-1610030469983-98e550d6193c",
    "post"
  ],
  [
    "p2",
    "Pastel Blue Garden Anarkali",
    "silk-room",
    "Pastel",
    "photo-1622122201714-77da0ca8e5d2",
    "post"
  ],
  [
    "p3",
    "Golden Kurti for Festive Brunch",
    "vaani",
    "Kurtis",
    "photo-1603252109303-2751441dd157",
    "reel"
  ],
  [
    "p4",
    "Ivory Windowlight Gown",
    "thread-tales",
    "Gowns",
    "photo-1502716119720-b23a93e5fe1b",
    "lookbook"
  ],
  [
    "p5",
    "Handwork Detail in Rose Gold",
    "stitch-sage",
    "Minimal",
    "photo-1512436991641-6745cdb1723f",
    "reel"
  ],
  [
    "p6",
    "Saree Drape with Antique Zari",
    "silk-room",
    "Sarees",
    "photo-1591369822096-ffd140ec948f",
    "post"
  ],
  [
    "p7",
    "Bridal Back Detail Inspiration",
    "label-ananya",
    "Lehengas",
    "photo-1612336307429-8a898d10e223",
    "reel"
  ],
  [
    "p8",
    "Soft Gold Reception Edit",
    "vaani",
    "Festive",
    "photo-1509631179647-0177331693ae",
    "lookbook"
  ],
  [
    "p9",
    "Minimal Embroidered Co-ord",
    "thread-tales",
    "Outfits",
    "photo-1483985988355-763728e1935b",
    "post"
  ],
  [
    "p10",
    "Pearl Beadwork Closeup",
    "stitch-sage",
    "Bridal",
    "photo-1515886657613-9f3515b0c78f",
    "post"
  ]
];
const posts = postSeed.map(
  ([id, title, boutiqueId, category, imageId, type], index) => ({
    id,
    title,
    boutiqueId,
    image: img(imageId),
    location: designers.find((designer) => designer.id === boutiqueId)?.location ?? "Bangalore, India",
    category,
    tags: [
      category,
      "handcrafted",
      "occasionwear",
      index % 2 ? "new arrival" : "editor pick"
    ],
    type,
    likes: 840 + index * 221,
    saves: 520 + index * 173,
    comments: 18 + index * 7,
    createdAt: new Date(Date.now() - (index + 2) * 36e5).toISOString(),
    description: "Refined construction, thoughtful details, and boutique-ready tailoring notes for your next occasion."
  })
);
const boards = [
  {
    id: "b1",
    name: "Bridal Inspo",
    description: "Ceremony looks, veils, and heirloom handwork.",
    coverPostIds: ["p1", "p7", "p10"],
    postIds: ["p1", "p7", "p10"],
    updatedAt: (/* @__PURE__ */ new Date()).toISOString()
  },
  {
    id: "b2",
    name: "Pastel Perfection",
    description: "Soft palettes for day events.",
    coverPostIds: ["p2", "p6"],
    postIds: ["p2", "p6"],
    updatedAt: (/* @__PURE__ */ new Date()).toISOString()
  },
  {
    id: "b3",
    name: "Festive Looks",
    description: "Gold-toned outfits for family gatherings.",
    coverPostIds: ["p3", "p8"],
    postIds: ["p3", "p8"],
    updatedAt: (/* @__PURE__ */ new Date()).toISOString()
  }
];
const messageThreads = [
  {
    id: "t1",
    participantId: "label-ananya",
    unread: 2,
    messages: [
      {
        id: "m1",
        senderId: "label-ananya",
        body: "Loved your bridal board. Would you like detail shots for the champagne lehenga?",
        createdAt: new Date(Date.now() - 42e5).toISOString(),
        attachments: [posts[0].image, posts[6].image]
      },
      {
        id: "m2",
        senderId: "user-luh",
        body: "Yes, please. Can you also share the stitching timeline?",
        createdAt: new Date(Date.now() - 3e6).toISOString()
      }
    ]
  },
  {
    id: "t2",
    participantId: "silk-room",
    unread: 0,
    messages: [
      {
        id: "m3",
        senderId: "silk-room",
        body: "The pastel saree edit is ready for preview.",
        createdAt: new Date(Date.now() - 864e5).toISOString()
      }
    ]
  }
];
const notifications = [
  {
    id: "n1",
    type: "like",
    title: "Label Ananya liked your board",
    body: "Bridal Inspo is getting attention from boutiques.",
    createdAt: new Date(Date.now() - 9e5).toISOString(),
    read: false,
    actorId: "label-ananya",
    postId: "p1"
  },
  {
    id: "n2",
    type: "comment",
    title: "The Silk Room commented",
    body: "They suggested an antique zari border pairing.",
    createdAt: new Date(Date.now() - 52e5).toISOString(),
    read: false,
    actorId: "silk-room",
    postId: "p2"
  },
  {
    id: "n3",
    type: "follow",
    title: "Vaani Boutique followed you",
    body: "They are now following your Luh Style profile.",
    createdAt: new Date(Date.now() - 88e5).toISOString(),
    read: true,
    actorId: "vaani"
  },
  {
    id: "n4",
    type: "order",
    title: "Inquiry draft saved",
    body: "Your stitching inquiry can be resumed from Messages.",
    createdAt: new Date(Date.now() - 126e5).toISOString(),
    read: true
  }
];
const highlights = [
  { id: "h1", title: "Bridal", image: posts[0].image },
  { id: "h2", title: "Lehengas", image: posts[6].image },
  { id: "h3", title: "Sarees", image: posts[1].image },
  { id: "h4", title: "Kurtis", image: posts[2].image },
  { id: "h5", title: "Festive", image: posts[7].image }
];
const settings = {
  privateProfile: false,
  allowMessages: true,
  emailAlerts: true,
  pushAlerts: true,
  defaultBoardId: "b1",
  preferredCategories: ["Bridal", "Sarees", "Kurtis"]
};
const customers = [
  {
    id: "user-luh",
    name: "Luh Ananya",
    email: "hello@luhstyle.studio",
    phone: "+91 98765 43210",
    location: "Bangalore, India",
    joinedAt: new Date(Date.now() - 90 * 864e5).toISOString(),
    totalOrders: 14,
    totalSpent: 192e3,
    notes: "Premium client interested in bridal and festive edits."
  },
  {
    id: "customer-2",
    name: "Aarav Sharma",
    email: "aarav.sharma@example.com",
    phone: "+91 99450 11223",
    location: "Jayanagar, Bangalore",
    joinedAt: new Date(Date.now() - 130 * 864e5).toISOString(),
    totalOrders: 10,
    totalSpent: 112500,
    notes: "Prefers minimal handwork for curated occasions."
  },
  {
    id: "customer-3",
    name: "Nisha Patel",
    email: "nisha.patel@example.com",
    phone: "+91 91234 56789",
    location: "Koramangala, Bangalore",
    joinedAt: new Date(Date.now() - 50 * 864e5).toISOString(),
    totalOrders: 6,
    totalSpent: 68e3
  }
];
const staffMembers = [
  {
    id: "staff-1",
    name: "Anjali Rao",
    role: "Lead Tailor",
    contact: "+91 98011 22334",
    email: "anjali@luhatelier.studio",
    workingHours: "10:00 - 7:00",
    attendance: [
      {
        date: new Date(Date.now() - 864e5).toISOString().slice(0, 10),
        status: "present"
      },
      {
        date: new Date(Date.now() - 2 * 864e5).toISOString().slice(0, 10),
        status: "present"
      }
    ],
    sickLeave: 1,
    salary: 28e3,
    paymentStatus: "paid",
    assignedTasks: ["Bridal blouse fittings", "Zari sample review"],
    taskProgress: 95,
    schedule: "Mon - Sat"
  },
  {
    id: "staff-2",
    name: "Deepak Mehta",
    role: "Stitching Specialist",
    contact: "+91 98877 66554",
    email: "deepak@luhatelier.studio",
    workingHours: "11:00 - 8:00",
    attendance: [
      {
        date: new Date(Date.now() - 864e5).toISOString().slice(0, 10),
        status: "present"
      },
      {
        date: new Date(Date.now() - 2 * 864e5).toISOString().slice(0, 10),
        status: "sick"
      }
    ],
    sickLeave: 2,
    salary: 24e3,
    paymentStatus: "pending",
    assignedTasks: ["Kurti set production", "Measurement review"],
    taskProgress: 72,
    schedule: "Tue - Sun"
  },
  {
    id: "staff-3",
    name: "Maya Singh",
    role: "Customer Success",
    contact: "+91 98722 33445",
    email: "maya@luhatelier.studio",
    workingHours: "9:30 - 6:30",
    attendance: [
      {
        date: new Date(Date.now() - 864e5).toISOString().slice(0, 10),
        status: "present"
      },
      {
        date: new Date(Date.now() - 2 * 864e5).toISOString().slice(0, 10),
        status: "present"
      }
    ],
    sickLeave: 0,
    salary: 22e3,
    paymentStatus: "paid",
    assignedTasks: ["Client follow-up", "Appointment planning"],
    taskProgress: 80,
    schedule: "Mon - Fri"
  }
];
const orders = [
  {
    id: "o1",
    customerId: "customer-2",
    boutiqueId: "label-ananya",
    productId: "p1",
    productName: "Champagne Bridal Lehenga",
    orderDate: new Date(Date.now() - 18 * 864e5).toISOString().slice(0, 10),
    deliveryDate: new Date(Date.now() + 4 * 864e5).toISOString().slice(0, 10),
    dueDays: 4,
    status: "pending",
    paymentStatus: "partial",
    assignedStaffId: "staff-1",
    amount: 38500,
    notes: "Confirm embroidery weight and blouse finishing.",
    createdAt: new Date(Date.now() - 18 * 864e5).toISOString()
  },
  {
    id: "o2",
    customerId: "customer-3",
    boutiqueId: "silk-room",
    productId: "p2",
    productName: "Pastel Saree Edit",
    orderDate: new Date(Date.now() - 12 * 864e5).toISOString().slice(0, 10),
    deliveryDate: new Date(Date.now() + 2 * 864e5).toISOString().slice(0, 10),
    dueDays: 2,
    status: "ready",
    paymentStatus: "paid",
    assignedStaffId: "staff-2",
    amount: 15800,
    notes: "Add custom blouse lining as requested.",
    createdAt: new Date(Date.now() - 12 * 864e5).toISOString()
  },
  {
    id: "o3",
    customerId: "user-luh",
    boutiqueId: "vaani",
    productId: "p3",
    productName: "Golden Kurti Stitching",
    orderDate: new Date(Date.now() - 6 * 864e5).toISOString().slice(0, 10),
    deliveryDate: new Date(Date.now() + 8 * 864e5).toISOString().slice(0, 10),
    dueDays: 8,
    status: "pending",
    paymentStatus: "pending",
    assignedStaffId: "staff-2",
    amount: 6200,
    notes: "Use the inspiration silhouette with funnel sleeves.",
    createdAt: new Date(Date.now() - 6 * 864e5).toISOString()
  },
  {
    id: "o4",
    customerId: "customer-2",
    boutiqueId: "stitch-sage",
    productId: "p10",
    productName: "Pearl Beadwork Closeup Piece",
    orderDate: new Date(Date.now() - 22 * 864e5).toISOString().slice(0, 10),
    deliveryDate: new Date(Date.now() - 2 * 864e5).toISOString().slice(0, 10),
    dueDays: -2,
    status: "overdue",
    paymentStatus: "pending",
    assignedStaffId: "staff-1",
    amount: 14200,
    notes: "Confirm final tailoring before dispatch.",
    createdAt: new Date(Date.now() - 22 * 864e5).toISOString()
  }
];
const payments = [
  {
    id: "pmt-1",
    orderId: "o2",
    amount: 15800,
    method: "Card",
    status: "paid",
    date: new Date(Date.now() - 10 * 864e5).toISOString().slice(0, 10),
    reference: "UPI12345"
  },
  {
    id: "pmt-2",
    orderId: "o1",
    amount: 19e3,
    method: "UPI",
    status: "partial",
    date: new Date(Date.now() - 16 * 864e5).toISOString().slice(0, 10),
    reference: "UPI67890"
  }
];
const appointmentBookings = [
  {
    id: "a1",
    boutiqueId: "label-ananya",
    date: new Date(Date.now() + 3 * 864e5).toISOString().slice(0, 10),
    time: "11:30",
    service: "Bridal consultation",
    notes: "Discuss champagne lehenga inspiration and fabric options.",
    status: "confirmed",
    createdAt: new Date(Date.now() - 864e5).toISOString()
  },
  {
    id: "a2",
    boutiqueId: "silk-room",
    date: new Date(Date.now() + 5 * 864e5).toISOString().slice(0, 10),
    time: "14:00",
    service: "Saree blouse fitting",
    notes: "Confirm blouse silhouette and sleeve length.",
    status: "requested",
    createdAt: new Date(Date.now() - 2 * 864e5).toISOString()
  }
];
const stitchingRequests = [
  {
    id: "s1",
    postId: "p3",
    boutiqueId: "vaani",
    service: "Custom kurthi stitching",
    measurements: "Saved profile measurements",
    budget: "Rs 4,000 - Rs 6,000",
    eventDate: new Date(Date.now() + 14 * 864e5).toISOString().slice(0, 10),
    notes: "Use the golden kurti as inspiration with three-quarter sleeves.",
    status: "quoted",
    createdAt: new Date(Date.now() - 2 * 864e5).toISOString()
  }
];
export {
  businessProfile as a,
  businessSettings as b,
  payments as c,
  designers as d,
  staffMembers as e,
  customers as f,
  stitchingRequests as g,
  appointmentBookings as h,
  boards as i,
  profile as j,
  highlights as k,
  messageThreads as m,
  notifications as n,
  orders as o,
  posts as p,
  settings as s
};
