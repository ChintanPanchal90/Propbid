import Link from "next/link";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";

const stats = [
  { value: "1,200+", label: "Active Auctions" },
  { value: "50+", label: "Banks Listed" },
  { value: "28", label: "States Covered" },
  { value: "10,000+", label: "Users Registered" },
];

const values = [
  {
    icon: "🔍",
    title: "Transparency",
    description: "Every listing on PropBid comes directly from official bank sources. No middlemen, no hidden information.",
  },
  {
    icon: "📚",
    title: "Education First",
    description: "We believe anyone should be able to participate in bank auctions — not just experienced investors. That's why we built our plain-English Buyer's Guide.",
  },
  {
    icon: "🔒",
    title: "Trust & Safety",
    description: "We verify every listing and clearly highlight risks so you can make informed decisions before bidding a single rupee.",
  },
  {
    icon: "🇮🇳",
    title: "Built for India",
    description: "Designed specifically for the Indian bank auction ecosystem — SARFAESI, DRT, EMD, and all the processes that matter here.",
  },
];

const team = [
  {
    name: "Priya Mehta",
    role: "Co-founder & CEO",
    background: "Former banker at SBI with 12 years in NPA recovery. Saw firsthand how hard it was for ordinary buyers to access auction properties.",
  },
  {
    name: "Arjun Nair",
    role: "Co-founder & CTO",
    background: "Software engineer with 8 years of experience building fintech products. Previously at Zerodha and Razorpay.",
  },
  {
    name: "Sneha Kulkarni",
    role: "Head of Data",
    background: "Real estate data specialist. Leads our property verification and bank data integration efforts.",
  },
];

export default function AboutPage() {
  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />

      <main className="flex-1">
        {/* Hero */}
        <section className="bg-slate-900 text-white py-20 px-4 text-center relative overflow-hidden">
          <div className="absolute inset-0 opacity-10"
            style={{ backgroundImage: "radial-gradient(circle at 1px 1px, white 1px, transparent 0)", backgroundSize: "32px 32px" }}
          />
          <div className="relative max-w-3xl mx-auto">
            <h1 className="text-4xl md:text-5xl font-bold mb-4">Our Mission</h1>
            <p className="text-slate-300 text-lg leading-relaxed">
              PropBid exists to make bank auction properties accessible to every Indian — not just wealthy investors or industry insiders. We bring transparency, education, and trust to a market that has long been confusing and opaque.
            </p>
          </div>
        </section>

        {/* Stats */}
        <section className="bg-blue-700 py-8 px-4">
          <div className="max-w-4xl mx-auto grid grid-cols-2 md:grid-cols-4 gap-6 text-white text-center">
            {stats.map((s) => (
              <div key={s.label}>
                <p className="text-3xl font-bold">{s.value}</p>
                <p className="text-blue-200 text-sm mt-0.5">{s.label}</p>
              </div>
            ))}
          </div>
        </section>

        {/* Story */}
        <section className="py-16 px-4 bg-white">
          <div className="max-w-3xl mx-auto">
            <p className="text-xs font-semibold text-blue-700 uppercase tracking-widest mb-2">Our Story</p>
            <h2 className="text-2xl md:text-3xl font-bold text-slate-900 mb-6">Why We Built PropBid</h2>
            <div className="space-y-4 text-slate-600 leading-relaxed">
              <p>
                In 2024, our co-founder Priya was helping her family find an affordable flat in Mumbai. After months of searching, a colleague mentioned bank auctions — properties sold by SBI and HDFC at significant discounts. The opportunity sounded too good to be true.
              </p>
              <p>
                It wasn&apos;t. But the process was a nightmare. Information was scattered across dozens of bank websites, buried in PDF notices, and filled with legal jargon. She almost missed a great deal simply because she couldn&apos;t find the auction date in time.
              </p>
              <p>
                That experience became the seed of PropBid. We built the platform we wished had existed — one place to find all bank auction properties across India, with clear information, plain-language explanations, and tools to track properties you&apos;re interested in.
              </p>
              <p>
                Today, PropBid lists auctions from over 50 banks across 28 states, and helps thousands of buyers find properties every month.
              </p>
            </div>
          </div>
        </section>

        {/* Values */}
        <section className="py-16 px-4 bg-slate-50">
          <div className="max-w-5xl mx-auto">
            <div className="text-center mb-10">
              <p className="text-xs font-semibold text-blue-700 uppercase tracking-widest mb-2">What We Stand For</p>
              <h2 className="text-2xl md:text-3xl font-bold text-slate-900">Our Values</h2>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
              {values.map((v) => (
                <div key={v.title} className="bg-white rounded-2xl border border-slate-200 p-6">
                  <div className="w-10 h-10 bg-blue-50 rounded-xl flex items-center justify-center text-xl mb-4">
                    {v.icon}
                  </div>
                  <h3 className="font-semibold text-slate-900 mb-2">{v.title}</h3>
                  <p className="text-sm text-slate-500 leading-relaxed">{v.description}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Team */}
        <section className="py-16 px-4 bg-white">
          <div className="max-w-5xl mx-auto">
            <div className="text-center mb-10">
              <p className="text-xs font-semibold text-blue-700 uppercase tracking-widest mb-2">The People</p>
              <h2 className="text-2xl md:text-3xl font-bold text-slate-900">Meet the Team</h2>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
              {team.map((member) => (
                <div key={member.name} className="text-center">
                  <div className="w-16 h-16 bg-blue-700 rounded-2xl flex items-center justify-center mx-auto mb-4">
                    <span className="text-white text-2xl font-bold">{member.name.charAt(0)}</span>
                  </div>
                  <h3 className="font-semibold text-slate-900">{member.name}</h3>
                  <p className="text-sm text-blue-600 font-medium mb-2">{member.role}</p>
                  <p className="text-sm text-slate-500 leading-relaxed">{member.background}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* CTA */}
        <section className="bg-gradient-to-br from-blue-700 to-indigo-800 py-16 px-4 text-white text-center">
          <h2 className="text-2xl font-bold mb-3">Ready to Find Your Property?</h2>
          <p className="text-blue-200 mb-6 max-w-md mx-auto text-sm">
            Join thousands of buyers who use PropBid to discover bank auction properties across India.
          </p>
          <div className="flex flex-col sm:flex-row gap-3 justify-center">
            <Link href="/properties" className="bg-white text-blue-700 font-bold px-8 py-3 rounded-xl hover:bg-blue-50 transition-colors">
              Browse Properties
            </Link>
            <Link href="/contact" className="border border-white/30 text-white font-semibold px-8 py-3 rounded-xl hover:bg-white/10 transition-colors">
              Get in Touch
            </Link>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}
