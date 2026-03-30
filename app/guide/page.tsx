import Link from "next/link";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";

const sections = [
  {
    id: "what-is-bank-auction",
    number: "01",
    title: "What is a Bank Auction Property?",
    content: [
      "When someone takes a home loan or business loan from a bank and stops repaying it, the bank has the legal right to take over the property and sell it to recover the money owed.",
      "These properties are sold through a public auction — open to anyone — usually at a price lower than the market rate. This is what we call a 'bank auction property' or 'NPA property' (Non-Performing Asset).",
      "The law that allows banks to do this is called the SARFAESI Act (Securitisation and Reconstruction of Financial Assets and Enforcement of Security Interest Act, 2002). Under this law, banks can auction a property without going to court, which makes the process faster.",
    ],
    callout: {
      type: "tip",
      text: "Bank auction properties can be 10–30% cheaper than market price — but they require careful due diligence before bidding.",
    },
  },
  {
    id: "who-can-buy",
    number: "02",
    title: "Who Can Buy a Bank Auction Property?",
    content: [
      "Any Indian citizen above 18 years of age can participate in a bank auction. NRIs (Non-Resident Indians) can also participate for residential properties.",
      "You do not need any special licence or qualification. However, you must have the funds ready — banks expect full payment within 15 to 30 days of winning the auction.",
      "Both individuals and companies can bid. You can also bid jointly with a partner or family member.",
    ],
    callout: null,
  },
  {
    id: "key-terms",
    number: "03",
    title: "Key Terms You Must Know",
    content: [],
    terms: [
      { term: "Reserve Price", meaning: "The minimum price set by the bank. Bidding starts at this price. You cannot bid below it." },
      { term: "EMD (Earnest Money Deposit)", meaning: "A refundable deposit (usually 5–10% of reserve price) you must pay before the auction to prove you are a serious buyer. If you don't win, it's fully refunded." },
      { term: "NPA (Non-Performing Asset)", meaning: "A loan account where the borrower has not paid for 90+ days. The property attached to such a loan is what gets auctioned." },
      { term: "SARFAESI Act", meaning: "The law that gives banks the power to auction properties without going to court. Most bank auctions happen under this act." },
      { term: "DRT (Debt Recovery Tribunal)", meaning: "A special court for bank loan disputes. Some auctions happen under DRT orders instead of SARFAESI." },
      { term: "Possession Certificate", meaning: "A document showing the bank has taken physical possession of the property before auctioning it." },
      { term: "Encumbrance", meaning: "Any legal claim or liability on a property — like unpaid dues, court orders, or existing mortgages. Always check for encumbrances." },
      { term: "Upset Price", meaning: "Another term for reserve price — the minimum starting bid." },
    ],
    callout: null,
  },
  {
    id: "step-by-step",
    number: "04",
    title: "Step-by-Step: How to Buy a Bank Auction Property",
    content: [],
    steps: [
      { step: "Find a Property", detail: "Browse listings on PropBid or check bank websites and newspapers. Look for properties in your preferred city, within your budget." },
      { step: "Read the Auction Notice", detail: "The bank publishes an official auction notice with all details — reserve price, EMD amount, EMD deadline, auction date, and terms. Read it carefully before doing anything else." },
      { step: "Inspect the Property", detail: "Visit the property physically. Check the condition, neighbourhood, access roads, and any visible issues. Banks sell properties 'as is' — so what you see is what you get." },
      { step: "Check Legal Documents", detail: "Get a lawyer to check the title, ownership history, and any encumbrances. Ensure there are no court disputes or other claims on the property. This step is critical." },
      { step: "Arrange Funds", detail: "You need the full amount ready quickly after winning. Arrange a home loan pre-approval or keep funds liquid. Most banks give 15–30 days to complete payment." },
      { step: "Submit EMD", detail: "Before the auction, submit your EMD (Demand Draft or NEFT) to the bank by the deadline mentioned in the notice. Without EMD, you cannot participate." },
      { step: "Attend the Auction", detail: "Bank auctions are now mostly online (e-auctions). You log in on the auction day and place bids. The highest bidder wins. Auctions typically last 1–2 hours." },
      { step: "Pay the Balance", detail: "If you win, pay 25% of the bid amount the same day. The remaining 75% must be paid within the deadline (usually 15–30 days). If you fail to pay, you lose the EMD." },
      { step: "Get the Sale Certificate", detail: "The bank issues a Sale Certificate — this is your ownership document. Register it at the local Sub-Registrar office to complete the transfer of ownership." },
    ],
    callout: null,
  },
  {
    id: "risks",
    number: "05",
    title: "Risks to Watch Out For",
    content: [
      "Bank auctions offer great deals, but they come with risks that normal property purchases don't have. Here's what to watch out for:",
    ],
    risks: [
      { risk: "Existing Tenant or Occupant", warning: "The previous owner or tenant may still be living in the property. Eviction can take time and legal effort." },
      { risk: "Pending Dues", warning: "Society maintenance fees, electricity dues, water charges, and property taxes may be unpaid. These become your responsibility after purchase." },
      { risk: "Legal Disputes", warning: "Some properties have ongoing court cases. Always verify there are no injunctions or stays on the auction." },
      { risk: "Property Condition", warning: "Properties are sold 'as is'. There may be structural damage, water seepage, or illegal construction that you'll need to fix at your cost." },
      { risk: "No Warranty", warning: "Unlike buying from a builder or individual, banks do not give any warranty on the property condition or title." },
    ],
    callout: {
      type: "warning",
      text: "Always hire a qualified property lawyer before bidding. The cost of legal advice is far less than the risk of buying a disputed property.",
    },
  },
  {
    id: "taxes",
    number: "06",
    title: "Taxes and Charges Involved",
    content: [
      "Buying a bank auction property involves the same taxes as a regular property purchase. Budget for these in addition to the bid amount:",
    ],
    taxes: [
      { name: "Stamp Duty", detail: "5–7% of property value (varies by state). Paid at the time of registration." },
      { name: "Registration Fee", detail: "1% of property value (capped at ₹30,000 in most states)." },
      { name: "GST", detail: "Applicable only on under-construction properties. Completed properties are exempt." },
      { name: "TDS", detail: "If the sale value is above ₹50 Lakh, you must deduct 1% TDS and deposit it with the government." },
      { name: "Society Transfer Charges", detail: "One-time fee charged by the housing society for transferring membership to the new owner." },
    ],
    callout: null,
  },
  {
    id: "faq",
    number: "07",
    title: "Frequently Asked Questions",
    content: [],
    faqs: [
      { q: "Can I take a home loan to buy a bank auction property?", a: "Yes, most banks offer home loans for auction properties. However, the same bank that is auctioning the property may not finance the purchase — approach a different lender." },
      { q: "What happens if no one bids?", a: "If no bids come in, the bank reduces the reserve price and re-auctions the property. This means you may find better deals on second or third attempts." },
      { q: "Is the auction online or in-person?", a: "Most bank auctions today are conducted online through e-auction platforms. You register, get login credentials, and bid from your computer on auction day." },
      { q: "How long does the whole process take?", a: "From finding a property to getting the Sale Certificate typically takes 2–4 months, depending on how quickly you complete due diligence and payment." },
      { q: "Can I back out after winning?", a: "No. If you back out after winning, your EMD is forfeited. The bank re-auctions the property. Only bid if you are genuinely committed and have funds ready." },
      { q: "Are auction properties cheaper than market price?", a: "Usually yes — by 10–30%. However, in prime locations, competition can push prices close to or above market rates. Always know the market value before bidding." },
    ],
    callout: null,
  },
];

export default function GuidePage() {
  return (
    <div className="min-h-full flex flex-col">
      <Navbar />

      <main className="flex-1">
        {/* Hero */}
        <div className="bg-gradient-to-br from-blue-600 to-blue-800 text-white py-14 px-4 text-center">
          <h1 className="text-3xl md:text-4xl font-bold mb-3">Buyer&apos;s Guide to Bank Auction Properties</h1>
          <p className="text-blue-100 max-w-xl mx-auto text-sm leading-relaxed">
            Everything you need to know about buying a bank-auctioned property in India — explained simply, without jargon.
          </p>
        </div>

        <div className="max-w-5xl mx-auto px-4 py-10 grid grid-cols-1 lg:grid-cols-4 gap-8">
          {/* Table of Contents */}
          <aside className="lg:col-span-1">
            <div className="bg-white rounded-xl border border-gray-100 p-4 sticky top-20">
              <p className="text-xs font-semibold text-gray-500 uppercase tracking-wider mb-3">Contents</p>
              <ul className="space-y-1">
                {sections.map((s) => (
                  <li key={s.id}>
                    <a
                      href={`#${s.id}`}
                      className="text-sm text-gray-600 hover:text-blue-600 flex items-start gap-2 py-1"
                    >
                      <span className="text-gray-300 text-xs mt-0.5 shrink-0">{s.number}</span>
                      {s.title}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          </aside>

          {/* Content */}
          <div className="lg:col-span-3 space-y-10">
            {sections.map((s) => (
              <section key={s.id} id={s.id} className="bg-white rounded-xl border border-gray-100 p-6">
                <div className="flex items-center gap-3 mb-4">
                  <span className="text-2xl font-bold text-blue-100">{s.number}</span>
                  <h2 className="text-xl font-bold text-gray-900">{s.title}</h2>
                </div>

                {/* Regular paragraphs */}
                {s.content.map((para, i) => (
                  <p key={i} className="text-sm text-gray-600 leading-relaxed mb-3">{para}</p>
                ))}

                {/* Terms */}
                {"terms" in s && s.terms && (
                  <div className="space-y-3 mt-2">
                    {s.terms.map((t) => (
                      <div key={t.term} className="flex gap-3 p-3 bg-gray-50 rounded-lg">
                        <span className="text-sm font-semibold text-gray-900 w-44 shrink-0">{t.term}</span>
                        <span className="text-sm text-gray-600">{t.meaning}</span>
                      </div>
                    ))}
                  </div>
                )}

                {/* Steps */}
                {"steps" in s && s.steps && (
                  <ol className="space-y-4 mt-2">
                    {s.steps.map((item, i) => (
                      <li key={item.step} className="flex gap-4">
                        <span className="w-7 h-7 rounded-full bg-blue-600 text-white text-xs font-bold flex items-center justify-center shrink-0 mt-0.5">
                          {i + 1}
                        </span>
                        <div>
                          <p className="text-sm font-semibold text-gray-900">{item.step}</p>
                          <p className="text-sm text-gray-600 mt-0.5 leading-relaxed">{item.detail}</p>
                        </div>
                      </li>
                    ))}
                  </ol>
                )}

                {/* Risks */}
                {"risks" in s && s.risks && (
                  <div className="space-y-3 mt-2">
                    {s.risks.map((r) => (
                      <div key={r.risk} className="flex gap-3 p-3 bg-red-50 rounded-lg border border-red-100">
                        <span className="text-red-400 shrink-0 mt-0.5">⚠</span>
                        <div>
                          <p className="text-sm font-semibold text-red-700">{r.risk}</p>
                          <p className="text-sm text-red-600 mt-0.5">{r.warning}</p>
                        </div>
                      </div>
                    ))}
                  </div>
                )}

                {/* Taxes */}
                {"taxes" in s && s.taxes && (
                  <div className="space-y-2 mt-2">
                    {s.taxes.map((t) => (
                      <div key={t.name} className="flex justify-between py-2.5 border-b border-gray-50 text-sm">
                        <span className="font-medium text-gray-900">{t.name}</span>
                        <span className="text-gray-500 text-right max-w-xs">{t.detail}</span>
                      </div>
                    ))}
                  </div>
                )}

                {/* FAQs */}
                {"faqs" in s && s.faqs && (
                  <div className="space-y-4 mt-2">
                    {s.faqs.map((faq) => (
                      <div key={faq.q}>
                        <p className="text-sm font-semibold text-gray-900 mb-1">{faq.q}</p>
                        <p className="text-sm text-gray-600 leading-relaxed">{faq.a}</p>
                      </div>
                    ))}
                  </div>
                )}

                {/* Callout */}
                {s.callout && (
                  <div className={`mt-4 p-4 rounded-lg border text-sm ${s.callout.type === "tip" ? "bg-blue-50 border-blue-100 text-blue-800" : "bg-amber-50 border-amber-100 text-amber-800"}`}>
                    <span className="font-semibold">{s.callout.type === "tip" ? "Tip: " : "Important: "}</span>
                    {s.callout.text}
                  </div>
                )}
              </section>
            ))}

            {/* CTA */}
            <div className="bg-blue-600 rounded-xl p-6 text-white text-center">
              <h3 className="text-lg font-bold mb-2">Ready to Find Your Property?</h3>
              <p className="text-blue-100 text-sm mb-4">Browse verified bank auction listings across India and start saving properties you like.</p>
              <Link
                href="/properties"
                className="inline-block bg-white text-blue-600 font-semibold px-6 py-2.5 rounded-lg text-sm hover:bg-blue-50 transition-colors"
              >
                Browse Properties
              </Link>
            </div>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
}
