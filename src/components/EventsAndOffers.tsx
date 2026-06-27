import React, { useState } from "react";
import { Sparkles, Gift, Calendar, ShieldCheck, Ticket, KeyRound, Lock } from "lucide-react";
import { EVENTS_DATA, OFFERS_DATA } from "../data";

export default function EventsAndOffers() {
  const [revealedCodes, setRevealedCodes] = useState<{ [key: string]: boolean }>({});
  const [decryptingId, setDecryptingId] = useState<string | null>(null);

  const handleRevealCode = (id: string) => {
    setDecryptingId(id);
    // Simulate luxury security quantum decryption animation
    setTimeout(() => {
      setRevealedCodes((prev) => ({ ...prev, [id]: true }));
      setDecryptingId(null);
    }, 1500);
  };

  return (
    <div className="space-y-12" id="curated-gala-offers-panel">
      {/* Section 1: Curated Galas & Timelines */}
      <div className="space-y-6">
        <div className="border-b border-zinc-800 pb-3 flex items-center space-x-2">
          <Calendar className="w-5 h-5 text-luxury-gold" />
          <h3 className="font-display font-medium text-lg text-white">Upcoming Curated seasonal Galas</h3>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {EVENTS_DATA.map((event) => (
            <div
              key={event.id}
              className="rounded-2xl overflow-hidden bg-zinc-900/20 border border-zinc-800/80 hover:border-luxury-gold/30 hover:bg-zinc-900/40 transition-all duration-300 flex flex-col justify-between group h-[420px]"
            >
              {/* Graphic Header */}
              <div className="h-48 w-full overflow-hidden relative border-b border-zinc-850">
                <img
                  src={event.image}
                  alt={event.title}
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                />
                <div className="absolute top-3 left-3 bg-zinc-950/80 backdrop-blur-md px-2.5 py-1 rounded-md border border-zinc-800 text-[10px] font-mono text-luxury-gold uppercase tracking-wider font-semibold">
                  {event.badge}
                </div>
              </div>

              {/* Main Content */}
              <div className="flex-1 p-5 flex flex-col justify-between">
                <div>
                  <span className="text-[10px] font-mono text-zinc-500 uppercase tracking-widest">{event.category}</span>
                  <h4 className="font-display font-semibold text-white text-base mt-1.5 group-hover:text-luxury-gold transition-colors duration-300">
                    {event.title}
                  </h4>
                  <p className="text-xs text-zinc-400 leading-relaxed mt-2.5 line-clamp-3">
                    {event.description}
                  </p>
                </div>

                {/* Date footer */}
                <div className="pt-4 border-t border-zinc-850 flex items-center justify-between text-[11px] font-mono text-zinc-400">
                  <span>Curator Scheduled:</span>
                  <span className="text-white font-medium">{event.date}</span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Section 2: Promotional VIP Offers & Decrypters */}
      <div className="space-y-6">
        <div className="border-b border-zinc-800 pb-3 flex items-center space-x-2">
          <Gift className="w-5 h-5 text-luxury-gold" />
          <h3 className="font-display font-medium text-lg text-white">Bespoke Suite rewards</h3>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {OFFERS_DATA.map((offer) => {
            const isRevealed = revealedCodes[offer.id];
            const isDecrypting = decryptingId === offer.id;

            return (
              <div
                key={offer.id}
                className="p-6 rounded-2xl bg-zinc-900/30 border border-zinc-800/80 hover:border-luxury-gold/30 transition-all duration-300 flex flex-col justify-between relative overflow-hidden"
              >
                {/* Background ambient gold graphic for VIP offers */}
                {offer.vipOnly && (
                  <div className="absolute top-0 right-0 w-24 h-24 bg-radial-gradient from-luxury-gold/10 to-transparent rounded-full blur-xl" />
                )}

                <div>
                  {/* Card Header details */}
                  <div className="flex items-center justify-between mb-4">
                    <span className="text-xs font-mono uppercase text-luxury-gold font-bold tracking-widest">{offer.brand}</span>
                    {offer.vipOnly && (
                      <span className="text-[9px] font-mono bg-luxury-gold/10 border border-luxury-gold/40 px-2.5 py-0.5 rounded-full text-luxury-gold uppercase font-semibold flex items-center space-x-1 shadow-[0_0_8px_rgba(212,175,55,0.1)]">
                        <KeyRound className="w-3 h-3 text-luxury-gold mr-1" />
                        <span>VIP Exclusive</span>
                      </span>
                    )}
                  </div>

                  <h4 className="font-display font-semibold text-white text-base mb-2">{offer.discount}</h4>
                  <p className="text-xs text-zinc-400 leading-relaxed mb-6">{offer.description}</p>
                </div>

                {/* Interactive Offer Decryption/Reveal Button block */}
                <div className="pt-5 border-t border-zinc-850 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                  <span className="text-[10px] font-mono text-zinc-500">Expires: {offer.expiry}</span>

                  <div className="w-full sm:w-auto">
                    {isRevealed ? (
                      <div className="px-5 py-2.5 rounded-xl bg-luxury-gold text-zinc-950 font-mono font-bold text-center text-sm shadow-[0_0_12px_rgba(212,175,55,0.25)] flex items-center justify-center space-x-2 border border-luxury-gold">
                        <ShieldCheck className="w-4 h-4 text-zinc-950" />
                        <span>{offer.code}</span>
                      </div>
                    ) : isDecrypting ? (
                      <button
                        disabled
                        className="w-full px-5 py-2.5 rounded-xl bg-zinc-950 border border-luxury-gold/40 text-luxury-gold font-mono text-xs text-center flex items-center justify-center space-x-2 animate-pulse"
                      >
                        <Lock className="w-3.5 h-3.5 text-luxury-gold" />
                        <span>Decrypting credentials...</span>
                      </button>
                    ) : (
                      <button
                        onClick={() => handleRevealCode(offer.id)}
                        className="w-full px-5 py-2.5 rounded-xl bg-zinc-950 hover:bg-zinc-900 border border-zinc-800 hover:border-luxury-gold text-center text-xs font-mono text-zinc-300 hover:text-white transition-all duration-300 flex items-center justify-center space-x-2 cursor-pointer"
                      >
                        <Ticket className="w-3.5 h-3.5 text-zinc-500 group-hover:text-luxury-gold" />
                        <span>Decrypt VIP Code</span>
                      </button>
                    )}
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
