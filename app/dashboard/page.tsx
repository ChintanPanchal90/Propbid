"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { supabase } from "../../lib/supabase";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";

const allProperties = [
  { id: 1, title: "2BHK Apartment", location: "Andheri West, Mumbai", bank: "State Bank of India", reservePrice: 4200000, auctionDate: "15 Apr 2026", type: "Residential" },
  { id: 2, title: "Commercial Shop", location: "Connaught Place, Delhi", bank: "Punjab National Bank", reservePrice: 11000000, auctionDate: "18 Apr 2026", type: "Commercial" },
  { id: 3, title: "3BHK Villa", location: "Whitefield, Bengaluru", bank: "HDFC Bank", reservePrice: 7800000, auctionDate: "22 Apr 2026", type: "Residential" },
  { id: 4, title: "Industrial Plot", location: "GIDC, Ahmedabad", bank: "Bank of Baroda", reservePrice: 5500000, auctionDate: "25 Apr 2026", type: "Plot" },
  { id: 5, title: "1BHK Flat", location: "Kothrud, Pune", bank: "Canara Bank", reservePrice: 2800000, auctionDate: "28 Apr 2026", type: "Residential" },
  { id: 6, title: "Office Space", location: "Anna Nagar, Chennai", bank: "Union Bank of India", reservePrice: 9500000, auctionDate: "30 Apr 2026", type: "Commercial" },
  { id: 7, title: "Residential Plot", location: "Baner, Pune", bank: "ICICI Bank", reservePrice: 3500000, auctionDate: "2 May 2026", type: "Plot" },
  { id: 8, title: "4BHK Penthouse", location: "Bandra, Mumbai", bank: "Axis Bank", reservePrice: 22000000, auctionDate: "5 May 2026", type: "Residential" },
  { id: 9, title: "Warehouse", location: "Bhiwandi, Mumbai", bank: "Bank of India", reservePrice: 8500000, auctionDate: "7 May 2026", type: "Commercial" },
  { id: 10, title: "2BHK Flat", location: "Gachibowli, Hyderabad", bank: "State Bank of India", reservePrice: 3800000, auctionDate: "10 May 2026", type: "Residential" },
  { id: 11, title: "Agricultural Land", location: "Nashik Rural", bank: "Maharashtra Gramin Bank", reservePrice: 1500000, auctionDate: "12 May 2026", type: "Plot" },
  { id: 12, title: "3BHK Apartment", location: "Salt Lake, Kolkata", bank: "Allahabad Bank", reservePrice: 5200000, auctionDate: "15 May 2026", type: "Residential" },
];

function formatPrice(amount: number) {
  if (amount >= 10000000) return `₹${(amount / 10000000).toFixed(1)} Cr`;
  return `₹${(amount / 100000).toFixed(0)} Lakh`;
}

const typeStyles: Record<string, string> = {
  Residential: "bg-blue-50 text-blue-700 border-blue-100",
  Commercial: "bg-violet-50 text-violet-700 border-violet-100",
  Plot: "bg-emerald-50 text-emerald-700 border-emerald-100",
};

export default function DashboardPage() {
  const router = useRouter();
  const [user, setUser] = useState<{ id: string; email: string; firstName: string; lastName: string; city: string } | null>(null);
  const [savedIds, setSavedIds] = useState<number[]>([]);
  const [loading, setLoading] = useState(true);
  const [removing, setRemoving] = useState<number | null>(null);

  useEffect(() => {
    supabase.auth.getSession().then(async ({ data: { session } }) => {
      if (!session) {
        router.push("/login");
        return;
      }
      const meta = session.user.user_metadata;
      setUser({
        id: session.user.id,
        email: session.user.email ?? "",
        firstName: meta?.first_name ?? "",
        lastName: meta?.last_name ?? "",
        city: meta?.preferred_city ?? "Not set",
      });

      const { data } = await supabase
        .from("saved_properties")
        .select("property_id")
        .eq("user_id", session.user.id);

      setSavedIds((data ?? []).map((r: { property_id: number }) => r.property_id));
      setLoading(false);
    });
  }, [router]);

  const removeProperty = async (propertyId: number) => {
    if (!user) return;
    setRemoving(propertyId);
    await supabase
      .from("saved_properties")
      .delete()
      .eq("user_id", user.id)
      .eq("property_id", propertyId);
    setSavedIds((prev) => prev.filter((id) => id !== propertyId));
    setRemoving(null);
  };

  const savedProperties = allProperties.filter((p) => savedIds.includes(p.id));

  if (loading) {
    return (
      <div className="min-h-screen flex flex-col">
        <Navbar />
        <div className="flex-1 flex items-center justify-center bg-slate-50">
          <div className="text-center">
            <div className="w-8 h-8 border-2 border-blue-600 border-t-transparent rounded-full animate-spin mx-auto mb-3" />
            <p className="text-sm text-slate-500">Loading your dashboard...</p>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />

      <main className="flex-1 bg-slate-50">
        {/* Header */}
        <div className="bg-white border-b border-slate-200">
          <div className="max-w-6xl mx-auto px-4 py-8">
            <div className="flex items-center gap-4">
              <div className="w-14 h-14 bg-blue-700 rounded-2xl flex items-center justify-center">
                <span className="text-white text-xl font-bold">
                  {user?.firstName?.charAt(0).toUpperCase() ?? "U"}
                </span>
              </div>
              <div>
                <h1 className="text-2xl font-bold text-slate-900">
                  Welcome back, {user?.firstName}!
                </h1>
                <p className="text-sm text-slate-500 mt-0.5">{user?.email}</p>
              </div>
            </div>

            {/* Stats */}
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-4 mt-6">
              <div className="bg-slate-50 rounded-xl p-4 border border-slate-100">
                <p className="text-2xl font-bold text-slate-900">{savedProperties.length}</p>
                <p className="text-sm text-slate-500 mt-0.5">Saved Properties</p>
              </div>
              <div className="bg-slate-50 rounded-xl p-4 border border-slate-100">
                <p className="text-2xl font-bold text-slate-900">{user?.city}</p>
                <p className="text-sm text-slate-500 mt-0.5">Preferred City</p>
              </div>
              <div className="bg-slate-50 rounded-xl p-4 border border-slate-100 col-span-2 sm:col-span-1">
                <p className="text-2xl font-bold text-green-600">Active</p>
                <p className="text-sm text-slate-500 mt-0.5">Account Status</p>
              </div>
            </div>
          </div>
        </div>

        <div className="max-w-6xl mx-auto px-4 py-8 space-y-8">
          {/* Saved Properties */}
          <section>
            <div className="flex items-center justify-between mb-4">
              <h2 className="text-lg font-bold text-slate-900">Saved Properties</h2>
              <Link href="/properties" className="text-sm text-blue-600 font-medium hover:underline">
                Browse more →
              </Link>
            </div>

            {savedProperties.length === 0 ? (
              <div className="bg-white rounded-2xl border border-slate-200 p-10 text-center">
                <p className="text-4xl mb-3">🏠</p>
                <p className="font-semibold text-slate-700 mb-1">No saved properties yet</p>
                <p className="text-sm text-slate-400 mb-5">Click the heart icon on any property to save it here</p>
                <Link
                  href="/properties"
                  className="inline-block bg-blue-700 text-white text-sm font-semibold px-6 py-2.5 rounded-lg hover:bg-blue-800 transition-colors"
                >
                  Browse Properties
                </Link>
              </div>
            ) : (
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
                {savedProperties.map((p) => (
                  <div key={p.id} className="bg-white rounded-2xl border border-slate-200 overflow-hidden hover:shadow-md transition-shadow">
                    <div className="h-32 bg-gradient-to-br from-slate-100 to-slate-200 flex items-end p-3">
                      <span className={`text-xs font-semibold px-2.5 py-1 rounded-full border ${typeStyles[p.type]}`}>
                        {p.type}
                      </span>
                    </div>
                    <div className="p-4">
                      <p className="text-xs text-slate-400 mb-0.5">{p.bank}</p>
                      <h3 className="font-semibold text-slate-900">{p.title}</h3>
                      <p className="text-sm text-slate-500 mt-0.5 mb-3">📍 {p.location}</p>
                      <div className="flex items-center justify-between pt-3 border-t border-slate-100">
                        <div>
                          <p className="text-xs text-slate-400">Reserve Price</p>
                          <p className="font-bold text-slate-900">{formatPrice(p.reservePrice)}</p>
                        </div>
                        <p className="text-sm font-semibold text-orange-600">{p.auctionDate}</p>
                      </div>
                      <div className="flex gap-2 mt-3">
                        <Link
                          href={`/properties/${p.id}`}
                          className="flex-1 text-center text-sm text-blue-600 border border-blue-200 rounded-lg py-2 hover:bg-blue-50 transition-colors font-medium"
                        >
                          View Details
                        </Link>
                        <button
                          onClick={() => removeProperty(p.id)}
                          disabled={removing === p.id}
                          className="px-3 py-2 text-sm text-red-500 border border-red-100 rounded-lg hover:bg-red-50 transition-colors disabled:opacity-50"
                          title="Remove from saved"
                        >
                          {removing === p.id ? "..." : "♥"}
                        </button>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </section>

          {/* Account Details */}
          <section>
            <h2 className="text-lg font-bold text-slate-900 mb-4">Account Details</h2>
            <div className="bg-white rounded-2xl border border-slate-200 divide-y divide-slate-100">
              {[
                { label: "First Name", value: user?.firstName || "—" },
                { label: "Last Name", value: user?.lastName || "—" },
                { label: "Email Address", value: user?.email || "—" },
                { label: "Preferred City", value: user?.city || "Not set" },
                { label: "Account Status", value: "Verified ✓" },
              ].map(({ label, value }) => (
                <div key={label} className="flex items-center justify-between px-5 py-4">
                  <span className="text-sm text-slate-500">{label}</span>
                  <span className="text-sm font-medium text-slate-900">{value}</span>
                </div>
              ))}
            </div>
          </section>
        </div>
      </main>

      <Footer />
    </div>
  );
}
