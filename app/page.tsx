"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";
import { supabase } from "../lib/supabase";
import { Property } from "../lib/types";

const stats = [
  { value: "1,200+", label: "Active Auctions" },
  { value: "50+", label: "Banks Listed" },
  { value: "28", label: "States Covered" },
  { value: "₹500Cr+", label: "Properties Listed" },
];

const steps = [
  { icon: "🔍", title: "Search & Filter", description: "Find properties by city, type, bank, or price range — all in one place." },
  { icon: "📋", title: "Learn the Process", description: "New to bank auctions? Our plain-English guide walks you through every step." },
  { icon: "🔔", title: "Save & Get Alerts", description: "Create an account to save properties and get notified of new listings." },
  { icon: "🏆", title: "Bid with Confidence", description: "Use our pre-bid checklist to ensure you're fully prepared before auction day." },
];

const typeStyles: Record<string, string> = {
  Residential: "bg-blue-50 text-blue-700 border-blue-100",
  Commercial: "bg-violet-50 text-violet-700 border-violet-100",
  Plot: "bg-emerald-50 text-emerald-700 border-emerald-100",
};

const banks = ["SBI", "HDFC", "ICICI", "PNB", "BOB", "Canara", "Axis", "Union Bank"];

function formatPrice(amount: number) {
  if (amount >= 10000000) return `₹${(amount / 10000000).toFixed(1)} Cr`;
  return `₹${(amount / 100000).toFixed(0)} Lakh`;
}

export default function Home() {
  const [properties, setProperties] = useState<Property[]>([]);

  useEffect(() => {
    supabase
      .from("properties")
      .select("*")
      .eq("active", true)
      .order("created_at", { ascending: true })
      .limit(6)
      .then(({ data }) => setProperties(data ?? []));
  }, []);

  return (
    <div className="flex flex-col min-h-screen">
      <Navbar />

      <main className="flex-1">
        {/* Hero */}
        <section className="relative bg-slate-900 text-white overflow-hidden">
          <div className="absolute inset-0 opacity-10"
            style={{ backgroundImage: "radial-gradient(circle at 1px 1px, white 1px, transparent 0)", backgroundSize: "32px 32px" }}
          />
          <div className="absolute top-0 left-1/4 w-96 h-96 bg-blue-600 rounded-full blur-3xl opacity-20" />
          <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-indigo-600 rounded-full blur-3xl opacity-20" />

          <div className="relative max-w-4xl mx-auto px-4 py-24 text-center">
            <div className="inline-flex items-center gap-2 bg-white/10 border border-white/20 rounded-full px-4 py-1.5 text-xs text-blue-200 mb-6 backdrop-blur-sm">
              <span className="w-1.5 h-1.5 bg-green-400 rounded-full animate-pulse" />
              1,200+ active bank auctions across India
            </div>
            <h1 className="text-4xl md:text-6xl font-bold leading-tight tracking-tight mb-5">
              Buy Properties
              <span className="block text-blue-400">Below Market Price</span>
            </h1>
            <p className="text-slate-300 text-lg md:text-xl mb-10 max-w-2xl mx-auto leading-relaxed">
              Verified properties auctioned by India&apos;s top banks — SBI, HDFC, PNB and 50+ more. Transparent, legal, and up to 30% cheaper.
            </p>
            <div className="bg-white rounded-2xl p-2 flex flex-col sm:flex-row gap-2 max-w-2xl mx-auto shadow-2xl">
              <input
                type="text"
                placeholder="Search by city — Mumbai, Delhi, Pune..."
                className="flex-1 px-4 py-3 text-slate-800 rounded-xl outline-none text-sm placeholder:text-slate-400"
              />
              <select className="px-4 py-3 text-slate-600 rounded-xl text-sm bg-slate-50 border border-slate-200 outline-none">
                <option>All Types</option>
                <option>Residential</option>
                <option>Commercial</option>
                <option>Plot</option>
              </select>
              <Link href="/properties" className="bg-blue-700 text-white px-7 py-3 rounded-xl text-sm font-semibold hover:bg-blue-800 transition-colors whitespace-nowrap">
                Search
              </Link>
            </div>
            <div className="flex flex-wrap justify-center gap-2 mt-6">
              {["Mumbai", "Delhi", "Bengaluru", "Pune", "Hyderabad", "Chennai"].map((city) => (
                <Link key={city} href={`/properties`} className="text-xs bg-white/10 hover:bg-white/20 border border-white/20 text-slate-300 px-3 py-1.5 rounded-full transition-colors">
                  {city}
                </Link>
              ))}
            </div>
          </div>
        </section>

        {/* Stats Bar */}
        <section className="bg-blue-700 text-white py-6 px-4">
          <div className="max-w-4xl mx-auto grid grid-cols-2 md:grid-cols-4 gap-6">
            {stats.map((s) => (
              <div key={s.label} className="text-center">
                <p className="text-2xl md:text-3xl font-bold">{s.value}</p>
                <p className="text-blue-200 text-xs mt-0.5">{s.label}</p>
              </div>
            ))}
          </div>
        </section>

        {/* Bank Logos */}
        <section className="bg-slate-50 border-b border-slate-100 py-5 px-4">
          <div className="max-w-4xl mx-auto">
            <p className="text-center text-xs text-slate-400 uppercase tracking-widest mb-4">Listings from India&apos;s top banks</p>
            <div className="flex flex-wrap justify-center gap-3">
              {banks.map((bank) => (
                <span key={bank} className="bg-white border border-slate-200 text-slate-600 text-xs font-semibold px-4 py-2 rounded-lg shadow-sm">{bank}</span>
              ))}
              <span className="bg-white border border-slate-200 text-slate-400 text-xs px-4 py-2 rounded-lg shadow-sm">+42 more</span>
            </div>
          </div>
        </section>

        {/* Featured Properties */}
        <section className="py-16 px-4 bg-white">
          <div className="max-w-6xl mx-auto">
            <div className="flex items-end justify-between mb-8">
              <div>
                <p className="text-xs font-semibold text-blue-700 uppercase tracking-widest mb-1">Don&apos;t Miss Out</p>
                <h2 className="text-2xl md:text-3xl font-bold text-slate-900">Upcoming Auctions</h2>
              </div>
              <Link href="/properties" className="text-sm text-blue-700 font-semibold hover:underline hidden sm:block">View all →</Link>
            </div>

            {properties.length === 0 ? (
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
                {[...Array(6)].map((_, i) => (
                  <div key={i} className="bg-slate-100 rounded-2xl h-56 animate-pulse" />
                ))}
              </div>
            ) : (
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
                {properties.map((p) => (
                  <Link href={`/properties/${p.id}`} key={p.id} className="group bg-white rounded-2xl border border-slate-200 overflow-hidden hover:shadow-lg hover:border-blue-200 transition-all">
                    <div className="h-40 bg-gradient-to-br from-slate-100 to-slate-200 relative flex items-end p-3">
                      <span className={`text-xs font-semibold px-2.5 py-1 rounded-full border ${typeStyles[p.type] ?? "bg-gray-50 text-gray-600 border-gray-100"}`}>
                        {p.type}
                      </span>
                    </div>
                    <div className="p-4">
                      <p className="text-xs text-slate-400 mb-1">{p.bank}</p>
                      <h3 className="font-semibold text-slate-900 group-hover:text-blue-700 transition-colors">{p.title}</h3>
                      <p className="text-sm text-slate-500 mt-0.5 mb-3">📍 {p.location}</p>
                      <div className="flex items-center justify-between pt-3 border-t border-slate-100">
                        <div>
                          <p className="text-xs text-slate-400">Reserve Price</p>
                          <p className="font-bold text-slate-900">{formatPrice(p.reserve_price)}</p>
                        </div>
                        <div className="text-right">
                          <p className="text-xs text-slate-400">Auction Date</p>
                          <p className="text-sm font-semibold text-orange-600">{p.auction_date}</p>
                        </div>
                      </div>
                    </div>
                  </Link>
                ))}
              </div>
            )}

            <div className="text-center mt-8">
              <Link href="/properties" className="inline-flex items-center gap-2 bg-blue-700 text-white px-8 py-3 rounded-xl text-sm font-semibold hover:bg-blue-800 transition-colors shadow-sm">
                Browse All Properties →
              </Link>
            </div>
          </div>
        </section>

        {/* How it Works */}
        <section className="py-16 px-4 bg-slate-50">
          <div className="max-w-5xl mx-auto">
            <div className="text-center mb-12">
              <p className="text-xs font-semibold text-blue-700 uppercase tracking-widest mb-2">Simple Process</p>
              <h2 className="text-2xl md:text-3xl font-bold text-slate-900">How PropBid Works</h2>
              <p className="text-slate-500 mt-2 max-w-md mx-auto">Bank auctions made simple — even if you&apos;ve never done this before.</p>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
              {steps.map((step, i) => (
                <div key={step.title} className="bg-white rounded-2xl border border-slate-200 p-5 relative">
                  <div className="w-10 h-10 bg-blue-50 rounded-xl flex items-center justify-center text-xl mb-4">{step.icon}</div>
                  <span className="absolute top-4 right-4 text-3xl font-bold text-slate-100">{i + 1}</span>
                  <h3 className="font-semibold text-slate-900 mb-1.5">{step.title}</h3>
                  <p className="text-sm text-slate-500 leading-relaxed">{step.description}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* CTA */}
        <section className="py-20 px-4 bg-gradient-to-br from-blue-700 to-indigo-800 text-white text-center">
          <div className="max-w-2xl mx-auto">
            <h2 className="text-3xl font-bold mb-3">Never Miss an Auction Again</h2>
            <p className="text-blue-200 mb-8 leading-relaxed">Create a free account to save properties, set price alerts, and get notified when new bank auctions match your city and budget.</p>
            <div className="flex flex-col sm:flex-row gap-3 justify-center">
              <Link href="/signup" className="bg-white text-blue-700 font-bold px-8 py-3.5 rounded-xl hover:bg-blue-50 transition-colors shadow-lg">Create Free Account</Link>
              <Link href="/guide" className="border border-white/30 text-white font-semibold px-8 py-3.5 rounded-xl hover:bg-white/10 transition-colors">Read Buyer&apos;s Guide</Link>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}
