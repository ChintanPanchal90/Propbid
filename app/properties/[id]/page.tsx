"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { useParams } from "next/navigation";
import Navbar from "../../components/Navbar";
import Footer from "../../components/Footer";
import { supabase } from "../../../lib/supabase";
import { Property } from "../../../lib/types";

function formatPrice(amount: number) {
  if (amount >= 10000000) return `₹${(amount / 10000000).toFixed(2)} Cr`;
  if (amount >= 100000) return `₹${(amount / 100000).toFixed(0)} Lakh`;
  return `₹${amount.toLocaleString("en-IN")}`;
}

const typeColors: Record<string, string> = {
  Residential: "bg-blue-100 text-blue-700",
  Commercial: "bg-purple-100 text-purple-700",
  Plot: "bg-green-100 text-green-700",
};

export default function PropertyDetailPage() {
  const { id } = useParams();
  const [property, setProperty] = useState<Property | null>(null);
  const [similar, setSimilar] = useState<Property[]>([]);
  const [loading, setLoading] = useState(true);
  const [saved, setSaved] = useState(false);
  const [userId, setUserId] = useState<string | null>(null);

  useEffect(() => {
    if (!id) return;

    supabase.from("properties").select("*").eq("id", Number(id)).single().then(({ data }) => {
      if (data) {
        setProperty(data);
        supabase.from("properties").select("*").eq("city", data.city).neq("id", Number(id)).eq("active", true).limit(3).then(({ data: sim }) => setSimilar(sim ?? []));
      }
      setLoading(false);
    });

    supabase.auth.getSession().then(async ({ data: { session } }) => {
      if (!session) return;
      setUserId(session.user.id);
      const { data } = await supabase.from("saved_properties").select("id").eq("user_id", session.user.id).eq("property_id", Number(id)).single();
      setSaved(!!data);
    });
  }, [id]);

  const toggleSave = async () => {
    if (!userId) { window.location.href = "/login"; return; }
    if (saved) {
      setSaved(false);
      await supabase.from("saved_properties").delete().eq("user_id", userId).eq("property_id", Number(id));
    } else {
      setSaved(true);
      await supabase.from("saved_properties").insert({ user_id: userId, property_id: Number(id) });
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen flex flex-col">
        <Navbar />
        <div className="flex-1 flex items-center justify-center bg-slate-50">
          <div className="text-center">
            <div className="w-8 h-8 border-2 border-blue-600 border-t-transparent rounded-full animate-spin mx-auto mb-3" />
            <p className="text-sm text-slate-500">Loading property...</p>
          </div>
        </div>
        <Footer />
      </div>
    );
  }

  if (!property) {
    return (
      <div className="min-h-screen flex flex-col">
        <Navbar />
        <div className="flex-1 flex items-center justify-center bg-slate-50">
          <div className="text-center">
            <p className="text-4xl mb-3">🏠</p>
            <p className="font-semibold text-slate-700">Property not found</p>
            <Link href="/properties" className="mt-4 inline-block text-blue-600 hover:underline text-sm">Back to listings</Link>
          </div>
        </div>
        <Footer />
      </div>
    );
  }

  return (
    <div className="min-h-full flex flex-col">
      <Navbar />
      <main className="flex-1 bg-gray-50">
        {/* Breadcrumb */}
        <div className="bg-white border-b border-gray-100 px-4 py-3">
          <div className="max-w-6xl mx-auto text-sm text-gray-500 flex items-center gap-2">
            <Link href="/" className="hover:text-blue-600">Home</Link>
            <span>/</span>
            <Link href="/properties" className="hover:text-blue-600">Properties</Link>
            <span>/</span>
            <span className="text-gray-900">{property.title}</span>
          </div>
        </div>

        <div className="max-w-6xl mx-auto px-4 py-6 grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Left — Main Details */}
          <div className="lg:col-span-2 space-y-5">
            <div className="bg-gradient-to-br from-blue-100 to-blue-200 rounded-xl h-64 flex items-center justify-center text-blue-400 text-sm font-medium">
              Property Photos Coming Soon
            </div>

            <div className="bg-white rounded-xl border border-gray-100 p-6">
              <div className="flex items-start justify-between mb-2">
                <span className={`text-xs font-medium px-2 py-1 rounded-full ${typeColors[property.type] ?? "bg-gray-100 text-gray-600"}`}>{property.type}</span>
                <span className="text-xs bg-orange-50 text-orange-600 px-2 py-1 rounded-full font-medium">Auction: {property.auction_date}</span>
              </div>
              <h1 className="text-2xl font-bold text-gray-900 mt-3 mb-1">{property.title}</h1>
              <p className="text-gray-500 mb-4">{property.location}</p>

              <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 py-4 border-t border-b border-gray-50">
                {property.bedrooms > 0 && <div className="text-center"><p className="text-xl font-bold text-gray-900">{property.bedrooms}</p><p className="text-xs text-gray-500">Bedrooms</p></div>}
                {property.bathrooms > 0 && <div className="text-center"><p className="text-xl font-bold text-gray-900">{property.bathrooms}</p><p className="text-xs text-gray-500">Bathrooms</p></div>}
                <div className="text-center"><p className="text-xl font-bold text-gray-900">{property.area}</p><p className="text-xs text-gray-500">Area</p></div>
                <div className="text-center"><p className="text-xl font-bold text-gray-900">{property.age}</p><p className="text-xs text-gray-500">Property Age</p></div>
              </div>

              <p className="text-sm text-gray-600 leading-relaxed mt-4">{property.description}</p>
              <div className="flex flex-wrap gap-2 mt-4">
                {(property.highlights ?? []).map((h) => (
                  <span key={h} className="text-xs bg-gray-50 border border-gray-200 text-gray-600 px-3 py-1 rounded-full">{h}</span>
                ))}
              </div>
            </div>

            <div className="bg-white rounded-xl border border-gray-100 p-6">
              <h2 className="font-semibold text-gray-900 mb-4">Property Details</h2>
              <div className="grid grid-cols-2 gap-3 text-sm">
                {[["Floor", property.floor], ["Total Floors", property.total_floors > 0 ? String(property.total_floors) : "N/A"], ["Parking", property.parking], ["Possession", property.possession], ["Property Type", property.type], ["City", property.city]].map(([label, value]) => (
                  <div key={label} className="flex justify-between py-2 border-b border-gray-50">
                    <span className="text-gray-500">{label}</span>
                    <span className="text-gray-900 font-medium">{value}</span>
                  </div>
                ))}
              </div>
            </div>

            <div className="bg-white rounded-xl border border-gray-100 p-6">
              <h2 className="font-semibold text-gray-900 mb-4">Auction Information</h2>
              <div className="grid grid-cols-2 gap-3 text-sm">
                {[["Auctioning Bank", property.bank], ["Bank Branch", property.bank_branch], ["Auction Date", property.auction_date], ["Auction Time", property.auction_time], ["EMD Amount", property.emd], ["EMD Deadline", property.emd_deadline]].map(([label, value]) => (
                  <div key={label} className="flex justify-between py-2 border-b border-gray-50">
                    <span className="text-gray-500">{label}</span>
                    <span className="text-gray-900 font-medium">{value}</span>
                  </div>
                ))}
              </div>
              <div className="mt-4 p-4 bg-amber-50 rounded-lg border border-amber-100">
                <p className="text-sm text-amber-800 font-medium mb-1">What is EMD?</p>
                <p className="text-xs text-amber-700 leading-relaxed">EMD (Earnest Money Deposit) is a refundable security deposit you must submit before participating in the auction. If you don&apos;t win, it is fully refunded.</p>
              </div>
            </div>
          </div>

          {/* Right — Sticky Price */}
          <div className="space-y-4">
            <div className="bg-white rounded-xl border border-gray-100 p-5 shadow-sm sticky top-20">
              <p className="text-xs text-gray-400 mb-1">Reserve Price</p>
              <p className="text-3xl font-bold text-gray-900 mb-1">{formatPrice(property.reserve_price)}</p>
              <p className="text-xs text-gray-500 mb-5">EMD: {property.emd} · Due by {property.emd_deadline}</p>
              <div className="space-y-2">
                <button className="w-full bg-blue-600 text-white py-3 rounded-lg text-sm font-semibold hover:bg-blue-700 transition-colors">Register Interest</button>
                <button onClick={toggleSave} className={`w-full border py-3 rounded-lg text-sm font-medium transition-colors ${saved ? "border-red-200 text-red-600 hover:bg-red-50" : "border-gray-200 text-gray-700 hover:bg-gray-50"}`}>
                  {saved ? "♥ Saved" : "♡ Save Property"}
                </button>
              </div>
              <div className="mt-5 pt-4 border-t border-gray-50 space-y-2 text-sm">
                <p className="font-medium text-gray-700">Bank Contact</p>
                <p className="text-gray-500 text-xs">{property.bank_branch}</p>
                <a href={`mailto:${property.contact_email}`} className="block text-blue-600 text-xs hover:underline">{property.contact_email}</a>
                <a href={`tel:${property.contact_phone}`} className="block text-blue-600 text-xs hover:underline">{property.contact_phone}</a>
              </div>
            </div>

            <div className="bg-white rounded-xl border border-gray-100 p-5">
              <h3 className="font-semibold text-gray-900 mb-3 text-sm">Before You Bid — Checklist</h3>
              <ul className="space-y-2">
                {["Verify title and ownership documents", "Inspect the property in person", "Check for any existing dues/liabilities", "Arrange finance or funds in advance", "Submit EMD before the deadline", "Read the auction notice carefully"].map((item) => (
                  <li key={item} className="flex items-start gap-2 text-xs text-gray-600">
                    <span className="text-green-500 mt-0.5 shrink-0">✓</span>{item}
                  </li>
                ))}
              </ul>
              <Link href="/guide" className="block mt-3 text-xs text-blue-600 hover:underline">Read the full Buyer&apos;s Guide →</Link>
            </div>
          </div>
        </div>

        {/* Similar Properties */}
        {similar.length > 0 && (
          <div className="max-w-6xl mx-auto px-4 pb-10">
            <h2 className="text-lg font-bold text-gray-900 mb-4">Similar Properties in {property.city}</h2>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-5">
              {similar.map((p) => (
                <Link href={`/properties/${p.id}`} key={p.id} className="bg-white rounded-xl border border-gray-100 p-5 hover:shadow-md transition-shadow block">
                  <span className={`text-xs font-medium px-2 py-1 rounded-full ${typeColors[p.type] ?? "bg-gray-100 text-gray-600"}`}>{p.type}</span>
                  <h3 className="font-semibold text-gray-900 mt-2 mb-0.5">{p.title}</h3>
                  <p className="text-sm text-gray-500 mb-2">{p.location}</p>
                  <p className="font-bold text-gray-900">{formatPrice(p.reserve_price)}</p>
                  <p className="text-xs text-orange-600 mt-1">{p.auction_date}</p>
                </Link>
              ))}
            </div>
          </div>
        )}
      </main>
      <Footer />
    </div>
  );
}
