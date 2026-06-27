import { Store, Restaurant, Movie, MallEvent, MallOffer, VisitorReview } from "./types";

export const STORES_DATA: Store[] = [
  {
    id: "s1",
    name: "Louis Vuitton",
    category: "Luxury Fashion",
    level: "Floor 1 (Luxury Row)",
    logoChar: "LV",
    accentColor: "from-amber-500 to-yellow-600",
    description: "World-class trunkmaking, leather goods, and high-concept luxury fashion designed for true connoisseurs.",
    hours: "10:00 AM - 10:00 PM",
    featured: true,
    contact: "+91 621 480 1101"
  },
  {
    id: "s2",
    name: "Zara",
    category: "Luxury Fashion",
    level: "Floor 1 (Luxury Row)",
    logoChar: "Z",
    accentColor: "from-zinc-400 to-zinc-600",
    description: "Cutting-edge international fashion trends for men, women, and kids with premium curated seasonal drops.",
    hours: "10:00 AM - 10:00 PM",
    featured: true,
    contact: "+91 621 480 1102"
  },
  {
    id: "s3",
    name: "Prada",
    category: "Luxury Fashion",
    level: "Floor 1 (Luxury Row)",
    logoChar: "P",
    accentColor: "from-slate-700 to-black",
    description: "Avant-garde luxury Italian design, ready-to-wear, leather footwear, and sophisticated designer accessories.",
    hours: "10:00 AM - 10:00 PM",
    featured: true,
    contact: "+91 621 480 1103"
  },
  {
    id: "s4",
    name: "Sabyasachi",
    category: "Luxury Fashion",
    level: "Floor 1 (Luxury Row)",
    logoChar: "S",
    accentColor: "from-yellow-600 to-amber-800",
    description: "Elite Indian bridal couture, heirloom jewelry, and masterfully embroidered traditional masterpieces.",
    hours: "11:00 AM - 09:30 PM",
    featured: true,
    contact: "+91 621 480 1104"
  },
  {
    id: "s5",
    name: "Armani Exchange",
    category: "Luxury Fashion",
    level: "Floor 1 (Luxury Row)",
    logoChar: "AX",
    accentColor: "from-slate-600 to-zinc-900",
    description: "Premium casual and streetwear collections redefining youth culture and designer everyday wear.",
    hours: "10:00 AM - 10:00 PM",
    featured: false,
    contact: "+91 621 480 1105"
  },
  {
    id: "s6",
    name: "H&M",
    category: "Premium Retail",
    level: "Floor 2 (Premium Avenue)",
    logoChar: "HM",
    accentColor: "from-red-500 to-red-700",
    description: "Accessible, high-quality, sustainable fashion and style inspiration for everyone, everywhere.",
    hours: "10:00 AM - 10:00 PM",
    featured: false,
    contact: "+91 621 480 1106"
  },
  {
    id: "s7",
    name: "Marks & Spencer",
    category: "Premium Retail",
    level: "Floor 2 (Premium Avenue)",
    logoChar: "MS",
    accentColor: "from-emerald-600 to-teal-800",
    description: "Renowned British retailer offering premium fabrics, modern clothing lines, and a high-end food hall.",
    hours: "10:00 AM - 10:00 PM",
    featured: false,
    contact: "+91 621 480 1107"
  },
  {
    id: "s8",
    name: "Fabindia",
    category: "Premium Retail",
    level: "Floor 2 (Premium Avenue)",
    logoChar: "F",
    accentColor: "from-rose-700 to-amber-900",
    description: "Traditional Indian handloom fabrics, ethnic wear, organic body cosmetics, and luxury home furnishings.",
    hours: "10:00 AM - 10:00 PM",
    featured: false,
    contact: "+91 621 480 1108"
  },
  {
    id: "s9",
    name: "Sephora",
    category: "Beauty & Wellness",
    level: "Floor 2 (Premium Avenue)",
    logoChar: "S+",
    accentColor: "from-pink-500 to-rose-600",
    description: "The supreme cosmetics, skincare, high-concept fragrance, and beauty advisory experience.",
    hours: "10:00 AM - 10:00 PM",
    featured: true,
    contact: "+91 621 480 1109"
  },
  {
    id: "s10",
    name: "Forest Essentials",
    category: "Beauty & Wellness",
    level: "Floor 2 (Premium Avenue)",
    logoChar: "FE",
    accentColor: "from-amber-400 to-orange-500",
    description: "Luxurious, pure, organic Ayurvedic beauty and skincare recipes prepared with natural mountain botanicals.",
    hours: "10:00 AM - 09:30 PM",
    featured: false,
    contact: "+91 621 480 1110"
  },
  {
    id: "s11",
    name: "Apple Store (Unicorn)",
    category: "Electronics",
    level: "Floor 3 (High Tech & Kids)",
    logoChar: "",
    accentColor: "from-neutral-200 to-zinc-500",
    description: "Official premium reseller for iPhones, iPads, MacBooks, Apple Watches, and bespoke product setup services.",
    hours: "10:00 AM - 10:00 PM",
    featured: true,
    contact: "+91 621 480 1111"
  },
  {
    id: "s12",
    name: "Bose Experience Center",
    category: "Electronics",
    level: "Floor 3 (High Tech & Kids)",
    logoChar: "B",
    accentColor: "from-blue-600 to-slate-900",
    description: "Acoustic perfection. Audition world-class noise-cancelling headphones, high-end soundbars, and home theaters.",
    hours: "10:00 AM - 10:00 PM",
    featured: false,
    contact: "+91 621 480 1112"
  }
];

export const RESTAURANTS_DATA: Restaurant[] = [
  {
    id: "r1",
    name: "Golden Leaf Royale",
    cuisine: "Indian Royal & Mughlai",
    type: "Fine Dining",
    rating: 4.9,
    level: "Floor 3 (Culinary Deck)",
    description: "Savor the rich culinary heritage of Indian royalty under shimmering gold chandeliers. Authentic tandoori and artisanal biryanis.",
    featuredItem: "Royal Awadhi Galouti Kebab",
    image: "https://images.unsplash.com/photo-1585938338392-50a59970d2ee?auto=format&fit=crop&q=80&w=600"
  },
  {
    id: "r2",
    name: "Sakura Pavilion",
    cuisine: "Japanese, Sushi & Teppanyaki",
    type: "Fine Dining",
    rating: 4.8,
    level: "Floor 3 (Culinary Deck)",
    description: "A serene minimalist sanctuary serving authentic hand-rolled maki, pristine sashimi, and a live dramatic Teppanyaki grill.",
    featuredItem: "Signature Truffle Edamame Gyoza",
    image: "https://images.unsplash.com/photo-1579871494447-9811cf80d66c?auto=format&fit=crop&q=80&w=600"
  },
  {
    id: "r3",
    name: "L'Opera Luxury Café",
    cuisine: "French Patisserie & Specialty Coffee",
    type: "Artisanal Cafe",
    rating: 4.7,
    level: "Floor 1 (Grand Cafe Lobby)",
    description: "Charming Parisian bistro in the grand atrium. Enjoy fresh butter croissants, delicate colorful macarons, and single-origin pour-overs.",
    featuredItem: "Royal Raspberry Rose Macaron",
    image: "https://images.unsplash.com/photo-1554118811-1e0d58224f24?auto=format&fit=crop&q=80&w=600"
  },
  {
    id: "r4",
    name: "The Tasting Room",
    cuisine: "Artisanal Italian & Woodfire Pizza",
    type: "Fine Dining",
    rating: 4.8,
    level: "Floor 3 (Culinary Deck)",
    description: "Rustic Tuscan interior with stone hearths. Savor hand-stretched Napoletana pizzas, fresh handmade tortellini, and seasonal burrata salads.",
    featuredItem: "Burrata & Prosciutto Woodfire Pizza",
    image: "https://images.unsplash.com/photo-1513104890138-7c749659a591?auto=format&fit=crop&q=80&w=600"
  },
  {
    id: "r5",
    name: "Biryani Blues",
    cuisine: "Hyderabadi Biryani",
    type: "The Food Plaza",
    rating: 4.5,
    level: "Floor 3 (Culinary Deck)",
    description: "Authentic, robust Hyderabadi dum biryani cooked slow in heavy clay handis for that rich traditional spice profile.",
    featuredItem: "Kachhi Gosht Dum Biryani",
    image: "https://images.unsplash.com/photo-1633945274405-b6c8069047b0?auto=format&fit=crop&q=80&w=600"
  },
  {
    id: "r6",
    name: "KFC & Taco Bell Combo",
    cuisine: "Crispy Chicken & Mexican Fast Food",
    type: "The Food Plaza",
    rating: 4.4,
    level: "Floor 3 (Culinary Deck)",
    description: "Quick, hot, satisfying. Legendary southern fried chicken together with fire-grilled chalupas and cheesy quesadillas.",
    featuredItem: "Zinger Crunch Burger Box",
    image: "https://images.unsplash.com/photo-1513639776629-7b61b0ac49cb?auto=format&fit=crop&q=80&w=600"
  }
];

export const MOVIES_DATA: Movie[] = [
  {
    id: "m1",
    title: "Avatar: The Way of Water (Re-Release)",
    genre: "Sci-Fi / Adventure",
    language: "English (3D Dolby Atmos)",
    duration: "3h 12m",
    rating: "UA",
    poster: "https://images.unsplash.com/photo-1536440136628-849c177e76a1?auto=format&fit=crop&q=80&w=400",
    showtimes: ["11:30 AM", "03:15 PM", "07:00 PM", "10:30 PM"],
    screenType: "Insignia VIP"
  },
  {
    id: "m2",
    title: "Kalki 2898 AD - Part 1",
    genre: "Epic Sci-Fi / Mythology",
    language: "Hindi (Laser 4K)",
    duration: "3h 01m",
    rating: "UA",
    poster: "https://images.unsplash.com/photo-1440404653325-ab127d49abc1?auto=format&fit=crop&q=80&w=400",
    showtimes: ["10:00 AM", "01:30 PM", "05:00 PM", "08:30 PM", "11:45 PM"],
    screenType: "Laser 4K Dolby"
  },
  {
    id: "m3",
    title: "Jawan: Director's Cut",
    genre: "High-Octane Action Thriller",
    language: "Hindi (ATMOS Surround)",
    duration: "2h 45m",
    rating: "UA",
    poster: "https://images.unsplash.com/photo-1489599849927-2ee91cede3ba?auto=format&fit=crop&q=80&w=400",
    showtimes: ["12:45 PM", "04:15 PM", "07:45 PM", "11:15 PM"],
    screenType: "Recliner Comfort"
  }
];

export const EVENTS_DATA: MallEvent[] = [
  {
    id: "e1",
    title: "Luxury Summer Soirée",
    date: "July 1 - July 15, 2026",
    category: "Curated Fashion",
    description: "Step into the grand atrium for our premier Summer Runway. Experience private boutique trunks, bespoke personal stylists, and champagne-themed mocktail receptions.",
    image: "https://images.unsplash.com/photo-1490481651871-ab68de25d43d?auto=format&fit=crop&q=80&w=600",
    badge: "Exclusive Event"
  },
  {
    id: "e2",
    title: "Bihar Artisanal Expo",
    date: "August 10 - August 15, 2026",
    category: "Local Artisanal",
    description: "Symphony of local crafts. Presenting Bihar's traditional handlooms, Madhubani canvas paintings, and stone sculptures curated into world-class modern fashion silhouettes.",
    image: "https://images.unsplash.com/photo-1513519245088-0e12902e5a38?auto=format&fit=crop&q=80&w=600",
    badge: "Cultural Celebration"
  },
  {
    id: "e3",
    title: "Strings & Sparkles Symphony",
    date: "Every Saturday Evening",
    category: "Musical Galas",
    description: "Allow classical orchestral harmonies to fill the air. Featuring professional violinists, ambient cellos, and acoustic grand pianos playing timeless luxury themes.",
    image: "https://images.unsplash.com/photo-1465847899084-d164df4dedc6?auto=format&fit=crop&q=80&w=600",
    badge: "Live Music"
  }
];

export const OFFERS_DATA: MallOffer[] = [
  {
    id: "o1",
    brand: "Louis Vuitton",
    discount: "VIP Lounge Access & Styling",
    description: "Receive complimentary private salon consultation and direct suite luggage delivery with purchases over ₹5,00,000.",
    code: "LVAURA15",
    expiry: "July 31, 2026",
    vipOnly: true
  },
  {
    id: "o2",
    brand: "Apple (Unicorn)",
    discount: "Flat ₹5,000 Instant Cashback",
    description: "Enjoy instant cashbacks and up to 24 months of zero-cost EMIs with Aura Premium Co-branded bank cards.",
    code: "UNIAURA5K",
    expiry: "July 15, 2026"
  },
  {
    id: "o3",
    brand: "Inox Insignia",
    discount: "Complimentary Culinary Platter",
    description: "Book any Insignia Couple Recliner and receive a complimentary French macaron platter from L'Opera Café.",
    code: "INSIGNIAOPERA",
    expiry: "August 31, 2026",
    vipOnly: true
  },
  {
    id: "o4",
    brand: "Sephora",
    discount: "Curated Beauty Box Free",
    description: "Shop for cosmetics over ₹12,000 and receive Sephora's elite selection of premium toner and serum miniatures.",
    code: "SEPHORALUXE",
    expiry: "July 20, 2026"
  }
];

export const REVIEWS_DATA: VisitorReview[] = [
  {
    id: "v1",
    visitorName: "Rajeev K. Ranjan",
    rating: 5,
    date: "2 days ago",
    comment: "This mall is on par with luxury developments in Dubai and Bangalore! Sabyasachi and Inox Insignia have brought world-class standards right to Muzaffarpur.",
    sentiment: "highly-satisfied"
  },
  {
    id: "v2",
    visitorName: "Dr. Ananya Mishra",
    rating: 5,
    date: "1 week ago",
    comment: "Outstanding level of cleanliness, accessible priority elevators, and a wonderfully serene VIP lounge. The food court offers gorgeous views of the central courtyard.",
    sentiment: "positive"
  },
  {
    id: "v3",
    visitorName: "Siddharth Verma",
    rating: 5,
    date: "2 weeks ago",
    comment: "Highly recommend the valet parking service at the portico. It was super fast, and the EV chargers are extremely convenient! Exceptional architecture.",
    sentiment: "highly-satisfied"
  }
];
