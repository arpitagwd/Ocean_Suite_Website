
import React, { useState } from "react";
import { FaMapMarkerAlt, FaPhone, FaEnvelope, FaClock, FaChevronRight } from "react-icons/fa";
import { Link } from "react-router-dom";
import { enquiriesAPI } from "../services/api";

const nearbyLandmarks = [
  { place: "Goa International Airport",  time: "25 min", icon: "✈️" },
  { place: "Dona Paula Beach",           time: "5 min",  icon: "🏖️" },
  { place: "Panjim City Centre",         time: "10 min", icon: "🏙️" },
  { place: "Casino Boats",               time: "10 min", icon: "🎰" },
  { place: "Taj Vivanta, Dona Paula",    time: "2 min",  icon: "🏨" },
  { place: "Cidade de Goa",             time: "5 min",  icon: "🏨" },
  { place: "Grand Hyatt Bambolim",       time: "15 min", icon: "🏨" },
  { place: "Miramar Beach",             time: "10 min", icon: "🌊" },
];

export default function ContactPage() {
  const [form,    setForm]    = useState({ name: "", email: "", phone: "", subject: "", message: "" });
  const [sent,    setSent]    = useState(false);
  const [loading, setLoading] = useState(false);
  const [error,   setError]   = useState("");

  async function handleSubmit(e) {
    e.preventDefault();
    setError("");
    setLoading(true);
    try {
      await enquiriesAPI.submit(form);
      setSent(true);
    } catch (err) {
      setError(err.message || "Failed to send message. Please try again.");
    } finally {
      setLoading(false);
    }
  }

  function Field({ label, type = "text", field, placeholder, required = true }) {
    return (
      <div className="flex flex-col">
        <label className="text-[10px] tracking-[0.25em] uppercase text-gray-400 mb-1.5">{label}</label>
        <input
          type={type}
          value={form[field]}
          onChange={e => setForm(f => ({ ...f, [field]: e.target.value }))}
          placeholder={placeholder}
          required={required}
          className="border border-gray-200 px-4 py-2.5 rounded-xl text-sm outline-none focus:border-black transition placeholder:text-gray-300"
        />
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#fafaf9] pt-20">

      {/* Breadcrumb */}
      <div className="max-w-6xl mx-auto px-6 pt-6 pb-3">
        <nav className="flex items-center gap-2 text-xs text-gray-400 tracking-wide">
          <Link to="/" className="hover:text-black transition">Home</Link>
          <FaChevronRight size={8} />
          <span className="text-black">Contact Us</span>
        </nav>
      </div>

      {/* Header */}
      <div className="max-w-6xl mx-auto px-6 py-8">
        <p className="text-xs tracking-[0.4em] uppercase text-gray-400 mb-2">We'd Love to Hear From You</p>
        <h1 className="text-4xl font-light tracking-wide mb-3">Contact Us</h1>
        <div className="w-12 h-px bg-black mb-6" />
        <p className="text-gray-500 text-sm leading-relaxed max-w-xl">
          Whether you have a question about your stay, want to make a special arrangement,
          or simply want to know more — our team is here for you.
        </p>
      </div>

      {/* Full-width map */}
      <div className="w-full h-80 md:h-96 grayscale hover:grayscale-0 transition-all duration-700">
        <iframe
          title="Ocean Suite Hotel Location"
          src="https://maps.google.com/maps?q=Ocean+Suite+Hotel,Dona+Paula,Goa+403004&output=embed"
          width="100%" height="100%" style={{ border: 0 }}
          allowFullScreen="" loading="lazy" referrerPolicy="no-referrer-when-downgrade"
        />
      </div>

      {/* Get Directions */}
      <div className="flex justify-center -mt-5 relative z-10">
        <a
          href="https://maps.app.goo.gl/Yt6n3MpLDzTWEJEw9"
          target="_blank" rel="noopener noreferrer"
          className="bg-black text-white text-xs tracking-[0.3em] uppercase px-8 py-3 shadow-xl hover:bg-gray-900 transition"
        >
          Get Directions →
        </a>
      </div>

      <div className="max-w-6xl mx-auto px-6 py-14 grid grid-cols-1 md:grid-cols-2 gap-14">

        {/* Left: Contact info + distances */}
        <div className="space-y-10">
          <div className="space-y-4">
            <p className="text-xs tracking-[0.3em] uppercase text-gray-400 mb-4">Reach Us</p>
            {[
              { icon: <FaMapMarkerAlt size={14} />, label: "Address",              value: "Chhabra House, Nagalli Hills, Bella Vista,\nDona Paula, Goa 403004, India" },
              { icon: <FaPhone size={13} />,        label: "Phone",                value: "+91 9112365449\n+91 8329812083"                                              },
              { icon: <FaEnvelope size={13} />,     label: "Email",                value: "Oceansuitehotelgoa@gmail.com"                                               },
              { icon: <FaClock size={13} />,        label: "Check-in / Check-out", value: "Check-in from 2:00 PM\nCheck-out by 11:00 AM"                               },
            ].map((item, i) => (
              <div key={i} className="flex items-start gap-4 bg-white rounded-2xl p-5 shadow-sm border border-gray-100">
                <div className="mt-0.5 text-gray-500">{item.icon}</div>
                <div>
                  <p className="text-[10px] tracking-widest uppercase text-gray-400 mb-1">{item.label}</p>
                  <p className="text-sm text-gray-700 leading-relaxed whitespace-pre-line">{item.value}</p>
                </div>
              </div>
            ))}
          </div>

          {/* Distances */}
          <div>
            <p className="text-xs tracking-[0.3em] uppercase text-gray-400 mb-4">Nearby Distances</p>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {nearbyLandmarks.map((d, i) => (
                <div key={i} className="flex items-center justify-between bg-white rounded-xl px-4 py-3 shadow-sm border border-gray-100">
                  <span className="flex items-center gap-2 text-xs text-gray-600">
                    <span>{d.icon}</span><span>{d.place}</span>
                  </span>
                  <span className="text-xs font-semibold ml-2 whitespace-nowrap">{d.time}</span>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Right: Contact form */}
        <div>
          <p className="text-xs tracking-[0.3em] uppercase text-gray-400 mb-6">Send Us a Message</p>

          {sent ? (
            <div className="bg-green-50 border border-green-200 rounded-2xl p-10 text-center">
              <div className="text-4xl mb-4">✉️</div>
              <h3 className="text-xl font-light tracking-wide mb-2">Message Sent!</h3>
              <p className="text-sm text-gray-500 leading-relaxed mb-6">
                Thank you for reaching out. Our team will get back to you within 24 hours.
              </p>
              <button
                onClick={() => { setSent(false); setForm({ name:"", email:"", phone:"", subject:"", message:"" }); }}
                className="text-xs tracking-widest border border-black px-6 py-2 rounded-xl hover:bg-black hover:text-white transition"
              >
                Send Another Message
              </button>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-4 bg-white rounded-2xl p-8 shadow-sm border border-gray-100">

              {error && (
                <div className="bg-red-50 border border-red-200 text-red-500 text-xs px-4 py-3 rounded-xl tracking-wide">
                  ⚠ {error}
                </div>
              )}

              <div className="grid grid-cols-2 gap-4">
                <Field label="Your Name" field="name"  placeholder="John Doe" />
                <Field label="Phone"     field="phone" placeholder="+91 98765 43210" type="tel" required={false} />
              </div>
              <Field label="Email Address" field="email"   placeholder="you@example.com" type="email" />

              <div className="flex flex-col">
                <label className="text-[10px] tracking-[0.25em] uppercase text-gray-400 mb-1.5">Subject</label>
                <select
                  value={form.subject}
                  onChange={e => setForm(f => ({ ...f, subject: e.target.value }))}
                  required
                  className="border border-gray-200 px-4 py-2.5 rounded-xl text-sm outline-none focus:border-black transition bg-white text-gray-700"
                >
                  <option value="">Select a subject...</option>
                  <option>Room Enquiry</option>
                  <option>Booking Assistance</option>
                  <option>Special Arrangements</option>
                  <option>Airport Transfer</option>
                  <option>Group / Event Booking</option>
                  <option>Feedback</option>
                  <option>Other</option>
                </select>
              </div>

              <div className="flex flex-col">
                <label className="text-[10px] tracking-[0.25em] uppercase text-gray-400 mb-1.5">Message</label>
                <textarea
                  value={form.message}
                  onChange={e => setForm(f => ({ ...f, message: e.target.value }))}
                  placeholder="Tell us how we can help you..."
                  required rows={5}
                  className="border border-gray-200 px-4 py-2.5 rounded-xl text-sm outline-none focus:border-black transition resize-none placeholder:text-gray-300"
                />
              </div>

              <button type="submit" disabled={loading}
                className="w-full bg-black text-white py-3 rounded-xl text-xs tracking-[0.25em] uppercase hover:bg-gray-900 transition disabled:bg-gray-300 flex items-center justify-center gap-2"
              >
                {loading ? (
                  <>
                    <span className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                    Sending...
                  </>
                ) : "Send Message"}
              </button>
              <p className="text-[10px] text-center text-gray-400 tracking-wide">
                We typically respond within 24 hours
              </p>
            </form>
          )}
        </div>
      </div>
    </div>
  );
}
