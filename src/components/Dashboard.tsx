import React, { useState, useEffect } from "react";
import { motion } from "motion/react";
import { Users, Thermometer, Wind, Leaf, Film, CreditCard, RefreshCw, Car } from "lucide-react";
import { LiveMetrics } from "../types";

export default function Dashboard() {
  const [metrics, setMetrics] = useState<LiveMetrics>({
    activeVisitors: 4820,
    capacityPct: 48,
    ambientTemp: "21.5°C",
    airQualityIndex: 38,
    greenEnergyUsage: "100%",
    parking: {
      B1_Regular: { occupied: 136, total: 150 },
      B2_Regular: { occupied: 208, total: 250 },
      B3_VIP: { occupied: 45, total: 50 },
      EV_Charging: { occupied: 8, total: 12 }
    },
    cinemaOccupancy: "78%",
    todaysGrossSales: "₹4.8M"
  });
  const [isUpdating, setIsUpdating] = useState(false);

  const fetchMetrics = async () => {
    setIsUpdating(true);
    try {
      const res = await fetch("/api/metrics");
      if (res.ok) {
        const data = await res.json();
        setMetrics(data);
      }
    } catch (e) {
      console.error("Failed to fetch operational metrics:", e);
    } finally {
      setTimeout(() => setIsUpdating(false), 800);
    }
  };

  useEffect(() => {
    fetchMetrics();
    // Poll every 10 seconds for real-time vibe
    const interval = setInterval(fetchMetrics, 10000);
    return () => clearInterval(interval);
  }, []);

  return (
    <div className="space-y-8" id="operations-dashboard-panel">
      {/* Dashboard Top Header bar */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 p-5 rounded-2xl bg-zinc-900/50 border border-zinc-800/80">
        <div>
          <span className="text-xs font-mono uppercase tracking-widest text-luxury-gold font-bold">Aura Operations Core</span>
          <h3 className="text-xl font-display font-medium text-white mt-1">Live Mall Analytics</h3>
        </div>
        <div className="flex items-center space-x-3">
          <span className="text-xs font-mono text-zinc-400">Updates live every 10s</span>
          <button
            onClick={fetchMetrics}
            disabled={isUpdating}
            className="p-2.5 rounded-xl bg-zinc-950 hover:bg-zinc-900 border border-zinc-800 text-zinc-300 hover:text-luxury-gold transition-all duration-300 disabled:opacity-50 cursor-pointer flex items-center justify-center"
            id="refresh-metrics-btn"
          >
            <RefreshCw className={`w-4 h-4 ${isUpdating ? "animate-spin text-luxury-gold" : ""}`} />
          </button>
        </div>
      </div>

      {/* Main Grid Metrics */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        {/* Metric 1: Live Visitors */}
        <div className="p-6 rounded-2xl bg-zinc-900/30 border border-zinc-800/80 hover:border-luxury-gold/20 transition-all duration-300 flex flex-col justify-between">
          <div className="flex items-center justify-between mb-4">
            <span className="text-xs font-mono uppercase tracking-wider text-zinc-400">Live Atrium Density</span>
            <Users className="w-4 h-4 text-luxury-gold" />
          </div>
          <div>
            <span className="text-4xl font-display font-bold text-white tracking-tight">
              {metrics.activeVisitors.toLocaleString()}
            </span>
            <div className="flex items-center space-x-2 mt-2">
              <span className="text-xs text-emerald-500 font-medium">Optimal flow</span>
              <span className="text-xs text-zinc-500">•</span>
              <span className="text-xs text-zinc-400">{metrics.capacityPct}% Occupied</span>
            </div>
          </div>
        </div>

        {/* Metric 2: Ambient Climate */}
        <div className="p-6 rounded-2xl bg-zinc-900/30 border border-zinc-800/80 hover:border-luxury-gold/20 transition-all duration-300 flex flex-col justify-between">
          <div className="flex items-center justify-between mb-4">
            <span className="text-xs font-mono uppercase tracking-wider text-zinc-400">Climate System</span>
            <Thermometer className="w-4 h-4 text-luxury-silver" />
          </div>
          <div>
            <span className="text-4xl font-display font-bold text-white tracking-tight">
              {metrics.ambientTemp}
            </span>
            <div className="flex items-center space-x-2 mt-2">
              <span className="text-xs text-emerald-500 font-medium">Eco-Chiller active</span>
              <span className="text-xs text-zinc-500">•</span>
              <span className="text-xs text-zinc-400">Humidity 45%</span>
            </div>
          </div>
        </div>

        {/* Metric 3: Air Purity */}
        <div className="p-6 rounded-2xl bg-zinc-900/30 border border-zinc-800/80 hover:border-luxury-gold/20 transition-all duration-300 flex flex-col justify-between">
          <div className="flex items-center justify-between mb-4">
            <span className="text-xs font-mono uppercase tracking-wider text-zinc-400">Air Purity AQI</span>
            <Wind className="w-4 h-4 text-emerald-500" />
          </div>
          <div>
            <span className="text-4xl font-display font-bold text-white tracking-tight">
              {metrics.airQualityIndex}
            </span>
            <div className="flex items-center space-x-2 mt-2">
              <span className="text-xs text-emerald-500 font-medium">HEPA H14 Filtered</span>
              <span className="text-xs text-zinc-500">•</span>
              <span className="text-xs text-zinc-400">Zero particulate</span>
            </div>
          </div>
        </div>

        {/* Metric 4: Renewable Grid */}
        <div className="p-6 rounded-2xl bg-zinc-900/30 border border-zinc-800/80 hover:border-luxury-gold/20 transition-all duration-300 flex flex-col justify-between">
          <div className="flex items-center justify-between mb-4">
            <span className="text-xs font-mono uppercase tracking-wider text-zinc-400">Renewable Energy Grid</span>
            <Leaf className="w-4 h-4 text-emerald-400 animate-pulse" />
          </div>
          <div>
            <span className="text-4xl font-display font-bold text-white tracking-tight">
              {metrics.greenEnergyUsage}
            </span>
            <div className="flex items-center space-x-2 mt-2">
              <span className="text-xs text-emerald-500 font-medium">100% Solar Powered</span>
              <span className="text-xs text-zinc-500">•</span>
              <span className="text-xs text-zinc-400">Zero Carbon footprint</span>
            </div>
          </div>
        </div>
      </div>

      {/* Dynamic Footfall Trend Chart & Smart Parking Hub */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        {/* Footfall Trend: Left SVG Graph */}
        <div className="lg:col-span-7 p-6 rounded-2xl bg-zinc-900/30 border border-zinc-800/80 flex flex-col justify-between">
          <div>
            <span className="text-xs font-mono text-luxury-gold uppercase tracking-widest font-semibold block mb-1">Density Analytics</span>
            <h4 className="font-display font-medium text-white text-lg mb-4">Hourly Attendance Velocity</h4>
          </div>

          {/* Majestic Custom Line Chart */}
          <div className="h-64 w-full relative flex items-end justify-between px-2 pt-8 border-b border-l border-zinc-800/60">
            {/* Grid Lines */}
            <div className="absolute left-0 right-0 top-1/4 border-t border-zinc-900/60 border-dashed" />
            <div className="absolute left-0 right-0 top-2/4 border-t border-zinc-900/60 border-dashed" />
            <div className="absolute left-0 right-0 top-3/4 border-t border-zinc-900/60 border-dashed" />

            {/* Glowing Chart Path */}
            <svg className="absolute inset-0 h-full w-full" viewBox="0 0 100 100" preserveAspectRatio="none">
              <defs>
                <linearGradient id="chartGradient" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor="#d4af37" stopOpacity="0.25" />
                  <stop offset="100%" stopColor="#d4af37" stopOpacity="0.0" />
                </linearGradient>
              </defs>
              {/* Fill Area */}
              <path
                d="M 0 100 L 0 70 Q 15 50 30 40 T 60 20 T 90 60 L 100 80 L 100 100 Z"
                fill="url(#chartGradient)"
              />
              {/* Stroke Line */}
              <path
                d="M 0 70 Q 15 50 30 40 T 60 20 T 90 60 L 100 80"
                fill="none"
                stroke="#d4af37"
                strokeWidth="2"
                strokeLinecap="round"
              />
            </svg>

            {/* Timeline markers */}
            <div className="absolute bottom-[-24px] left-0 right-0 flex justify-between px-1 text-[10px] font-mono text-zinc-500">
              <span>10:00 AM</span>
              <span>01:00 PM</span>
              <span>04:00 PM</span>
              <span>07:00 PM (Peak)</span>
              <span>10:00 PM</span>
            </div>

            {/* Floating Point Indicators */}
            <div className="absolute left-[30%] top-[40%] group cursor-pointer">
              <div className="w-2.5 h-2.5 rounded-full bg-luxury-gold ring-4 ring-luxury-gold/20 animate-ping absolute" />
              <div className="w-2.5 h-2.5 rounded-full bg-luxury-gold ring-4 ring-luxury-gold/20 relative" />
              <div className="absolute bottom-6 left-1/2 transform -translate-x-1/2 bg-zinc-950 text-[10px] text-zinc-300 font-mono py-1 px-2 rounded-md border border-zinc-800 opacity-0 group-hover:opacity-100 transition-opacity duration-200 pointer-events-none whitespace-nowrap">
                3,400 Visitors
              </div>
            </div>

            <div className="absolute left-[60%] top-[20%] group cursor-pointer">
              <div className="w-2.5 h-2.5 rounded-full bg-luxury-gold ring-4 ring-luxury-gold/20 animate-ping absolute" />
              <div className="w-2.5 h-2.5 rounded-full bg-luxury-gold ring-4 ring-luxury-gold/20 relative" />
              <div className="absolute bottom-6 left-1/2 transform -translate-x-1/2 bg-zinc-950 text-[10px] text-zinc-300 font-mono py-1 px-2 rounded-md border border-zinc-800 opacity-0 group-hover:opacity-100 transition-opacity duration-200 pointer-events-none whitespace-nowrap">
                7,150 Visitors
              </div>
            </div>
          </div>

          <div className="mt-8 flex items-center justify-between text-xs text-zinc-400">
            <span>Average stay: 145 minutes</span>
            <span>Trend: +14% vs. previous Saturday</span>
          </div>
        </div>

        {/* Smart Parking Slots Hub */}
        <div className="lg:col-span-5 p-6 rounded-2xl bg-zinc-900/30 border border-zinc-800/80 flex flex-col justify-between">
          <div>
            <div className="flex items-center space-x-2 mb-1">
              <Car className="w-4 h-4 text-luxury-gold" />
              <span className="text-xs font-mono text-luxury-gold uppercase tracking-widest font-semibold block">Smart Parking Hub</span>
            </div>
            <h4 className="font-display font-medium text-white text-lg mb-4">Real-Time Floor Allocation</h4>
          </div>

          <div className="space-y-4">
            {/* Slot B1 */}
            <div>
              <div className="flex justify-between text-xs font-mono text-zinc-400 mb-1.5">
                <span>Level B1: Retail Regular</span>
                <span>{metrics.parking.B1_Regular.occupied}/{metrics.parking.B1_Regular.total} Slots Filled</span>
              </div>
              <div className="h-2 rounded-full bg-zinc-950 overflow-hidden border border-zinc-900 relative">
                <div
                  className="h-full bg-gradient-to-r from-zinc-600 to-luxury-gold rounded-full transition-all duration-1000"
                  style={{ width: `${(metrics.parking.B1_Regular.occupied / metrics.parking.B1_Regular.total) * 100}%` }}
                />
              </div>
            </div>

            {/* Slot B2 */}
            <div>
              <div className="flex justify-between text-xs font-mono text-zinc-400 mb-1.5">
                <span>Level B2: Multiplex Regular</span>
                <span>{metrics.parking.B2_Regular.occupied}/{metrics.parking.B2_Regular.total} Slots Filled</span>
              </div>
              <div className="h-2 rounded-full bg-zinc-950 overflow-hidden border border-zinc-900 relative">
                <div
                  className="h-full bg-gradient-to-r from-zinc-600 to-luxury-gold rounded-full transition-all duration-1000"
                  style={{ width: `${(metrics.parking.B2_Regular.occupied / metrics.parking.B2_Regular.total) * 100}%` }}
                />
              </div>
            </div>

            {/* Slot B3 */}
            <div>
              <div className="flex justify-between text-xs font-mono text-luxury-gold mb-1.5">
                <span className="font-semibold flex items-center">★ Level B3: Exclusive VIP Suite</span>
                <span>{metrics.parking.B3_VIP.occupied}/{metrics.parking.B3_VIP.total} Slots Filled</span>
              </div>
              <div className="h-2.5 rounded-full bg-zinc-950 overflow-hidden border border-luxury-gold/30 relative">
                <div
                  className="h-full bg-gradient-to-r from-luxury-gold-dark to-luxury-gold rounded-full transition-all duration-1000 shadow-[0_0_8px_#d4af37]"
                  style={{ width: `${(metrics.parking.B3_VIP.occupied / metrics.parking.B3_VIP.total) * 100}%` }}
                />
              </div>
            </div>

            {/* EV Chargers */}
            <div>
              <div className="flex justify-between text-xs font-mono text-emerald-400 mb-1.5">
                <span className="font-semibold">⚡ Level B1: Rapid EV Charger Hub</span>
                <span>{metrics.parking.EV_Charging.occupied}/{metrics.parking.EV_Charging.total} Terminals Active</span>
              </div>
              <div className="h-2 rounded-full bg-zinc-950 overflow-hidden border border-emerald-500/20 relative">
                <div
                  className="h-full bg-gradient-to-r from-emerald-600 to-emerald-400 rounded-full transition-all duration-1000 shadow-[0_0_8px_#34d399]"
                  style={{ width: `${(metrics.parking.EV_Charging.occupied / metrics.parking.EV_Charging.total) * 100}%` }}
                />
              </div>
            </div>
          </div>

          <div className="mt-6 p-3 rounded-xl bg-zinc-950 border border-zinc-900 text-center text-xs text-zinc-400 font-mono">
            Complimentary VIP valet terminal operates continuously at the Grand Portico.
          </div>
        </div>
      </div>
    </div>
  );
}
