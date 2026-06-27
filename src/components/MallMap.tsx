import React, { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { Map, MapPin, Compass, Info, Phone, Clock } from "lucide-react";
import { STORES_DATA, RESTAURANTS_DATA } from "../data";
import { Store } from "../types";

interface MapZone {
  id: string;
  name: string;
  type: "store" | "restaurant" | "cinema" | "restroom" | "elevator" | "atrium";
  coordinates: string; // SVG polygon points
  labelX: number;
  labelY: number;
  description: string;
}

const FLOOR_1_ZONES: MapZone[] = [
  { id: "s1", name: "Louis Vuitton", type: "store", coordinates: "5,10 40,10 40,35 5,35", labelX: 22, labelY: 22, description: "Bespoke high-end fashion trunks & leather goods." },
  { id: "s3", name: "Prada Boutique", type: "store", coordinates: "45,10 95,10 95,35 45,35", labelX: 70, labelY: 22, description: "Milano avant-garde luxury Italian design." },
  { id: "s2", name: "Zara Grand Row", type: "store", coordinates: "5,45 35,45 35,90 5,90", labelX: 20, labelY: 68, description: "Fast-moving premium global fashion trends." },
  { id: "s4", name: "Sabyasachi", type: "store", coordinates: "65,45 95,45 95,90 65,90", labelX: 80, labelY: 68, description: "Masterpiece heirloom bridal wear and couture." },
  { id: "r3", name: "L'Opera Cafe Lobby", type: "restaurant", coordinates: "40,45 60,45 60,75 40,75", labelX: 50, labelY: 60, description: "Charming Parisian bistro and macarons under the grand sky dome." }
];

const FLOOR_2_ZONES: MapZone[] = [
  { id: "s6", name: "H&M Grand Hall", type: "store", coordinates: "5,10 45,10 45,40 5,40", labelX: 25, labelY: 25, description: "Sustainable casual clothing & essentials." },
  { id: "s7", name: "Marks & Spencer", type: "store", coordinates: "55,10 95,10 95,40 55,40", labelX: 75, labelY: 25, description: "British style, premium fabrics, and activewear." },
  { id: "s9", name: "Sephora Luxe", type: "store", coordinates: "5,50 35,50 35,90 5,90", labelX: 20, labelY: 70, description: "World-class beauty advisory & fragrances." },
  { id: "s8", name: "Fabindia Traditional", type: "store", coordinates: "40,50 70,50 70,90 40,90", labelX: 55, labelY: 70, description: "Handcrafted Indian handloom and home crafts." },
  { id: "s10", name: "Forest Essentials", type: "store", coordinates: "75,50 95,50 95,90 75,90", labelX: 85, labelY: 70, description: "Luxury Ayurvedic organic luxury wellness recipe." }
];

const FLOOR_3_ZONES: MapZone[] = [
  { id: "s11", name: "Apple Store (Unicorn)", type: "store", coordinates: "5,10 35,10 35,45 5,45", labelX: 20, labelY: 28, description: "Premium devices, technical setup & support bars." },
  { id: "s12", name: "Bose Experience Center", type: "store", coordinates: "40,10 60,10 60,45 40,45", labelX: 50, labelY: 28, description: "Immersive acoustics and pristine home audios." },
  { id: "r1", name: "Golden Leaf Royale", type: "restaurant", coordinates: "65,10 95,10 95,45 65,45", labelX: 80, labelY: 28, description: "Royal Awadhi kebabs and gold-star dining." },
  { id: "m1", name: "Inox Insignia Cinema", type: "cinema", coordinates: "5,55 55,55 55,92 5,92", labelX: 30, labelY: 74, description: "6-Screen VIP luxury multiplex theater." },
  { id: "r2", name: "Sakura Pavilion", type: "restaurant", coordinates: "60,55 95,55 95,92 60,92", labelX: 78, labelY: 74, description: "Minimalist sushi bar and dramatic teppanyaki." }
];

export default function MallMap() {
  const [selectedFloor, setSelectedFloor] = useState<1 | 2 | 3>(1);
  const [hoveredZone, setHoveredZone] = useState<MapZone | null>(null);
  const [selectedZone, setSelectedZone] = useState<MapZone | null>(FLOOR_1_ZONES[0]);

  const activeZones =
    selectedFloor === 1
      ? FLOOR_1_ZONES
      : selectedFloor === 2
      ? FLOOR_2_ZONES
      : FLOOR_3_ZONES;

  // Find corresponding detail from static store dataset
  const getSelectedBoutiqueDetail = () => {
    if (!selectedZone) return null;
    const store = STORES_DATA.find((s) => s.id === selectedZone.id);
    if (store) return { ...store, type: "Retailer" };

    const restaurant = RESTAURANTS_DATA.find((r) => r.id === selectedZone.id);
    if (restaurant) {
      return {
        id: restaurant.id,
        name: restaurant.name,
        category: restaurant.cuisine as any,
        level: restaurant.level as any,
        logoChar: restaurant.name[0],
        accentColor: "from-amber-600 to-amber-800",
        description: restaurant.description,
        hours: "11:00 AM - 11:00 PM",
        featured: true,
        contact: "+91 621 480 9900",
        type: "Culinary"
      };
    }

    if (selectedZone.id === "m1") {
      return {
        id: "m1",
        name: "Aura Inox Insignia Cinema",
        category: "Entertainment" as any,
        level: "Floor 3 (High Tech & Dining)" as any,
        logoChar: "🍿",
        accentColor: "from-purple-600 to-indigo-900",
        description: "6 Ultra-luxury private auditoriums with recliner leather seats, gourmet menus, and personal butler buttons.",
        hours: "10:00 AM - 01:00 AM",
        featured: true,
        contact: "+91 621 480 8822",
        type: "Cineplex"
      };
    }

    return null;
  };

  const details = getSelectedBoutiqueDetail();

  return (
    <div className="space-y-6" id="interactive-mall-map-section">
      {/* Floor navigation tab bar */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 p-4 rounded-xl bg-zinc-900/50 border border-zinc-800/80">
        <div className="flex items-center space-x-3">
          <Map className="w-5 h-5 text-luxury-gold" />
          <h3 className="font-display font-medium text-white text-base">Interactive Floor Blueprint</h3>
        </div>

        <div className="flex space-x-2">
          {([1, 2, 3] as const).map((floor) => (
            <button
              key={floor}
              onClick={() => {
                setSelectedFloor(floor);
                // Auto-select first zone of that floor to keep UI cohesive
                const firstOfFloor = floor === 1 ? FLOOR_1_ZONES[0] : floor === 2 ? FLOOR_2_ZONES[0] : FLOOR_3_ZONES[0];
                setSelectedZone(firstOfFloor);
              }}
              className={`px-4 py-2 rounded-lg font-mono text-xs transition-all duration-300 cursor-pointer ${
                selectedFloor === floor
                  ? "bg-luxury-gold text-zinc-950 font-semibold shadow-[0_0_12px_rgba(212,175,55,0.3)]"
                  : "bg-zinc-950 border border-zinc-800 text-zinc-400 hover:text-white"
              }`}
            >
              Floor {floor}
            </button>
          ))}
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
        {/* Interactive Map Canvas SVG: 7 Cols */}
        <div className="lg:col-span-7 rounded-2xl bg-zinc-950 border border-zinc-900 p-6 flex flex-col justify-between h-[450px] relative overflow-hidden shadow-xl">
          <div className="absolute inset-0 bg-radial-gradient from-zinc-900/30 via-transparent to-transparent pointer-events-none" />

          {/* Compass layout absolute overlay */}
          <div className="absolute top-4 right-4 flex items-center space-x-2 bg-zinc-900/40 px-3 py-1.5 rounded-lg border border-zinc-800/60 z-10">
            <Compass className="w-3.5 h-3.5 text-luxury-gold animate-spin" style={{ animationDuration: "15s" }} />
            <span className="text-[10px] font-mono text-zinc-400 uppercase tracking-widest">N - Highway Entrance</span>
          </div>

          <div className="z-10 mb-4">
            <span className="text-[10px] font-mono uppercase text-luxury-gold tracking-wider">Level {selectedFloor} Directory</span>
            <h4 className="text-sm font-display font-medium text-white mt-0.5">
              {selectedFloor === 1 ? "Luxury Boutique Row" : selectedFloor === 2 ? "Premium Retail Avenue" : "Elite Culinary Deck & Entertainment"}
            </h4>
          </div>

          {/* Map Vector Blueprint Drawing Container */}
          <div className="flex-1 w-full relative border border-zinc-900 bg-zinc-950/80 rounded-xl overflow-hidden flex items-center justify-center">
            <svg className="w-full h-full p-4" viewBox="0 0 100 100" preserveAspectRatio="none">
              {/* Central Atrium Path (Background graphic) */}
              <circle cx="50" cy="50" r="12" fill="none" stroke="#27272a" strokeWidth="1" strokeDasharray="2,2" />
              <text x="50" y="52" fill="#71717a" fontSize="3" fontFamily="JetBrains Mono" textAnchor="middle" letterSpacing="0.2">
                GRAND ATRIUM
              </text>

              {/* Zones Poly map loops */}
              {activeZones.map((zone) => {
                const isSelected = selectedZone?.id === zone.id;
                const isHovered = hoveredZone?.id === zone.id;

                return (
                  <g key={zone.id} className="cursor-pointer">
                    {/* Clicking Zone Polygon room */}
                    <polygon
                      points={zone.coordinates}
                      onClick={() => setSelectedZone(zone)}
                      onMouseEnter={() => setHoveredZone(zone)}
                      onMouseLeave={() => setHoveredZone(null)}
                      className={`transition-all duration-300 ${
                        isSelected
                          ? "fill-luxury-gold/20 stroke-luxury-gold stroke-[1.5px]"
                          : isHovered
                          ? "fill-zinc-800/40 stroke-zinc-400 stroke-[1px]"
                          : "fill-zinc-900/20 stroke-zinc-800/80 stroke-[0.8px]"
                      }`}
                    />

                    {/* Shop label */}
                    <text
                      x={zone.labelX}
                      y={zone.labelY}
                      onClick={() => setSelectedZone(zone)}
                      onMouseEnter={() => setHoveredZone(zone)}
                      onMouseLeave={() => setHoveredZone(null)}
                      fill={isSelected ? "#d4af37" : "#a1a1aa"}
                      fontSize="3.2"
                      fontWeight={isSelected ? "bold" : "normal"}
                      fontFamily="Space Grotesk"
                      textAnchor="middle"
                      className="pointer-events-none select-none"
                    >
                      {zone.name}
                    </text>
                  </g>
                );
              })}
            </svg>
          </div>

          <div className="flex items-center space-x-2 mt-4 text-[10px] font-mono text-zinc-500">
            <Info className="w-3.5 h-3.5 text-luxury-gold flex-shrink-0" />
            <span>Click any highlighted room to inspect boutique operating records, concierge logs, and level contacts.</span>
          </div>
        </div>

        {/* Selected Zone Side Info Card: 5 Cols */}
        <div className="lg:col-span-5">
          <AnimatePresence mode="wait">
            {details ? (
              <motion.div
                key={details.id}
                initial={{ opacity: 0, x: 15 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -15 }}
                transition={{ duration: 0.3 }}
                className="h-full flex flex-col justify-between p-6 rounded-2xl bg-zinc-900/30 border border-zinc-800/80 shadow-xl"
              >
                <div>
                  <div className="flex items-center justify-between mb-4">
                    <span className="px-2.5 py-1 rounded-full bg-zinc-950 border border-zinc-800 text-[10px] font-mono uppercase text-luxury-gold tracking-widest font-bold">
                      {details.type}
                    </span>
                    <span className="text-[10px] font-mono text-zinc-500">Suite #{details.id.toUpperCase()}</span>
                  </div>

                  <div className="flex items-center space-x-4 mb-4">
                    <div className="w-12 h-12 rounded-xl bg-zinc-950 border border-zinc-800 flex items-center justify-center font-display font-semibold text-lg text-luxury-gold">
                      {details.logoChar}
                    </div>
                    <div>
                      <h4 className="font-display font-semibold text-lg text-white">{details.name}</h4>
                      <div className="flex items-center space-x-1 text-xs text-zinc-400 mt-0.5">
                        <MapPin className="w-3.5 h-3.5 text-luxury-gold" />
                        <span>{details.level}</span>
                      </div>
                    </div>
                  </div>

                  <p className="text-sm text-zinc-300 leading-relaxed mb-6 border-b border-zinc-800/50 pb-5">
                    {details.description}
                  </p>

                  <div className="space-y-3.5">
                    <div className="flex items-center space-x-3 text-sm text-zinc-300">
                      <Clock className="w-4 h-4 text-zinc-500" />
                      <div>
                        <span className="text-xs text-zinc-500 block">Operating Hours</span>
                        <span className="font-mono text-xs text-zinc-300">{details.hours}</span>
                      </div>
                    </div>

                    <div className="flex items-center space-x-3 text-sm text-zinc-300">
                      <Phone className="w-4 h-4 text-zinc-500" />
                      <div>
                        <span className="text-xs text-zinc-500 block">Suite Direct Contact</span>
                        <span className="font-mono text-xs text-zinc-300">{details.contact}</span>
                      </div>
                    </div>
                  </div>
                </div>

                <div className="mt-8 pt-5 border-t border-zinc-800/50 flex gap-4">
                  <a
                    href="#aura-concierge-panel"
                    className="flex-1 py-3 px-4 rounded-xl bg-zinc-950 border border-zinc-800 hover:border-luxury-gold text-center text-xs text-zinc-300 hover:text-white font-semibold transition-all duration-300 flex items-center justify-center space-x-2"
                  >
                    <span>Consult AI Concierge</span>
                  </a>
                </div>
              </motion.div>
            ) : (
              <div className="h-full flex items-center justify-center p-6 rounded-2xl bg-zinc-900/10 border border-zinc-800/40 text-center">
                <span className="text-sm text-zinc-500 font-mono">Select a room on the floor blueprint to reveal luxury details.</span>
              </div>
            )}
          </AnimatePresence>
        </div>
      </div>
    </div>
  );
}
