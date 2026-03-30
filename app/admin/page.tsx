"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import { supabase } from "../../lib/supabase";
import { Property } from "../../lib/types";

const emptyForm = {
  title: "",
  location: "",
  city: "",
  bank: "",
  bank_branch: "",
  reserve_price: "",
  auction_date: "",
  auction_time: "",
  type: "Residential",
  emd: "",
  emd_deadline: "",
  area: "",
  possession: "",
  floor: "",
  total_floors: "",
  bedrooms: "",
  bathrooms: "",
  parking: "",
  age: "",
  description: "",
  contact_email: "",
  contact_phone: "",
  highlights: "",
  active: true,
};

type FormData = typeof emptyForm;

export default function AdminPage() {
  const router = useRouter();
  const [properties, setProperties] = useState<Property[]>([]);
  const [loading, setLoading] = useState(true);
  const [showForm, setShowForm] = useState(false);
  const [editId, setEditId] = useState<number | null>(null);
  const [form, setForm] = useState<FormData>(emptyForm);
  const [saving, setSaving] = useState(false);
  const [message, setMessage] = useState("");
  const [deleteConfirm, setDeleteConfirm] = useState<number | null>(null);

  useEffect(() => {
    supabase.auth.getSession().then(({ data: { session } }) => {
      if (!session) {
        router.push("/login");
        return;
      }
      loadProperties();
    });
  }, []);

  async function loadProperties() {
    setLoading(true);
    const { data } = await supabase
      .from("properties")
      .select("*")
      .order("created_at", { ascending: false });
    setProperties(data ?? []);
    setLoading(false);
  }

  function openAddForm() {
    setEditId(null);
    setForm(emptyForm);
    setShowForm(true);
    setMessage("");
  }

  function openEditForm(p: Property) {
    setEditId(p.id);
    setForm({
      title: p.title,
      location: p.location,
      city: p.city,
      bank: p.bank,
      bank_branch: p.bank_branch,
      reserve_price: String(p.reserve_price),
      auction_date: p.auction_date,
      auction_time: p.auction_time,
      type: p.type,
      emd: p.emd,
      emd_deadline: p.emd_deadline,
      area: p.area,
      possession: p.possession,
      floor: p.floor,
      total_floors: String(p.total_floors),
      bedrooms: String(p.bedrooms),
      bathrooms: String(p.bathrooms),
      parking: p.parking,
      age: p.age,
      description: p.description,
      contact_email: p.contact_email,
      contact_phone: p.contact_phone,
      highlights: (p.highlights ?? []).join(", "),
      active: p.active,
    });
    setShowForm(true);
    setMessage("");
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setSaving(true);
    setMessage("");

    const payload = {
      title: form.title,
      location: form.location,
      city: form.city,
      bank: form.bank,
      bank_branch: form.bank_branch,
      reserve_price: Number(form.reserve_price),
      auction_date: form.auction_date,
      auction_time: form.auction_time,
      type: form.type,
      emd: form.emd,
      emd_deadline: form.emd_deadline,
      area: form.area,
      possession: form.possession,
      floor: form.floor,
      total_floors: Number(form.total_floors) || 0,
      bedrooms: Number(form.bedrooms) || 0,
      bathrooms: Number(form.bathrooms) || 0,
      parking: form.parking,
      age: form.age,
      description: form.description,
      contact_email: form.contact_email,
      contact_phone: form.contact_phone,
      highlights: form.highlights ? form.highlights.split(",").map((h) => h.trim()).filter(Boolean) : [],
      active: form.active,
    };

    if (editId !== null) {
      const { error } = await supabase.from("properties").update(payload).eq("id", editId);
      if (error) {
        setMessage("Error saving: " + error.message);
      } else {
        setMessage("Property updated successfully.");
        setShowForm(false);
        loadProperties();
      }
    } else {
      const { error } = await supabase.from("properties").insert(payload);
      if (error) {
        setMessage("Error saving: " + error.message);
      } else {
        setMessage("Property added successfully.");
        setShowForm(false);
        loadProperties();
      }
    }

    setSaving(false);
  }

  async function toggleActive(p: Property) {
    await supabase.from("properties").update({ active: !p.active }).eq("id", p.id);
    setProperties((prev) => prev.map((x) => x.id === p.id ? { ...x, active: !x.active } : x));
  }

  async function deleteProperty(id: number) {
    await supabase.from("saved_properties").delete().eq("property_id", id);
    await supabase.from("properties").delete().eq("id", id);
    setProperties((prev) => prev.filter((x) => x.id !== id));
    setDeleteConfirm(null);
  }

  const Field = ({ label, name, type = "text", required = false, placeholder = "" }: { label: string; name: keyof FormData; type?: string; required?: boolean; placeholder?: string }) => (
    <div>
      <label className="block text-xs font-medium text-gray-600 mb-1">{label}{required && <span className="text-red-500 ml-0.5">*</span>}</label>
      <input
        type={type}
        value={String(form[name])}
        onChange={(e) => setForm((f) => ({ ...f, [name]: e.target.value }))}
        required={required}
        placeholder={placeholder}
        className="w-full px-3 py-2 border border-gray-200 rounded-lg text-sm outline-none focus:ring-2 focus:ring-blue-500"
      />
    </div>
  );

  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />
      <main className="flex-1 bg-gray-50">
        <div className="bg-white border-b border-gray-100 px-4 py-5">
          <div className="max-w-6xl mx-auto flex items-center justify-between">
            <div>
              <h1 className="text-xl font-bold text-gray-900">Admin Panel</h1>
              <p className="text-sm text-gray-500 mt-0.5">{properties.length} total properties</p>
            </div>
            <button
              onClick={openAddForm}
              className="bg-blue-600 text-white px-4 py-2 rounded-lg text-sm font-semibold hover:bg-blue-700 transition-colors"
            >
              + Add Property
            </button>
          </div>
        </div>

        <div className="max-w-6xl mx-auto px-4 py-6">

          {/* Add / Edit Form */}
          {showForm && (
            <div className="bg-white rounded-xl border border-gray-100 p-6 mb-6 shadow-sm">
              <div className="flex items-center justify-between mb-5">
                <h2 className="font-bold text-gray-900">{editId !== null ? "Edit Property" : "Add New Property"}</h2>
                <button onClick={() => setShowForm(false)} className="text-gray-400 hover:text-gray-600 text-xl">×</button>
              </div>

              {message && (
                <div className={`mb-4 px-4 py-3 rounded-lg text-sm ${message.startsWith("Error") ? "bg-red-50 text-red-700" : "bg-green-50 text-green-700"}`}>
                  {message}
                </div>
              )}

              <form onSubmit={handleSubmit} className="space-y-5">
                {/* Basic Info */}
                <div>
                  <p className="text-xs font-semibold text-gray-400 uppercase tracking-wider mb-3">Basic Info</p>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <Field label="Property Title" name="title" required placeholder="e.g. 3BHK Apartment in Andheri West" />
                    <Field label="Location / Area" name="location" required placeholder="e.g. Andheri West, Mumbai" />
                    <Field label="City" name="city" required placeholder="e.g. Mumbai" />
                    <div>
                      <label className="block text-xs font-medium text-gray-600 mb-1">Property Type <span className="text-red-500">*</span></label>
                      <select value={form.type} onChange={(e) => setForm((f) => ({ ...f, type: e.target.value }))} className="w-full px-3 py-2 border border-gray-200 rounded-lg text-sm bg-white outline-none focus:ring-2 focus:ring-blue-500">
                        <option>Residential</option>
                        <option>Commercial</option>
                        <option>Plot</option>
                      </select>
                    </div>
                  </div>
                </div>

                {/* Bank Info */}
                <div>
                  <p className="text-xs font-semibold text-gray-400 uppercase tracking-wider mb-3">Bank Info</p>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <Field label="Bank Name" name="bank" required placeholder="e.g. SBI" />
                    <Field label="Bank Branch" name="bank_branch" required placeholder="e.g. SBI Andheri West Branch" />
                    <Field label="Contact Email" name="contact_email" type="email" placeholder="branch@sbi.co.in" />
                    <Field label="Contact Phone" name="contact_phone" placeholder="e.g. 022-12345678" />
                  </div>
                </div>

                {/* Auction Info */}
                <div>
                  <p className="text-xs font-semibold text-gray-400 uppercase tracking-wider mb-3">Auction Info</p>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <Field label="Reserve Price (₹)" name="reserve_price" type="number" required placeholder="e.g. 5000000" />
                    <Field label="EMD Amount" name="emd" required placeholder="e.g. ₹2.5 Lakh" />
                    <Field label="Auction Date" name="auction_date" required placeholder="e.g. 15 Apr 2025" />
                    <Field label="Auction Time" name="auction_time" placeholder="e.g. 11:00 AM – 1:00 PM" />
                    <Field label="EMD Deadline" name="emd_deadline" placeholder="e.g. 10 Apr 2025" />
                    <Field label="Possession" name="possession" placeholder="e.g. As-is" />
                  </div>
                </div>

                {/* Property Details */}
                <div>
                  <p className="text-xs font-semibold text-gray-400 uppercase tracking-wider mb-3">Property Details</p>
                  <div className="grid grid-cols-2 sm:grid-cols-3 gap-4">
                    <Field label="Area" name="area" placeholder="e.g. 1,200 sq.ft" />
                    <Field label="Bedrooms" name="bedrooms" type="number" placeholder="0 for N/A" />
                    <Field label="Bathrooms" name="bathrooms" type="number" placeholder="0 for N/A" />
                    <Field label="Floor" name="floor" placeholder="e.g. 3rd" />
                    <Field label="Total Floors" name="total_floors" type="number" placeholder="0 for N/A" />
                    <Field label="Parking" name="parking" placeholder="e.g. 1 Covered" />
                    <Field label="Property Age" name="age" placeholder="e.g. 8 years" />
                  </div>
                </div>

                {/* Description & Highlights */}
                <div>
                  <p className="text-xs font-semibold text-gray-400 uppercase tracking-wider mb-3">Description & Highlights</p>
                  <div className="space-y-4">
                    <div>
                      <label className="block text-xs font-medium text-gray-600 mb-1">Description</label>
                      <textarea
                        value={form.description}
                        onChange={(e) => setForm((f) => ({ ...f, description: e.target.value }))}
                        rows={3}
                        placeholder="Describe the property..."
                        className="w-full px-3 py-2 border border-gray-200 rounded-lg text-sm outline-none focus:ring-2 focus:ring-blue-500 resize-none"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-medium text-gray-600 mb-1">Highlights (comma-separated)</label>
                      <input
                        type="text"
                        value={form.highlights}
                        onChange={(e) => setForm((f) => ({ ...f, highlights: e.target.value }))}
                        placeholder="e.g. Near Metro, Gated Society, Clear Title"
                        className="w-full px-3 py-2 border border-gray-200 rounded-lg text-sm outline-none focus:ring-2 focus:ring-blue-500"
                      />
                    </div>
                    <div className="flex items-center gap-3">
                      <input
                        type="checkbox"
                        id="active"
                        checked={form.active}
                        onChange={(e) => setForm((f) => ({ ...f, active: e.target.checked }))}
                        className="w-4 h-4 rounded border-gray-300 text-blue-600"
                      />
                      <label htmlFor="active" className="text-sm text-gray-700 font-medium">Mark as Active (visible on site)</label>
                    </div>
                  </div>
                </div>

                <div className="flex gap-3 pt-2">
                  <button type="submit" disabled={saving} className="bg-blue-600 text-white px-6 py-2.5 rounded-lg text-sm font-semibold hover:bg-blue-700 transition-colors disabled:opacity-60">
                    {saving ? "Saving..." : editId !== null ? "Save Changes" : "Add Property"}
                  </button>
                  <button type="button" onClick={() => setShowForm(false)} className="px-6 py-2.5 rounded-lg text-sm font-medium border border-gray-200 text-gray-700 hover:bg-gray-50 transition-colors">
                    Cancel
                  </button>
                </div>
              </form>
            </div>
          )}

          {/* Properties Table */}
          {loading ? (
            <div className="space-y-3">
              {[...Array(5)].map((_, i) => <div key={i} className="bg-white rounded-xl h-16 animate-pulse border border-gray-100" />)}
            </div>
          ) : properties.length === 0 ? (
            <div className="text-center py-20 text-gray-400">
              <p className="text-4xl mb-3">🏠</p>
              <p className="font-medium text-gray-600">No properties yet</p>
              <p className="text-sm mt-1">Click &quot;Add Property&quot; to get started</p>
            </div>
          ) : (
            <div className="space-y-3">
              {properties.map((p) => (
                <div key={p.id} className="bg-white rounded-xl border border-gray-100 p-4 flex flex-col sm:flex-row sm:items-center gap-3">
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-2 mb-0.5">
                      <span className={`inline-block w-2 h-2 rounded-full ${p.active ? "bg-green-400" : "bg-gray-300"}`} />
                      <h3 className="font-semibold text-gray-900 truncate">{p.title}</h3>
                    </div>
                    <p className="text-xs text-gray-500">{p.bank} · {p.location} · Auction: {p.auction_date}</p>
                  </div>
                  <div className="flex items-center gap-2 flex-wrap">
                    <span className={`text-xs px-2 py-1 rounded-full font-medium ${p.active ? "bg-green-50 text-green-700" : "bg-gray-100 text-gray-500"}`}>
                      {p.active ? "Active" : "Inactive"}
                    </span>
                    <button
                      onClick={() => toggleActive(p)}
                      className="text-xs px-3 py-1.5 rounded-lg border border-gray-200 text-gray-600 hover:bg-gray-50 transition-colors"
                    >
                      {p.active ? "Deactivate" : "Activate"}
                    </button>
                    <button
                      onClick={() => openEditForm(p)}
                      className="text-xs px-3 py-1.5 rounded-lg border border-blue-200 text-blue-600 hover:bg-blue-50 transition-colors"
                    >
                      Edit
                    </button>
                    {deleteConfirm === p.id ? (
                      <div className="flex items-center gap-1">
                        <span className="text-xs text-red-600">Sure?</span>
                        <button onClick={() => deleteProperty(p.id)} className="text-xs px-2 py-1 bg-red-600 text-white rounded-lg hover:bg-red-700">Yes</button>
                        <button onClick={() => setDeleteConfirm(null)} className="text-xs px-2 py-1 border border-gray-200 text-gray-600 rounded-lg hover:bg-gray-50">No</button>
                      </div>
                    ) : (
                      <button
                        onClick={() => setDeleteConfirm(p.id)}
                        className="text-xs px-3 py-1.5 rounded-lg border border-red-200 text-red-600 hover:bg-red-50 transition-colors"
                      >
                        Delete
                      </button>
                    )}
                  </div>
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
