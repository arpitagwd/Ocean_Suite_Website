

import React, { useState, useEffect } from "react";
import { FiMenu, FiX, FiSearch, FiHome } from "react-icons/fi";
import { useNavigate, useLocation } from "react-router-dom";
import ProfileMenu from "./ProfileMenu";

const menuItems = [
  { text: "Hotel Facilities", id: "hotel-facilities" },
  { text: "Gallery",          id: "gallery"           },
  { text: "Experiences",      id: "experiences"       },
  { text: "Suites",           id: "suites"            },
  { text: "About Us",         id: "about"             },
  { text: "Contact Us",       id: "contact"           },
];

const searchItems = [
  "Family Room", "Terrace Suite", "Garden View Suite",
  "Spa Service", "Breakfast", "Infinity Pool",
  "Airport Transfer", "Private Chef",
];

const sectionMap = {
  "Family Room":        "suites",
  "Terrace Suite":      "suites",
  "Garden View Suite":  "suites",
  "Spa Service":        "services",
  "Breakfast":          "services",
  "Infinity Pool":      "hotel-facilities",
  "Airport Transfer":   "services",
  "Private Chef":       "services",
};

function Navbar({ onMenuClick = () => {} }) {
  const [menuOpen,    setMenuOpen]    = useState(false);
  const [searchOpen,  setSearchOpen]  = useState(false);
  const [searchQuery, setSearchQuery] = useState("");
  const [activeSection, setActiveSection] = useState("");
  const [scrolled,    setScrolled]    = useState(false);

  const navigate = useNavigate();
  const location = useLocation();
  const isHome   = location.pathname === "/";

  // Track scroll for navbar shadow + active section
  useEffect(() => {
    function handleScroll() {
      setScrolled(window.scrollY > 20);

      // Active section highlighting
      const offsets = menuItems.map(item => {
        const el = document.getElementById(item.id);
        if (!el) return { id: item.id, top: Infinity };
        return { id: item.id, top: Math.abs(el.getBoundingClientRect().top - 100) };
      });
      const closest = offsets.reduce((a, b) => a.top < b.top ? a : b);
      setActiveSection(closest.id);
    }

    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // ESC closes everything
  useEffect(() => {
    function handleEsc(e) {
      if (e.key === "Escape") { setMenuOpen(false); setSearchOpen(false); }
    }
    window.addEventListener("keydown", handleEsc);
    return () => window.removeEventListener("keydown", handleEsc);
  }, []);

  const filteredSearch = searchItems.filter(item =>
    item.toLowerCase().includes(searchQuery.toLowerCase())
  );

  function handleMenuItemClick(id) {
    setMenuOpen(false);
    if (!isHome) {
      navigate("/");
      setTimeout(() => onMenuClick(id), 600);
    } else {
      onMenuClick(id);
    }
  }

  function handleBookNow() {
    setMenuOpen(false);
    if (!isHome) {
      navigate("/");
      setTimeout(() => onMenuClick("booking"), 600);
    } else {
      onMenuClick("booking");
    }
  }

  return (
    <>
      {/* ── Navbar ── */}
      <nav className={`fixed top-0 w-full bg-[#d9d3cb] px-8 py-4 flex items-center justify-between z-50 transition-shadow duration-300 ${scrolled ? "shadow-lg" : "shadow-md"}`}>

        {/* Left */}
        <div className="flex items-center space-x-5 text-sm tracking-widest">
          <button
            onClick={() => setMenuOpen(true)}
            className="flex items-center space-x-2 hover:opacity-70 transition"
          >
            <FiMenu size={20} />
            <span className="hidden sm:inline text-xs tracking-widest uppercase">Menu</span>
          </button>

          <button
            onClick={() => navigate("/")}
            className="hover:opacity-70 transition-opacity"
            title="Home"
          >
            <FiHome size={18} />
          </button>

          <div className="relative">
            <button onClick={() => setSearchOpen(o => !o)} className="hover:opacity-70 transition">
              <FiSearch size={18} />
            </button>
          </div>
        </div>

        {/* Center — Logo */}
        <div
          className="absolute left-1/2 -translate-x-1/2 text-center cursor-pointer"
          onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
        >
          <p className="text-lg md:text-xl tracking-[0.5em] font-light uppercase">Ocean Suite</p>
          <p className="text-[8px] tracking-[0.3em] text-gray-500 uppercase hidden md:block">Dona Paula · Goa</p>
        </div>

        {/* Right */}
        <div className="flex items-center space-x-4">
          <div className="hidden md:block border-b border-black pb-0.5 text-xs tracking-widest cursor-pointer hover:opacity-70 transition">
            English
          </div>
          <ProfileMenu />
          {/* Book Now CTA */}
          <button
            onClick={handleBookNow}
            className="bg-black text-white text-xs tracking-widest uppercase px-5 py-2 hover:bg-gray-800 transition duration-300 hidden sm:block"
          >
            Book Now
          </button>
        </div>
      </nav>

      {/* ── Search Bar ── */}
      {searchOpen && (
        <div className="fixed top-[64px] w-full bg-white shadow-xl z-40 p-5 flex flex-col items-center border-b border-gray-100">
          <div className="relative w-full max-w-lg">
            <FiSearch className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" size={15} />
            <input
              autoFocus
              type="text"
              placeholder="Search rooms, facilities, services..."
              className="w-full border border-gray-200 pl-10 pr-4 py-2.5 outline-none text-sm rounded-xl focus:border-black transition"
              value={searchQuery}
              onChange={e => setSearchQuery(e.target.value)}
            />
          </div>

          {searchQuery && filteredSearch.length > 0 && (
            <ul className="mt-2 w-full max-w-lg bg-white border border-gray-100 rounded-xl shadow-lg overflow-hidden">
              {filteredSearch.map((item, idx) => (
                <li
                  key={idx}
                  onClick={() => {
                    onMenuClick(sectionMap[item] || "suites");
                    setSearchQuery("");
                    setSearchOpen(false);
                  }}
                  className="py-2.5 px-5 cursor-pointer hover:bg-[#f5f5f5] text-sm border-b border-gray-50 last:border-0 tracking-wide"
                >
                  {item}
                </li>
              ))}
            </ul>
          )}

          {searchQuery && filteredSearch.length === 0 && (
            <p className="mt-3 text-xs text-gray-400 tracking-wide">No results for "{searchQuery}"</p>
          )}
        </div>
      )}

      {/* ── Fullscreen Menu ── */}
      <div className={`fixed inset-0 bg-[#e9e6e2] z-50 transition-all duration-500 overflow-y-auto ${menuOpen ? "opacity-100 visible" : "opacity-0 invisible"}`}>

        {/* Close */}
        <button
          onClick={() => setMenuOpen(false)}
          className="absolute top-6 right-8 p-2 hover:opacity-60 transition"
        >
          <FiX size={26} />
        </button>

        {/* Logo in menu */}
        <div className="absolute top-6 left-1/2 -translate-x-1/2 text-center">
          <p className="text-sm tracking-[0.5em] uppercase font-light">Ocean Suite</p>
          <p className="text-[8px] tracking-[0.3em] text-gray-400 uppercase">Dona Paula · Goa</p>
        </div>

        {/* Menu links */}
        <div className="flex flex-col justify-center items-start min-h-screen pl-12 md:pl-32 space-y-6 pt-20 pb-16">
          {menuItems.map((item, idx) => (
            <button
              key={idx}
              onClick={() => handleMenuItemClick(item.id)}
              className={`text-left text-2xl md:text-3xl font-light tracking-widest hover:translate-x-3 transition-all duration-300 ${
                activeSection === item.id && isHome
                  ? "opacity-100 border-b border-black pb-0.5"
                  : "opacity-60 hover:opacity-100"
              }`}
            >
              {item.text}
            </button>
          ))}

          {/* Book Now in menu */}
          <button
            onClick={handleBookNow}
            className="mt-4 bg-black text-white text-xs tracking-[0.3em] uppercase px-10 py-3 hover:bg-gray-800 transition duration-300"
          >
            Book Now
          </button>
        </div>

        {/* Menu footer */}
        <div className="absolute bottom-8 left-12 md:left-32 flex items-center gap-8 text-xs tracking-widest text-gray-400">
          <span>+91 9112365449</span>
          <span>Oceansuitehotelgoa@gmail.com</span>
        </div>
      </div>
    </>
  );
}

export default Navbar;
