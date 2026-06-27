export interface Store {
  id: string;
  name: string;
  category: "Luxury Fashion" | "Premium Retail" | "Beauty & Wellness" | "Electronics" | "Books & Gifts";
  level: "Floor 1 (Luxury Row)" | "Floor 2 (Premium Avenue)" | "Floor 3 (High Tech & Kids)";
  logoChar: string;
  accentColor: string;
  description: string;
  hours: string;
  featured: boolean;
  contact: string;
}

export interface Restaurant {
  id: string;
  name: string;
  cuisine: string;
  type: "Fine Dining" | "The Food Plaza" | "Artisanal Cafe";
  rating: number;
  level: "Floor 3 (Culinary Deck)" | "Floor 1 (Grand Cafe Lobby)";
  description: string;
  featuredItem: string;
  image: string;
}

export interface Movie {
  id: string;
  title: string;
  genre: string;
  language: string;
  duration: string;
  rating: string;
  poster: string;
  showtimes: string[];
  screenType: "Insignia VIP" | "Laser 4K Dolby" | "Recliner Comfort";
}

export interface MallEvent {
  id: string;
  title: string;
  date: string;
  category: "Curated Fashion" | "Local Artisanal" | "Musical Galas" | "Festive Seasons";
  description: string;
  image: string;
  badge: string;
}

export interface MallOffer {
  id: string;
  brand: string;
  discount: string;
  description: string;
  code: string;
  expiry: string;
  vipOnly?: boolean;
}

export interface VisitorReview {
  id: string;
  visitorName: string;
  rating: number;
  date: string;
  comment: string;
  sentiment: "positive" | "highly-satisfied";
}

export interface LiveMetrics {
  activeVisitors: number;
  capacityPct: number;
  ambientTemp: string;
  airQualityIndex: number;
  greenEnergyUsage: string;
  parking: {
    [key: string]: { occupied: number; total: number };
  };
  cinemaOccupancy: string;
  todaysGrossSales: string;
}
