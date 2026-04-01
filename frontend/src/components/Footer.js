



import React from "react";
import { useNavigate } from "react-router-dom";

const quickLinks = [
  { label: "Home",                path: "/"            },
  { label: "Rooms & Suites",      path: "/rooms"       },
  { label: "Gallery",             path: "/#gallery"    },
  { label: "About Us",            path: "/#about"      },
  { label: "Contact Us",          path: "/contact"     },
  { label: "Terms & Conditions",  path: "/terms"       },
  { label: "Privacy Policy",      path: "/privacy"     },
  { label: "Cancellation Policy", path: "/cancellation"},
];

const facilities = [
  "Infinity Pool", "Free WiFi", "Airport Transfer",
  "Private Chef", "Daily Housekeeping", "24/7 Security",
  "Laundry Service", "Garden & Terrace", "Parking",
];

export default function Footer() {
  const navigate = useNavigate();


  return (
    <footer className="bg-[#1a1a1a] text-white">

      {/* ── Map + CTA row ── */}
      <div className="grid grid-cols-1 md:grid-cols-2">

        {/* Google Maps iframe — Ocean Suite, Dona Paula, Goa */}
        <div className="h-64 md:h-80 w-full grayscale hover:grayscale-0 transition-all duration-700">
          <iframe
            title="Ocean Suite Hotel - Dona Paula, Goa"
  src="https://maps.google.com/maps?q=Ocean+Suite+Hotel,Dona+Paula,Goa+403004&output=embed"
            width="100%"
            height="100%"
            style={{ border: 0 }}
            allowFullScreen=""
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
          />
        </div>

        {/* CTA panel */}
        <div className="bg-black flex flex-col items-center justify-center py-14 px-8 text-center">
          <p className="text-xs tracking-[0.4em] uppercase text-gray-500 mb-2">Experience Coastal Luxury</p>
          <h3 className="text-3xl font-light tracking-[0.4em] uppercase mb-1">Ocean Suite</h3>
          <p className="text-xs tracking-[0.3em] text-gray-500 mb-6">Dona Paula · Goa</p>
          <div className="w-10 h-px bg-gray-700 mb-8" />
          
          <button
            onClick={() => navigate("/contact")}
            className="border border-gray-700 text-white text-xs tracking-[0.3em] uppercase px-10 py-3 hover:border-white hover:text-white transition duration-300 w-48"
          >
            Contact Us
          </button>
        </div>
      </div>

      {/* ── Main footer grid ── */}
      <div className="max-w-6xl mx-auto px-8 py-14 grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-10">

        {/* Brand */}
        <div>
          <p className="text-base tracking-[0.4em] uppercase font-light mb-1">Ocean Suite</p>
          <p className="text-[10px] tracking-[0.3em] text-gray-500 uppercase mb-5">Dona Paula · Goa</p>
          <div className="w-8 h-px bg-gray-700 mb-5" />
          <p className="text-xs text-gray-400 leading-relaxed">
            A luxury homestay blending Goan warmth with Italian elegance, nestled in the exclusive Dona Paula coastline since 1990.
          </p>
        </div>

        {/* Quick Links */}
        <div>
          <p className="text-[10px] tracking-[0.3em] uppercase text-gray-500 mb-5">Explore</p>
          <ul className="space-y-3">
            {quickLinks.map((link, i) => (
              <li key={i}>
                <button
                  onClick={() => navigate(link.path)}
                  className="text-xs text-gray-400 hover:text-white transition tracking-wide text-left"
                >
                  {link.label}
                </button>
              </li>
            ))}
          </ul>
        </div>

        {/* Facilities */}
        <div>
          <p className="text-[10px] tracking-[0.3em] uppercase text-gray-500 mb-5">Facilities</p>
          <ul className="space-y-3">
            {facilities.map((f, i) => (
              <li key={i} className="flex items-center gap-2 text-xs text-gray-400 tracking-wide">
                <span className="text-gray-700 text-[10px]">—</span> {f}
              </li>
            ))}
          </ul>
        </div>

        {/* Contact */}
        <div>
          <p className="text-[10px] tracking-[0.3em] uppercase text-gray-500 mb-5">Get In Touch</p>
          <div className="space-y-5 text-xs text-gray-400">

            <div>
              <p className="text-[10px] tracking-widest uppercase text-gray-600 mb-1.5">Address</p>
              <p className="leading-relaxed">
                Chhabra House, Nagalli Hills,<br />
                Bella Vista, Dona Paula,<br />
                Goa 403004, India
              </p>
            </div>

            <div>
              <p className="text-[10px] tracking-widest uppercase text-gray-600 mb-1.5">Phone</p>
              <p className="hover:text-white transition cursor-default">+91 9112365449</p>
              <p className="hover:text-white transition cursor-default">+91 8329812083</p>
            </div>

            <div>
              <p className="text-[10px] tracking-widest uppercase text-gray-600 mb-1.5">Email</p>
              <a
                href="mailto:Oceansuitehotelgoa@gmail.com"
                className="hover:text-white transition break-all"
              >
                Oceansuitehotelgoa@gmail.com
              </a>
            </div>

            <div>
              <p className="text-[10px] tracking-widest uppercase text-gray-600 mb-1.5">Languages</p>
              <p>English </p>
            </div>

          </div>
        </div>
      </div>

      {/* ── Bottom bar ── */}
      <div className="border-t border-gray-800 px-8 py-5">
        <div className="max-w-6xl mx-auto flex flex-col md:flex-row items-center justify-between gap-3 text-[10px] text-gray-600 tracking-widest uppercase">
          <p>© {new Date().getFullYear()} Ocean Suite Hotel · Dona Paula, Goa. All rights reserved.</p>
          <div className="flex gap-6">
            <button onClick={() => navigate("/terms")}        className="hover:text-gray-400 transition">Terms</button>
            <button onClick={() => navigate("/privacy")}      className="hover:text-gray-400 transition">Privacy</button>
            <button onClick={() => navigate("/cancellation")} className="hover:text-gray-400 transition">Cancellation</button>
          </div>
        </div>
      </div>

    </footer>
  );
}
