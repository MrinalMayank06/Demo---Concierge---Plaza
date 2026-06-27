import React, { useState, useMemo } from "react";
import { Search, Tag, MapPin, Grid, Layers, ExternalLink } from "lucide-react";
import { STORES_DATA } from "../data";
import { Store } from "../types";

export default function StoreDirectory() {
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedCategory, setSelectedCategory] = useState<string>("All");

  const categories = useMemo(() => {
    const list = new Set(STORES_DATA.map((s) => s.category));
    return ["All", ...Array.from(list)];
  }, []);

  const filteredStores = useMemo(() => {
    return STORES_DATA.filter((s) => {
      const matchesSearch = s.name.toLowerCase().includes(searchQuery.toLowerCase()) || s.description.toLowerCase().includes(searchQuery.toLowerCase());
      const matchesCategory = selectedCategory === "All" || s.category === selectedCategory;
      return matchesSearch && matchesCategory;
    });
  }, [searchQuery, selectedCategory]);

  return (
    <div className="space-y-6" id="retail-directory-panel">
      {/* Search and Category Filter controls */}
      <div className="grid grid-cols-1 md:grid-cols-12 gap-4 items-center">
        {/* Search Bar */}
        <div className="md:col-span-4 relative">
          <Search className="w-4 h-4 text-zinc-500 absolute left-4 top-1/2 transform -translate-y-1/2" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search premium brands (Zara, Prada, Sabyasachi...)"
            className="w-full bg-zinc-900 border border-zinc-800 rounded-xl pl-11 pr-4 py-3 text-sm text-white placeholder-zinc-500 focus:outline-none focus:border-luxury-gold/50 transition-all duration-300"
            id="brand-search-box"
          />
        </div>

        {/* Categories Horizontal Pills List */}
        <div className="md:col-span-8 flex flex-wrap gap-2">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setSelectedCategory(cat)}
              className={`px-3.5 py-2 rounded-lg text-xs font-mono transition-all duration-300 cursor-pointer ${
                selectedCategory === cat
                  ? "bg-luxury-gold text-zinc-950 font-semibold"
                  : "bg-zinc-900/50 border border-zinc-800/80 text-zinc-400 hover:text-white"
              }`}
            >
              {cat}
            </button>
          ))}
        </div>
      </div>

      {/* Grid of Store cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
        {filteredStores.map((store) => (
          <div
            key={store.id}
            className="p-6 rounded-2xl bg-zinc-900/20 border border-zinc-800/80 hover:border-luxury-gold/30 hover:bg-zinc-900/40 transition-all duration-300 flex flex-col justify-between group h-64"
          >
            <div>
              {/* Card top details bar */}
              <div className="flex items-center justify-between mb-4">
                <span className="text-[10px] font-mono text-zinc-500 uppercase tracking-widest">{store.category}</span>
                {store.featured && (
                  <span className="text-[9px] font-mono bg-luxury-gold/10 border border-luxury-gold/30 px-2.5 py-0.5 rounded-full text-luxury-gold uppercase font-semibold">
                    ★ Premium
                  </span>
                )}
              </div>

              {/* Title & icon */}
              <div className="flex items-center space-x-3.5 mb-3">
                <div className={`w-11 h-11 rounded-lg bg-gradient-to-br ${store.accentColor} flex items-center justify-center text-white font-display font-semibold shadow-md`}>
                  {store.logoChar}
                </div>
                <div>
                  <h4 className="font-display font-semibold text-white group-hover:text-luxury-gold transition-colors duration-300">
                    {store.name}
                  </h4>
                  <div className="flex items-center space-x-1 text-[11px] text-zinc-400 mt-0.5">
                    <MapPin className="w-3 h-3 text-luxury-gold" />
                    <span>{store.level}</span>
                  </div>
                </div>
              </div>

              <p className="text-xs text-zinc-400 leading-relaxed line-clamp-3 mb-4">
                {store.description}
              </p>
            </div>

            {/* Bottom details bar */}
            <div className="pt-4 border-t border-zinc-850 flex items-center justify-between text-[11px] font-mono text-zinc-500">
              <span className="text-zinc-400">Open until 10:00 PM</span>
              <span className="text-zinc-400 group-hover:text-luxury-gold transition-colors duration-300">
                {store.contact}
              </span>
            </div>
          </div>
        ))}

        {filteredStores.length === 0 && (
          <div className="col-span-full py-16 text-center rounded-2xl bg-zinc-900/10 border border-dashed border-zinc-850">
            <p className="text-sm text-zinc-500 font-mono">No exquisite brands fit your search coordinates. Try another search terms.</p>
          </div>
        )}
      </div>
    </div>
  );
}
