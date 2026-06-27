import React, { useState } from "react";
import { Film, Utensils, Star, Clock, Ticket, MapPin, Heart, Flame } from "lucide-react";
import { MOVIES_DATA, RESTAURANTS_DATA } from "../data";
import { Movie } from "../types";

export default function FoodAndCinema() {
  const [activeSegment, setActiveSegment] = useState<"cinema" | "dining">("cinema");
  const [selectedMovie, setSelectedMovie] = useState<Movie | null>(MOVIES_DATA[0]);
  const [selectedSeats, setSelectedSeats] = useState<string[]>(["E4", "E5"]);
  const [bookingConfirmed, setBookingConfirmed] = useState(false);

  // Seat array for interactive theater seat auditor
  const rows = ["A", "B", "C", "D", "E"];
  const cols = [1, 2, 3, 4, 5, 6, 7, 8];

  const toggleSeat = (seatId: string) => {
    if (selectedSeats.includes(seatId)) {
      setSelectedSeats(selectedSeats.filter((s) => s !== seatId));
    } else {
      setSelectedSeats([...selectedSeats, seatId]);
    }
  };

  return (
    <div className="space-y-8" id="food-and-cinema-panel">
      {/* Tab Selectors */}
      <div className="flex justify-center">
        <div className="inline-flex p-1.5 rounded-xl bg-zinc-950 border border-zinc-900">
          <button
            onClick={() => {
              setActiveSegment("cinema");
              setBookingConfirmed(false);
            }}
            className={`px-5 py-2.5 rounded-lg text-xs font-mono font-semibold transition-all duration-300 flex items-center space-x-2 cursor-pointer ${
              activeSegment === "cinema"
                ? "bg-luxury-gold text-zinc-950 shadow-[0_0_12px_rgba(212,175,55,0.25)]"
                : "text-zinc-400 hover:text-white"
            }`}
          >
            <Film className="w-4 h-4" />
            <span>Aura Multiplex</span>
          </button>
          <button
            onClick={() => setActiveSegment("dining")}
            className={`px-5 py-2.5 rounded-lg text-xs font-mono font-semibold transition-all duration-300 flex items-center space-x-2 cursor-pointer ${
              activeSegment === "dining"
                ? "bg-luxury-gold text-zinc-950 shadow-[0_0_12px_rgba(212,175,55,0.25)]"
                : "text-zinc-400 hover:text-white"
            }`}
          >
            <Utensils className="w-4 h-4" />
            <span>Culinary & Dining</span>
          </button>
        </div>
      </div>

      {activeSegment === "cinema" ? (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Movies List Left: 7 Cols */}
          <div className="lg:col-span-7 space-y-6">
            <h3 className="font-display font-medium text-lg text-white border-b border-zinc-800 pb-3 flex items-center space-x-2">
              <Film className="w-4.5 h-4.5 text-luxury-gold" />
              <span>Showing Today at Inox Insignia</span>
            </h3>

            <div className="space-y-4">
              {MOVIES_DATA.map((movie) => {
                const isSelected = selectedMovie?.id === movie.id;
                return (
                  <div
                    key={movie.id}
                    onClick={() => {
                      setSelectedMovie(movie);
                      setBookingConfirmed(false);
                    }}
                    className={`p-5 rounded-2xl border transition-all duration-300 flex flex-col sm:flex-row gap-5 cursor-pointer ${
                      isSelected
                        ? "bg-zinc-900/50 border-luxury-gold shadow-md"
                        : "bg-zinc-900/20 border-zinc-800/80 hover:border-zinc-700 hover:bg-zinc-900/30"
                    }`}
                  >
                    <img
                      src={movie.poster}
                      alt={movie.title}
                      referrerPolicy="no-referrer"
                      className="w-full sm:w-28 h-40 object-cover rounded-xl border border-zinc-800 flex-shrink-0"
                    />
                    <div className="flex-1 flex flex-col justify-between py-1">
                      <div>
                        <div className="flex items-center justify-between gap-2 mb-2">
                          <span className="px-2.5 py-0.5 rounded-full bg-zinc-950 border border-zinc-800 text-[10px] font-mono uppercase text-luxury-gold tracking-wider">
                            {movie.screenType}
                          </span>
                          <span className="text-[10px] font-mono text-zinc-500">{movie.duration}</span>
                        </div>
                        <h4 className="font-display font-semibold text-white text-base mb-1.5">{movie.title}</h4>
                        <p className="text-xs text-zinc-400 font-mono mb-3">{movie.genre} • {movie.language}</p>
                      </div>

                      {/* Showtimes */}
                      <div className="flex flex-wrap gap-2 pt-2">
                        {movie.showtimes.map((time, tIdx) => (
                          <span
                            key={tIdx}
                            className="px-3 py-1.5 rounded-md bg-zinc-950 border border-zinc-850 hover:border-luxury-gold/50 text-[10px] font-mono text-zinc-300 transition-colors duration-200"
                          >
                            {time}
                          </span>
                        ))}
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Interactive Seat Auditor Right: 5 Cols */}
          <div className="lg:col-span-5 p-6 rounded-2xl bg-zinc-900/30 border border-zinc-800/80 shadow-xl space-y-6">
            {selectedMovie ? (
              <>
                <div>
                  <span className="text-[10px] font-mono text-luxury-gold uppercase tracking-widest font-semibold block mb-1">
                    Seat Auditor
                  </span>
                  <h4 className="font-display font-medium text-white text-base">Insignia VIP Lounge</h4>
                  <p className="text-xs text-zinc-400 mt-1">Select elite leather recliners below to review theater sights.</p>
                </div>

                {/* Theater Screen Projection Bar */}
                <div className="space-y-2">
                  <div className="h-1 bg-gradient-to-r from-zinc-800 via-luxury-gold to-zinc-800 rounded shadow-[0_0_12px_#d4af37]" />
                  <p className="text-[9px] font-mono text-center text-zinc-600 uppercase tracking-widest">
                    4K LASER PROJECTION SCREEN
                  </p>
                </div>

                {/* Seat Grid Selector */}
                <div className="py-2 flex flex-col items-center space-y-2">
                  {rows.map((row) => (
                    <div key={row} className="flex items-center space-x-2">
                      <span className="w-4 text-[10px] font-mono text-zinc-600 text-center">{row}</span>
                      <div className="flex space-x-1.5">
                        {cols.map((col) => {
                          const seatId = `${row}${col}`;
                          const isSelected = selectedSeats.includes(seatId);
                          const isVip = row === "E" || row === "D";

                          return (
                            <button
                              key={col}
                              onClick={() => toggleSeat(seatId)}
                              disabled={bookingConfirmed}
                              className={`w-5 h-5 rounded-md transition-all duration-300 text-[8px] font-mono flex items-center justify-center cursor-pointer ${
                                isSelected
                                  ? "bg-luxury-gold text-zinc-950 font-bold scale-110 shadow-[0_0_8px_#d4af37]"
                                  : isVip
                                  ? "bg-zinc-950 border border-luxury-gold/40 text-luxury-gold/80 hover:bg-zinc-900"
                                  : "bg-zinc-950 border border-zinc-800 text-zinc-500 hover:border-zinc-700"
                              }`}
                            >
                              {col}
                            </button>
                          );
                        })}
                      </div>
                    </div>
                  ))}
                </div>

                {/* Legend indicator */}
                <div className="flex items-center justify-center space-x-6 text-[10px] font-mono text-zinc-500 border-b border-zinc-850 pb-4">
                  <div className="flex items-center space-x-1.5">
                    <div className="w-2.5 h-2.5 rounded bg-zinc-950 border border-zinc-800" />
                    <span>Standard</span>
                  </div>
                  <div className="flex items-center space-x-1.5">
                    <div className="w-2.5 h-2.5 rounded bg-zinc-950 border border-luxury-gold/40" />
                    <span>Insignia Gold</span>
                  </div>
                  <div className="flex items-center space-x-1.5">
                    <div className="w-2.5 h-2.5 rounded bg-luxury-gold" />
                    <span>Selected</span>
                  </div>
                </div>

                {/* Bill details */}
                <div className="space-y-2 text-xs font-mono text-zinc-400">
                  <div className="flex justify-between">
                    <span>Theater Screen</span>
                    <span className="text-white">Auditorium VIP 3</span>
                  </div>
                  <div className="flex justify-between">
                    <span>Seating</span>
                    <span className="text-luxury-gold font-semibold">
                      {selectedSeats.length > 0 ? selectedSeats.join(", ") : "No seats selected"}
                    </span>
                  </div>
                  <div className="flex justify-between">
                    <span>Insignia Rate</span>
                    <span className="text-white">₹750 / ticket</span>
                  </div>
                  <div className="flex justify-between border-t border-zinc-850 pt-3 text-sm">
                    <span className="text-white font-medium">Bespoke Total</span>
                    <span className="text-luxury-gold font-bold">₹{(selectedSeats.length * 750).toLocaleString()}</span>
                  </div>
                </div>

                {/* Confirmation Button */}
                {!bookingConfirmed ? (
                  <button
                    onClick={() => setBookingConfirmed(true)}
                    disabled={selectedSeats.length === 0}
                    className="w-full py-3.5 rounded-xl bg-luxury-gold text-zinc-950 hover:bg-white hover:text-zinc-950 transition-all duration-300 font-semibold text-xs uppercase tracking-wider flex items-center justify-center space-x-2 disabled:opacity-40 disabled:cursor-not-allowed cursor-pointer"
                  >
                    <Ticket className="w-4 h-4" />
                    <span>Confirm Premium Seats</span>
                  </button>
                ) : (
                  <div className="p-4 rounded-xl bg-emerald-950/40 border border-emerald-500/20 text-center space-y-2">
                    <span className="text-xs font-mono uppercase tracking-wider text-emerald-400 font-bold block">Seats Successfully Held</span>
                    <p className="text-[11px] text-zinc-400 leading-relaxed">
                      We have secured seats **{selectedSeats.join(", ")}** complimentarily for your session. Proceed to the Grand VIP ticketing lounge on Level 3 to claim.
                    </p>
                  </div>
                )}
              </>
            ) : (
              <div className="h-full flex items-center justify-center py-12 text-center">
                <p className="text-xs font-mono text-zinc-500">Please select a movie on the left to reveal theater seating controls.</p>
              </div>
            )}
          </div>
        </div>
      ) : (
        /* Gastronomy Directory Grid: Tab 2 */
        <div className="space-y-6">
          <div className="border-b border-zinc-800 pb-3 flex items-center justify-between">
            <h3 className="font-display font-medium text-lg text-white flex items-center space-x-2">
              <Utensils className="w-4.5 h-4.5 text-luxury-gold" />
              <span>Aura Culinary & Fine Dining Row</span>
            </h3>
            <span className="text-xs font-mono text-zinc-500">Floor 3 Culinary Deck</span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-8">
            {RESTAURANTS_DATA.map((rest) => (
              <div
                key={rest.id}
                className="rounded-2xl overflow-hidden bg-zinc-900/20 border border-zinc-800/80 hover:border-luxury-gold/30 hover:bg-zinc-900/40 transition-all duration-300 flex flex-col justify-between group h-[400px]"
              >
                {/* Image Top */}
                <div className="h-44 w-full overflow-hidden relative border-b border-zinc-850">
                  <img
                    src={rest.image}
                    alt={rest.name}
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                  <div className="absolute top-3 left-3 bg-zinc-950/80 backdrop-blur-md px-2.5 py-1 rounded-md border border-zinc-800 text-[10px] font-mono text-luxury-gold flex items-center space-x-1">
                    <Star className="w-3.5 h-3.5 fill-luxury-gold text-luxury-gold" />
                    <span>{rest.rating.toFixed(1)}</span>
                  </div>
                </div>

                {/* Details Bottom */}
                <div className="flex-1 p-5 flex flex-col justify-between">
                  <div>
                    <div className="flex items-center justify-between gap-2 mb-1.5">
                      <span className="text-[10px] font-mono text-zinc-500 uppercase tracking-widest">{rest.type}</span>
                      <span className="text-[10px] font-mono text-zinc-500">{rest.cuisine}</span>
                    </div>
                    <h4 className="font-display font-semibold text-white group-hover:text-luxury-gold transition-colors duration-300 text-base">
                      {rest.name}
                    </h4>
                    <p className="text-xs text-zinc-400 leading-relaxed line-clamp-2 mt-2">
                      {rest.description}
                    </p>
                  </div>

                  {/* Specialty Item Tag */}
                  <div className="pt-4 border-t border-zinc-850 flex items-center justify-between text-[11px] font-mono">
                    <div className="flex items-center space-x-1 text-zinc-400">
                      <Flame className="w-3.5 h-3.5 text-orange-500" />
                      <span>Specialty: <span className="text-white font-medium">{rest.featuredItem}</span></span>
                    </div>
                    <span className="text-zinc-500">{rest.level.split(" (")[0]}</span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
