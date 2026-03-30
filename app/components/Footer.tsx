import Link from "next/link";

export default function Footer() {
  return (
    <footer className="bg-slate-900 text-slate-400 pt-12 pb-6 px-4 mt-auto">
      <div className="max-w-6xl mx-auto">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8 mb-10">
          {/* Brand */}
          <div className="col-span-2 md:col-span-1">
            <div className="flex items-center gap-2 mb-3">
              <div className="w-7 h-7 bg-blue-600 rounded-md flex items-center justify-center">
                <span className="text-white text-xs font-bold">PB</span>
              </div>
              <span className="text-white font-bold text-base">PropBid</span>
            </div>
            <p className="text-sm leading-relaxed text-slate-500">
              India&apos;s trusted platform for bank-auctioned properties. Find deals from SBI, HDFC, PNB and 50+ banks.
            </p>
          </div>

          {/* Properties */}
          <div>
            <p className="text-white text-sm font-semibold mb-3">Properties</p>
            <ul className="space-y-2 text-sm">
              <li><Link href="/properties" className="hover:text-white transition-colors">All Properties</Link></li>
              <li><Link href="/properties?type=Residential" className="hover:text-white transition-colors">Residential</Link></li>
              <li><Link href="/properties?type=Commercial" className="hover:text-white transition-colors">Commercial</Link></li>
              <li><Link href="/properties?type=Plot" className="hover:text-white transition-colors">Plots & Land</Link></li>
            </ul>
          </div>

          {/* Learn */}
          <div>
            <p className="text-white text-sm font-semibold mb-3">Learn</p>
            <ul className="space-y-2 text-sm">
              <li><Link href="/guide" className="hover:text-white transition-colors">Buyer&apos;s Guide</Link></li>
              <li><Link href="/guide#key-terms" className="hover:text-white transition-colors">Key Terms</Link></li>
              <li><Link href="/guide#risks" className="hover:text-white transition-colors">Risks to Know</Link></li>
              <li><Link href="/guide#faq" className="hover:text-white transition-colors">FAQ</Link></li>
            </ul>
          </div>

          {/* Company */}
          <div>
            <p className="text-white text-sm font-semibold mb-3">Company</p>
            <ul className="space-y-2 text-sm">
              <li><Link href="/about" className="hover:text-white transition-colors">About</Link></li>
              <li><Link href="/contact" className="hover:text-white transition-colors">Contact</Link></li>
              <li><Link href="/privacy" className="hover:text-white transition-colors">Privacy Policy</Link></li>
              <li><Link href="/terms" className="hover:text-white transition-colors">Terms of Use</Link></li>
            </ul>
          </div>
        </div>

        <div className="border-t border-slate-800 pt-6 flex flex-col sm:flex-row items-center justify-between gap-2 text-xs text-slate-600">
          <p>© 2026 PropBid. All rights reserved.</p>
          <p>For informational purposes only. Always consult a legal expert before bidding.</p>
        </div>
      </div>
    </footer>
  );
}
