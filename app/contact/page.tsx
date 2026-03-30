"use client";

import Link from "next/link";
import { useState } from "react";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";

const contactOptions = [
  {
    icon: "📧",
    title: "Email Us",
    detail: "hello@propbid.in",
    description: "We reply within 24 hours on business days.",
    href: "mailto:hello@propbid.in",
  },
  {
    icon: "💬",
    title: "WhatsApp",
    detail: "+91 98765 43210",
    description: "Mon–Sat, 10am to 6pm IST.",
    href: "https://wa.me/919876543210",
  },
  {
    icon: "🏢",
    title: "Office",
    detail: "Mumbai, Maharashtra",
    description: "Visit by appointment only.",
    href: "#",
  },
];

const faqs = [
  {
    q: "Is PropBid free to use?",
    a: "Yes, browsing and saving properties is completely free. We may introduce premium features in the future.",
  },
  {
    q: "Does PropBid help me participate in the auction?",
    a: "PropBid helps you find properties and understand the process. The actual auction is conducted by the bank directly — we provide the bank's contact details on every listing.",
  },
  {
    q: "How often are listings updated?",
    a: "We update listings daily by pulling data from bank websites and official auction portals.",
  },
  {
    q: "I found an error in a listing — how do I report it?",
    a: "Use the contact form on this page or email us at hello@propbid.in with the property ID and what seems incorrect. We'll verify and fix it within 24 hours.",
  },
];

export default function ContactPage() {
  const [form, setForm] = useState({ name: "", email: "", subject: "", message: "" });
  const [loading, setLoading] = useState(false);
  const [sent, setSent] = useState(false);
  const [error, setError] = useState("");

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    setForm({ ...form, [e.target.name]: e.target.value });
    setError("");
  };

  const handleSubmit = async (e: React.SyntheticEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (!form.name || !form.email || !form.message) {
      setError("Please fill in your name, email, and message.");
      return;
    }
    setLoading(true);
    // Simulate sending — real email integration can be added later
    await new Promise((r) => setTimeout(r, 1200));
    setLoading(false);
    setSent(true);
  };

  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />

      <main className="flex-1 bg-slate-50">
        {/* Header */}
        <div className="bg-white border-b border-slate-200 px-4 py-12 text-center">
          <p className="text-xs font-semibold text-blue-700 uppercase tracking-widest mb-2">Get in Touch</p>
          <h1 className="text-3xl font-bold text-slate-900 mb-2">Contact Us</h1>
          <p className="text-slate-500 max-w-md mx-auto text-sm">
            Have a question about a property, the auction process, or PropBid? We&apos;re here to help.
          </p>
        </div>

        <div className="max-w-5xl mx-auto px-4 py-10 space-y-10">
          {/* Contact Options */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            {contactOptions.map((opt) => (
              <a
                key={opt.title}
                href={opt.href}
                className="bg-white rounded-2xl border border-slate-200 p-5 text-center hover:shadow-md hover:border-blue-200 transition-all"
              >
                <div className="text-3xl mb-3">{opt.icon}</div>
                <h3 className="font-semibold text-slate-900 mb-0.5">{opt.title}</h3>
                <p className="text-blue-600 text-sm font-medium mb-1">{opt.detail}</p>
                <p className="text-xs text-slate-400">{opt.description}</p>
              </a>
            ))}
          </div>

          {/* Contact Form + FAQ */}
          <div className="grid grid-cols-1 lg:grid-cols-5 gap-6">
            {/* Form */}
            <div className="lg:col-span-3 bg-white rounded-2xl border border-slate-200 p-6">
              <h2 className="font-bold text-slate-900 text-lg mb-5">Send us a message</h2>

              {sent ? (
                <div className="text-center py-8">
                  <div className="w-14 h-14 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
                    <span className="text-2xl">✅</span>
                  </div>
                  <h3 className="font-semibold text-slate-900 mb-1">Message sent!</h3>
                  <p className="text-sm text-slate-500">We&apos;ll get back to you within 24 hours.</p>
                  <button
                    onClick={() => { setSent(false); setForm({ name: "", email: "", subject: "", message: "" }); }}
                    className="mt-4 text-sm text-blue-600 hover:underline"
                  >
                    Send another message
                  </button>
                </div>
              ) : (
                <>
                  {error && (
                    <div className="mb-4 p-3 bg-red-50 border border-red-100 rounded-lg text-sm text-red-700">
                      {error}
                    </div>
                  )}
                  <form className="space-y-4" onSubmit={handleSubmit}>
                    <div className="flex gap-3">
                      <div className="flex-1">
                        <label className="block text-sm font-medium text-gray-700 mb-1">Name</label>
                        <input
                          type="text"
                          name="name"
                          value={form.name}
                          onChange={handleChange}
                          placeholder="Your name"
                          className="w-full px-4 py-2.5 border border-gray-200 rounded-lg text-sm outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                        />
                      </div>
                      <div className="flex-1">
                        <label className="block text-sm font-medium text-gray-700 mb-1">Email</label>
                        <input
                          type="email"
                          name="email"
                          value={form.email}
                          onChange={handleChange}
                          placeholder="you@example.com"
                          className="w-full px-4 py-2.5 border border-gray-200 rounded-lg text-sm outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                        />
                      </div>
                    </div>

                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-1">Subject</label>
                      <select
                        name="subject"
                        value={form.subject}
                        onChange={handleChange}
                        className="w-full px-4 py-2.5 border border-gray-200 rounded-lg text-sm outline-none focus:ring-2 focus:ring-blue-500 bg-white text-gray-700"
                      >
                        <option value="">Select a topic</option>
                        <option>Question about a property</option>
                        <option>Auction process help</option>
                        <option>Report incorrect listing</option>
                        <option>Partnership or business</option>
                        <option>Technical issue</option>
                        <option>Other</option>
                      </select>
                    </div>

                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-1">Message</label>
                      <textarea
                        name="message"
                        value={form.message}
                        onChange={handleChange}
                        placeholder="Write your message here..."
                        rows={5}
                        className="w-full px-4 py-2.5 border border-gray-200 rounded-lg text-sm outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent resize-none"
                      />
                    </div>

                    <button
                      type="submit"
                      disabled={loading}
                      className="w-full bg-blue-700 text-white py-3 rounded-lg text-sm font-semibold hover:bg-blue-800 transition-colors disabled:opacity-60 disabled:cursor-not-allowed"
                    >
                      {loading ? "Sending..." : "Send Message"}
                    </button>
                  </form>
                </>
              )}
            </div>

            {/* FAQ */}
            <div className="lg:col-span-2 space-y-4">
              <h2 className="font-bold text-slate-900 text-lg">Common Questions</h2>
              {faqs.map((faq) => (
                <div key={faq.q} className="bg-white rounded-xl border border-slate-200 p-4">
                  <p className="text-sm font-semibold text-slate-900 mb-1">{faq.q}</p>
                  <p className="text-sm text-slate-500 leading-relaxed">{faq.a}</p>
                </div>
              ))}
              <p className="text-xs text-slate-400 pt-2">
                More questions?{" "}
                <Link href="/guide" className="text-blue-600 hover:underline">
                  Read our full Buyer&apos;s Guide
                </Link>
              </p>
            </div>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
}
