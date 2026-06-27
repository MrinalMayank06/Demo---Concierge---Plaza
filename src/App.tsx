import React, { useState } from "react";
import { motion } from "motion/react";
import {
  MapPin,
  Clock,
  Sparkles,
  Bot,
  Compass,
  TrendingUp,
  Map,
  ShoppingBag,
  UtensilsCrossed,
  Gift,
  Star,
  Users,
  MessageSquare,
  ChevronRight,
  Shield,
  Activity
} from "lucide-react";

// Import modular panels
import StoreDirectory from "./components/StoreDirectory";
import Dashboard from "./components/Dashboard";
import MallMap from "./components/MallMap";
import FoodAndCinema from "./components/FoodAndCinema";
import EventsAndOffers from "./components/EventsAndOffers";
import Concierge from "./components/Concierge";

import { REVIEWS_DATA } from "./data";
import { VisitorReview } from "./types";

export default function App() {
  const [activeTab, setActiveTab] = useState<"dashboard" | "retail" | "map" | "culinary" | "offers" | "concierge">("dashboard");
  const [reviews, setReviews] = useState<VisitorReview[]>(REVIEWS_DATA);
  const [newReview, setNewReview] = useState({ name: "", rating: 5, comment: "" });
  const [reviewSubmitted, setReviewSubmitted] = useState(false);

  // Handle live feedback submission
  const handleAddReview = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newReview.name.trim() || !newReview.comment.trim()) return;

    const entry: VisitorReview = {
      id: `v_${Date.now()}`,
      visitorName: newReview.name,
      rating: newReview.rating,
      date: "Just now",
      comment: newReview.comment,
      sentiment: "positive"
    };

    setReviews([entry, ...reviews]);
    setNewReview({ name: "", rating: 5, comment: "" });
    setReviewSubmitted(true);
    setTimeout(() => setReviewSubmitted(false), 3000);
  };

  return (
    <div className="min-h-screen bg-neutral-950 text-zinc-100 font-sans selection:bg-luxury-gold selection:text-zinc-950 overflow-x-hidden relative">
      {/* Background Ambient Glow Elements */}
      <div className="absolute top-0 left-1/4 w-[500px] h-[500px] ambient-glow-gold pointer-events-none" />
      <div className="absolute top-1/3 right-1/4 w-[600px] h-[600px] ambient-glow-silver pointer-events-none" />
      <div className="absolute bottom-10 left-1/3 w-[450px] h-[450px] ambient-glow-gold pointer-events-none" />

      {/* Main Container */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 flex flex-col min-h-screen">
        {/* Navigation Header */}
        <header className="py-6 border-b border-zinc-900/80 flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div className="flex items-center space-x-3.5">
            <div className="w-10 h-10 rounded-xl bg-zinc-900 border border-luxury-gold/40 flex items-center justify-center shadow-[0_0_15px_rgba(212,175,55,0.15)]">
              <Sparkles className="w-5 h-5 text-luxury-gold" />
            </div>
            <div>
              <h1 className="text-xl font-display font-bold text-white tracking-wider flex items-center">
                PLAZA <span className="text-luxury-gold ml-1.5 font-light">MALL</span>
              </h1>
              <p className="text-[10px] font-mono text-zinc-500 uppercase tracking-widest mt-0.5">Patna, Bihar</p>
            </div>
          </div>

          {/* Real-time Status Markers */}
          <div className="flex flex-wrap items-center gap-4 text-xs font-mono">
            <div className="flex items-center space-x-2 bg-zinc-900/60 px-3.5 py-1.5 rounded-full border border-zinc-800/80">
              <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
              <span className="text-zinc-300">Open Today: 10:00 AM – 10:00 PM</span>
            </div>
            <div className="flex items-center space-x-2 bg-zinc-900/60 px-3.5 py-1.5 rounded-full border border-zinc-800/80 text-zinc-400">
              <MapPin className="w-3.5 h-3.5 text-luxury-gold" />
              <span>Mithanpura Road</span>
            </div>
          </div>
        </header>

        {/* Hero Section */}
        <section className="py-16 md:py-24 text-center space-y-6 max-w-4xl mx-auto relative">
          <div className="inline-flex items-center space-x-2 bg-luxury-gold/5 border border-luxury-gold/25 px-4 py-2 rounded-full text-xs font-mono text-luxury-gold tracking-widest uppercase mb-2">
            <Sparkles className="w-3.5 h-3.5 text-luxury-gold animate-spin" style={{ animationDuration: "12s" }} />
            <span>The Future of Precision Shopping</span>
          </div>

          <h2 className="text-4xl sm:text-6xl font-display font-medium tracking-tight text-white leading-[1.1]">
            <span className="text-gradient-silver block">Where Absolute Elegance</span>
            <span className="text-gradient-gold block">Meets Retail Innovation</span>
          </h2>

          <p className="text-sm sm:text-base text-zinc-400 max-w-2xl mx-auto leading-relaxed">
            Experience Muzaffarpur's premier lifestyle epicentre. Home to elite global boutiques, high-concept gastronomy decks, the state-of-the-art 6-screen Inox Insignia multiplex, and personalized concierge hospitality.
          </p>

          <div className="flex flex-wrap items-center justify-center gap-4 pt-4">
            <button
              onClick={() => setActiveTab("concierge")}
              className="px-6 py-3.5 rounded-xl bg-luxury-gold text-zinc-950 hover:bg-white hover:text-zinc-950 font-semibold text-xs uppercase tracking-wider flex items-center space-x-2 shadow-[0_0_20px_rgba(212,175,55,0.2)] transition-all duration-300 cursor-pointer"
            >
              <Bot className="w-4 h-4" />
              <span>Consult AI Concierge</span>
            </button>
            <button
              onClick={() => setActiveTab("map")}
              className="px-6 py-3.5 rounded-xl bg-zinc-900/60 border border-zinc-800 hover:border-luxury-gold hover:text-white font-semibold text-xs text-zinc-300 uppercase tracking-wider flex items-center space-x-2 transition-all duration-300 cursor-pointer"
            >
              <Compass className="w-4 h-4" />
              <span>Explore Floor Map</span>
            </button>
          </div>
        </section>

        {/* Master Navigation Tabs */}
        <section className="pb-12">
          <div className="flex justify-center border-b border-zinc-900/80 mb-10 overflow-x-auto">
            <div className="flex space-x-6 pb-px">
              {/* Dashboard Tab */}
              <button
                onClick={() => setActiveTab("dashboard")}
                className={`pb-4 px-1 text-xs font-mono uppercase tracking-widest transition-all duration-300 relative cursor-pointer whitespace-nowrap flex items-center space-x-2 ${
                  activeTab === "dashboard" ? "text-luxury-gold font-semibold" : "text-zinc-500 hover:text-zinc-300"
                }`}
              >
                <Activity className="w-4 h-4" />
                <span>Live Analytics</span>
                {activeTab === "dashboard" && <div className="absolute bottom-0 left-0 right-0 h-0.5 bg-luxury-gold" />}
              </button>

              {/* Retail Tab */}
              <button
                onClick={() => setActiveTab("retail")}
                className={`pb-4 px-1 text-xs font-mono uppercase tracking-widest transition-all duration-300 relative cursor-pointer whitespace-nowrap flex items-center space-x-2 ${
                  activeTab === "retail" ? "text-luxury-gold font-semibold" : "text-zinc-500 hover:text-zinc-300"
                }`}
              >
                <ShoppingBag className="w-4 h-4" />
                <span>Boutiques</span>
                {activeTab === "retail" && <div className="absolute bottom-0 left-0 right-0 h-0.5 bg-luxury-gold" />}
              </button>

              {/* Floor Map Tab */}
              <button
                onClick={() => setActiveTab("map")}
                className={`pb-4 px-1 text-xs font-mono uppercase tracking-widest transition-all duration-300 relative cursor-pointer whitespace-nowrap flex items-center space-x-2 ${
                  activeTab === "map" ? "text-luxury-gold font-semibold" : "text-zinc-500 hover:text-zinc-300"
                }`}
              >
                <Map className="w-4 h-4" />
                <span>Blueprint Map</span>
                {activeTab === "map" && <div className="absolute bottom-0 left-0 right-0 h-0.5 bg-luxury-gold" />}
              </button>

              {/* Dining & Multiplex Tab */}
              <button
                onClick={() => setActiveTab("culinary")}
                className={`pb-4 px-1 text-xs font-mono uppercase tracking-widest transition-all duration-300 relative cursor-pointer whitespace-nowrap flex items-center space-x-2 ${
                  activeTab === "culinary" ? "text-luxury-gold font-semibold" : "text-zinc-500 hover:text-zinc-300"
                }`}
              >
                <UtensilsCrossed className="w-4 h-4" />
                <span>Entertainment</span>
                {activeTab === "culinary" && <div className="absolute bottom-0 left-0 right-0 h-0.5 bg-luxury-gold" />}
              </button>

              {/* Events/Offers Tab */}
              <button
                onClick={() => setActiveTab("offers")}
                className={`pb-4 px-1 text-xs font-mono uppercase tracking-widest transition-all duration-300 relative cursor-pointer whitespace-nowrap flex items-center space-x-2 ${
                  activeTab === "offers" ? "text-luxury-gold font-semibold" : "text-zinc-500 hover:text-zinc-300"
                }`}
              >
                <Gift className="w-4 h-4" />
                <span>Galas & VIP Codes</span>
                {activeTab === "offers" && <div className="absolute bottom-0 left-0 right-0 h-0.5 bg-luxury-gold" />}
              </button>

              {/* AI Concierge Tab */}
              <button
                onClick={() => setActiveTab("concierge")}
                className={`pb-4 px-1 text-xs font-mono uppercase tracking-widest transition-all duration-300 relative cursor-pointer whitespace-nowrap flex items-center space-x-2 ${
                  activeTab === "concierge" ? "text-luxury-gold font-semibold" : "text-zinc-500 hover:text-zinc-300"
                }`}
              >
                <Bot className="w-4 h-4 text-luxury-gold animate-bounce" />
                <span>Aura Concierge</span>
                {activeTab === "concierge" && <div className="absolute bottom-0 left-0 right-0 h-0.5 bg-luxury-gold" />}
              </button>
            </div>
          </div>

          {/* Active Tab Panel Output */}
          <div className="min-h-[400px]">
            {activeTab === "dashboard" && <Dashboard />}
            {activeTab === "retail" && <StoreDirectory />}
            {activeTab === "map" && <MallMap />}
            {activeTab === "culinary" && <FoodAndCinema />}
            {activeTab === "offers" && <EventsAndOffers />}
            {activeTab === "concierge" && <Concierge />}
          </div>
        </section>

        {/* Visitor Services Overview section (Visual Bento Row) */}
        <section className="py-12 border-t border-zinc-900/60" id="amenities-overview-section">
          <div className="mb-8">
            <span className="text-xs font-mono text-luxury-gold uppercase tracking-widest font-semibold block mb-1">
              Refined Conveniences
            </span>
            <h3 className="font-display font-medium text-white text-xl">Bespoke Guest Services</h3>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            <div className="p-5 rounded-xl bg-zinc-900/20 border border-zinc-800/80">
              <Shield className="w-5 h-5 text-luxury-gold mb-3.5" />
              <h4 className="font-display font-semibold text-white text-sm mb-1.5">Elite Valet Service</h4>
              <p className="text-xs text-zinc-400 leading-relaxed">
                Relinquish parking concerns. Hand keys over to certified valets at the grand portico with dynamic slot confirmation.
              </p>
            </div>

            <div className="p-5 rounded-xl bg-zinc-900/20 border border-zinc-800/80">
              <Compass className="w-5 h-5 text-luxury-gold mb-3.5" />
              <h4 className="font-display font-semibold text-white text-sm mb-1.5">Insignia VIP Lounge</h4>
              <p className="text-xs text-zinc-400 leading-relaxed">
                Quiet luxury chambers featuring complimentary premium beverages, massage armchairs, high-speed Wi-Fi, and visual directories.
              </p>
            </div>

            <div className="p-5 rounded-xl bg-zinc-900/20 border border-zinc-800/80">
              <Users className="w-5 h-5 text-luxury-gold mb-3.5" />
              <h4 className="font-display font-semibold text-white text-sm mb-1.5">Universal Accessibility</h4>
              <p className="text-xs text-zinc-400 leading-relaxed">
                Complimentary motor wheelchair stations, high-contrast guiding carpets, priority elevators, and dedicated assistants.
              </p>
            </div>

            <div className="p-5 rounded-xl bg-zinc-900/20 border border-zinc-800/80">
              <ShoppingBag className="w-5 h-5 text-luxury-gold mb-3.5" />
              <h4 className="font-display font-semibold text-white text-sm mb-1.5">Hands-Free Baggage Drops</h4>
              <p className="text-xs text-zinc-400 leading-relaxed">
                Drop heavy shopping bags at any floor drop station. Our runners consolidate them in the VIP Concierge suite for trunk loading.
              </p>
            </div>
          </div>
        </section>

        {/* Live Visitor Registry & Interactive Reviews section */}
        <section className="py-12 border-t border-zinc-900/60 grid grid-cols-1 lg:grid-cols-12 gap-8 items-start" id="reviews-and-contact-section">
          {/* Form Side */}
          <div className="lg:col-span-5 p-6 rounded-2xl bg-zinc-900/30 border border-zinc-800/80 shadow-xl space-y-6">
            <div>
              <span className="text-xs font-mono text-luxury-gold uppercase tracking-widest font-semibold block mb-1">
                Guestbook Registry
              </span>
              <h4 className="font-display font-medium text-white text-lg">Leave Your Elite Feedback</h4>
              <p className="text-xs text-zinc-400 mt-1">
                Help us keep our service index absolute. Share your reviews of our boutiques, hospitality, or culinary wings.
              </p>
            </div>

            <form onSubmit={handleAddReview} className="space-y-4">
              <div>
                <label className="text-[10px] font-mono text-zinc-400 uppercase block mb-1.5">Your Full Name</label>
                <input
                  type="text"
                  required
                  value={newReview.name}
                  onChange={(e) => setNewReview({ ...newReview, name: e.target.value })}
                  placeholder="e.g. Ramesh Kumar Verma"
                  className="w-full bg-zinc-950 border border-zinc-850 rounded-xl px-4 py-3 text-xs text-white placeholder-zinc-600 focus:outline-none focus:border-luxury-gold/50"
                />
              </div>

              <div>
                <label className="text-[10px] font-mono text-zinc-400 uppercase block mb-1.5">Hospitality Index Rating</label>
                <div className="flex space-x-2">
                  {[1, 2, 3, 4, 5].map((star) => (
                    <button
                      type="button"
                      key={star}
                      onClick={() => setNewReview({ ...newReview, rating: star })}
                      className="p-1 focus:outline-none cursor-pointer"
                    >
                      <Star
                        className={`w-5 h-5 ${
                          star <= newReview.rating ? "fill-luxury-gold text-luxury-gold" : "text-zinc-700 hover:text-zinc-500"
                        }`}
                      />
                    </button>
                  ))}
                </div>
              </div>

              <div>
                <label className="text-[10px] font-mono text-zinc-400 uppercase block mb-1.5">Observations / Feedback</label>
                <textarea
                  required
                  rows={4}
                  value={newReview.comment}
                  onChange={(e) => setNewReview({ ...newReview, comment: e.target.value })}
                  placeholder="Describe your dining, shopping, or multiplex showtime experience..."
                  className="w-full bg-zinc-950 border border-zinc-850 rounded-xl px-4 py-3 text-xs text-white placeholder-zinc-600 focus:outline-none focus:border-luxury-gold/50 resize-none"
                />
              </div>

              {reviewSubmitted && (
                <div className="text-xs text-emerald-400 font-mono text-center">
                  Registry successfully updated with your signature feedback!
                </div>
              )}

              <button
                type="submit"
                className="w-full py-3 rounded-xl bg-luxury-gold text-zinc-950 hover:bg-white transition-all duration-300 font-bold text-xs uppercase tracking-wider flex items-center justify-center space-x-2 cursor-pointer"
              >
                <MessageSquare className="w-4 h-4" />
                <span>Submit Guestbook Record</span>
              </button>
            </form>
          </div>

          {/* Visitor Reviews List */}
          <div className="lg:col-span-7 space-y-4 max-h-[500px] overflow-y-auto pr-2">
            <h4 className="font-display font-medium text-white text-base flex items-center justify-between mb-4 pb-2 border-b border-zinc-900">
              <span>Visitor Reviews</span>
              <span className="text-xs font-mono text-zinc-500 font-normal">Showing {reviews.length} observations</span>
            </h4>

            {reviews.map((rev) => (
              <div key={rev.id} className="p-5 rounded-xl bg-zinc-900/10 border border-zinc-850/60 flex flex-col justify-between">
                <div>
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-xs text-white font-medium">{rev.visitorName}</span>
                    <span className="text-[10px] font-mono text-zinc-500">{rev.date}</span>
                  </div>

                  {/* Stars indicators */}
                  <div className="flex space-x-1 mb-2.5">
                    {Array.from({ length: 5 }).map((_, i) => (
                      <Star
                        key={i}
                        className={`w-3.5 h-3.5 ${
                          i < rev.rating ? "fill-luxury-gold text-luxury-gold" : "text-zinc-800"
                        }`}
                      />
                    ))}
                  </div>

                  <p className="text-xs text-zinc-400 leading-relaxed italic">
                    "{rev.comment}"
                  </p>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Footer */}
        <footer className="mt-auto py-8 border-t border-zinc-900/80 text-center space-y-4">
          <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
            <div className="flex items-center space-x-2">
              <Sparkles className="w-4.5 h-4.5 text-luxury-gold" />
              <span className="text-xs font-mono font-bold text-white tracking-widest uppercase">
                Plaza Mall
              </span>
            </div>
            <p className="text-[11px] text-zinc-500 font-mono">
              Designed after Project Aura • Built for absolute shopping precision • Patna, Bihar
            </p>
          </div>
          <div className="text-[10px] text-zinc-600 font-mono flex flex-wrap items-center justify-center gap-4 border-t border-zinc-950 pt-4">
            <span>VIP Helpdesk: concierge@iconplazamall.com</span>
            <span>•</span>
            <span>Phone Inquiry: +91 621 480 1100</span>
            <span>•</span>
            <span>Hours: 10:00 AM - 10:00 PM</span>
          </div>
        </footer>
      </div>
    </div>
  );
}
