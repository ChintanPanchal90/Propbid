"use client";

import Link from "next/link";
import { useState, useRef, useEffect } from "react";
import { useRouter } from "next/navigation";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import { supabase } from "../../lib/supabase";
import { Property } from "../../lib/types";

const cityList = ["Mumbai", "Delhi", "Bengaluru", "Pune", "Hyderabad", "Chennai", "Ahmedabad", "Kolkata", "Jaipur", "Surat", "Lucknow", "Nagpur", "Nashik", "Indore", "Bhopal", "Patna", "Vadodara", "Coimbatore", "Visakhapatnam", "Kochi"];
const cities = ["All Cities", ...cityList];
const types = ["All Types", "Residential", "Commercial", "Plot"];
const priceRanges = [
  { label: "Any Price", min: 0, max: Infinity },
  { label: "Under ₹30 Lakh", min: 0, max: 3000000 },
  { label: "₹30L – ₹75L", min: 3000000, max: 7500000 },
  { label: "₹75L – ₹1.5 Cr", min: 7500000, max: 15000000 },
  { label: "Above ₹1.5 Cr", min: 15000000, max: Infinity },
];

const typeColors: Record<string, string> = {
  Residential: "bg-blue-100 text-blue-700",
  Commercial: "bg-purple-100 text-purple-700",
  Plot: "bg-green-100 text-green-700",
};

function formatPrice(amount: number) {
  if (amount >= 10000000) return `₹${(amount / 10000000).toFixed(1)} Cr`;
  if (amount >= 100000) return `₹${(amount / 100000).toFixed(0)} Lakh`;
  return `₹${amount.toLocaleString("en-IN")}`;
}

export default function PropertiesPage() {
  const router = useRouter();
  const [allProperties, setAllProperties] = useState<Property[]>([]);
  const [banks, setBanks] = useState<string[]>([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState("");
  const [showSuggestions, setShowSuggestions] = useState(false);
  const [city, setCity] = useState("All Cities");
  const [type, setType] = useState("All Types");
  const [bank, setBank] = useState("All Banks");
  const [priceRange, setPriceRange] = useState(0);
  const [sortBy, setSortBy] = useState("date");
  const [saved, setSaved] = useState<number[]>([]);
  const [userId, setUserId] = useState<string | null>(null);
  const searchRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    // Fetch properties from Supabase
    supabase.from("properties").select("*").eq("active", true).then(({ data }) => {
      const props = data ?? [];
      setAllProperties(props);
      const uniqueBanks = [...new Set(props.map((p: Property) => p.bank))].sort();
      setBanks(uniqueBanks);
      setLoading(false);
    });

    // Load user session and saved properties
    supabase.auth.getSession().then(async ({ data: { session } }) => {
      if (!session) return;
      setUserId(session.user.id);
      const { data } = await supabase.from("saved_properties").select("property_id").eq("user_id", session.user.id);
      setSaved((data ?? []).map((r: { property_id: number }) => r.property_id));
    });

    // Click outside to close suggestions
    function handleClickOutside(e: MouseEvent) {
      if (searchRef.current && !searchRef.current.contains(e.target as Node)) {
        setShowSuggestions(false);
      }
    }
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  const citySuggestions = search.length >= 1
    ? cityList.filter((c) => c.toLowerCase().startsWith(search.toLowerCase()))
    : [];

  const locationSuggestions = search.length >= 2
    ? [...new Set(allProperties
        .filter((p) => p.location.toLowerCase().includes(search.toLowerCase()))
        .map((p) => p.location))].slice(0, 4)
    : [];

  const hasSuggestions = citySuggestions.length > 0 || locationSuggestions.length > 0;

  const filtered = allProperties
    .filter((p) => {
      const matchSearch = search === "" || p.title.toLowerCase().includes(search.toLowerCase()) || p.location.toLowerCase().includes(search.toLowerCase()) || p.city.toLowerCase().includes(search.toLowerCase());
      const matchCity = city === "All Cities" || p.city === city;
      const matchType = type === "All Types" || p.type === type;
      const matchBank = bank === "All Banks" || p.bank === bank;
      const range = priceRanges[priceRange];
      const matchPrice = p.reserve_price >= range.min && p.reserve_price <= range.max;
      return matchSearch && matchCity && matchType && matchBank && matchPrice;
    })
    .sort((a, b) => {
      if (sortBy === "price-asc") return a.reserve_price - b.reserve_price;
      if (sortBy === "price-desc") return b.reserve_price - a.reserve_price;
      return 0;
    });

  const toggleSave = async (id: number) => {
    if (!userId) { router.push("/login"); return; }
    if (saved.includes(id)) {
      setSaved((prev) => prev.filter((x) => x !== id));
      await supabase.from("saved_properties").delete().eq("user_id", userId).eq("property_id", id);
    } else {
      setSaved((prev) => [...prev, id]);
      await supabase.from("saved_properties").insert({ user_id: userId, property_id: id });
    }
  };

  return (
    <div className="min-h-full flex flex-col">
      <Navbar />
      <main className="flex-1 bg-gray-50">
        <div className="bg-white border-b border-gray-100 px-4 py-6">
          <div className="max-w-6xl mx-auto">
            <h1 className="text-2xl font-bold text-gray-900">Bank Auction Properties</h1>
            <p className="text-sm text-gray-500 mt-1">{loading ? "Loading..." : `${filtered.length} properties found across India`}</p>
          </div>
        </div>

        <div className="max-w-6xl mx-auto px-4 py-6">
          {/* Filters */}
          <div className="bg-white rounded-xl border border-gray-100 p-4 mb-6 shadow-sm">
            <div className="flex flex-col gap-3">
              {/* Search with autocomplete */}
              <div className="relative" ref={searchRef}>
                <input
                  type="text"
                  placeholder="Search by city, locality, or property name..."
                  value={search}
                  onChange={(e) => { setSearch(e.target.value); setShowSuggestions(true); }}
                  onFocus={() => setShowSuggestions(true)}
                  className="w-full px-4 py-2.5 border border-gray-200 rounded-lg text-sm outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                />
                {showSuggestions && hasSuggestions && (
                  <div className="absolute top-full left-0 right-0 mt-1 bg-white border border-gray-200 rounded-lg shadow-lg z-20 overflow-hidden">
                    {citySuggestions.length > 0 && (
                      <>
                        <div className="px-3 py-1.5 text-xs text-gray-400 font-medium bg-gray-50">Cities</div>
                        {citySuggestions.map((c) => (
                          <button key={c} className="w-full text-left px-4 py-2.5 text-sm text-gray-700 hover:bg-blue-50 hover:text-blue-700 flex items-center gap-2" onMouseDown={() => { setSearch(c); setShowSuggestions(false); }}>
                            <span className="text-gray-400">📍</span> {c}
                          </button>
                        ))}
                      </>
                    )}
                    {locationSuggestions.length > 0 && (
                      <>
                        <div className="px-3 py-1.5 text-xs text-gray-400 font-medium bg-gray-50">Localities</div>
                        {locationSuggestions.map((l) => (
                          <button key={l} className="w-full text-left px-4 py-2.5 text-sm text-gray-700 hover:bg-blue-50 hover:text-blue-700 flex items-center gap-2" onMouseDown={() => { setSearch(l); setShowSuggestions(false); }}>
                            <span className="text-gray-400">🏠</span> {l}
                          </button>
                        ))}
                      </>
                    )}
                  </div>
                )}
              </div>

              {/* Filter Row */}
              <div className="grid grid-cols-2 md:grid-cols-5 gap-2">
                <select value={city} onChange={(e) => setCity(e.target.value)} className="px-3 py-2 border border-gray-200 rounded-lg text-sm bg-white text-gray-700 outline-none focus:ring-2 focus:ring-blue-500">
                  {cities.map((c) => <option key={c}>{c}</option>)}
                </select>
                <select value={type} onChange={(e) => setType(e.target.value)} className="px-3 py-2 border border-gray-200 rounded-lg text-sm bg-white text-gray-700 outline-none focus:ring-2 focus:ring-blue-500">
                  {types.map((t) => <option key={t}>{t}</option>)}
                </select>
                <select value={bank} onChange={(e) => setBank(e.target.value)} className="px-3 py-2 border border-gray-200 rounded-lg text-sm bg-white text-gray-700 outline-none focus:ring-2 focus:ring-blue-500">
                  <option>All Banks</option>
                  {banks.map((b) => <option key={b}>{b}</option>)}
                </select>
                <select value={priceRange} onChange={(e) => setPriceRange(Number(e.target.value))} className="px-3 py-2 border border-gray-200 rounded-lg text-sm bg-white text-gray-700 outline-none focus:ring-2 focus:ring-blue-500">
                  {priceRanges.map((r, i) => <option key={r.label} value={i}>{r.label}</option>)}
                </select>
                <select value={sortBy} onChange={(e) => setSortBy(e.target.value)} className="px-3 py-2 border border-gray-200 rounded-lg text-sm bg-white text-gray-700 outline-none focus:ring-2 focus:ring-blue-500">
                  <option value="date">Sort: Auction Date</option>
                  <option value="price-asc">Price: Low to High</option>
                  <option value="price-desc">Price: High to Low</option>
                </select>
              </div>
            </div>
          </div>

          {/* Results */}
          {loading ? (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
              {[...Array(6)].map((_, i) => <div key={i} className="bg-white rounded-xl h-64 animate-pulse border border-gray-100" />)}
            </div>
          ) : filtered.length === 0 ? (
            <div className="text-center py-20 text-gray-400">
              <p className="text-4xl mb-3">🔍</p>
              <p className="font-medium text-gray-600">No properties found</p>
              <p className="text-sm mt-1">Try adjusting your filters</p>
            </div>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
              {filtered.map((p) => (
                <div key={p.id} className="bg-white rounded-xl border border-gray-100 p-5 hover:shadow-md transition-shadow">
                  <div className="flex items-start justify-between mb-3">
                    <span className={`text-xs font-medium px-2 py-1 rounded-full ${typeColors[p.type] ?? "bg-gray-100 text-gray-600"}`}>{p.type}</span>
                    <button onClick={() => toggleSave(p.id)} className={`text-lg transition-colors ${saved.includes(p.id) ? "text-red-500" : "text-gray-300 hover:text-red-400"}`}>
                      {saved.includes(p.id) ? "♥" : "♡"}
                    </button>
                  </div>
                  <h3 className="font-semibold text-gray-900 mb-0.5">{p.title}</h3>
                  <p className="text-sm text-gray-500 mb-1">{p.location}</p>
                  <p className="text-xs text-gray-400 mb-3">{p.bank} · {p.area}</p>
                  <div className="border-t border-gray-50 pt-3 space-y-1.5">
                    <div className="flex justify-between text-sm">
                      <span className="text-gray-500">Reserve Price</span>
                      <span className="font-semibold text-gray-900">{formatPrice(p.reserve_price)}</span>
                    </div>
                    <div className="flex justify-between text-sm">
                      <span className="text-gray-500">EMD Required</span>
                      <span className="text-gray-700">{p.emd}</span>
                    </div>
                    <div className="flex justify-between text-sm">
                      <span className="text-gray-500">Auction Date</span>
                      <span className="text-orange-600 font-medium">{p.auction_date}</span>
                    </div>
                    <div className="flex justify-between text-sm">
                      <span className="text-gray-500">Possession</span>
                      <span className="text-gray-700">{p.possession}</span>
                    </div>
                  </div>
                  <Link href={`/properties/${p.id}`} className="mt-4 block w-full text-center text-sm text-blue-600 border border-blue-200 rounded-lg py-2 hover:bg-blue-50 transition-colors font-medium">
                    View Full Details
                  </Link>
                </div>
              ))}
            </div>
          )}
        </div>
      </main>
      <Footer />
    </div>
  );
}
