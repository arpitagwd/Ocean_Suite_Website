import React, { useState, useEffect } from "react";
import { useParams, useNavigate, Link } from "react-router-dom";
import Slider from "react-slick";
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";
import {
  FaWifi, FaCoffee, FaTv, FaSnowflake, FaBath, FaCar, FaUtensils,
  FaHeart, FaRegHeart, FaShare, FaMapMarkerAlt, FaChevronRight,
} from "react-icons/fa";
import SidebarBooking from "../components/SidebarBooking";
import { useAuth } from "../context/AuthContext";

import suite3 from "../assets/imgroomview.jpeg";
import suite1 from "../assets/bedroom.jpeg";
import suite2 from "../assets/sittingroom.jpeg";

const suitesData = [
  {
    id: "suite1",
    name: "Ocean View Suite",
    images: [suite1, suite1, suite1],
    description: "Luxury suite with sea-facing views, balcony, and European decor. Wake up to the sound of waves and unwind in your private outdoor seating area as the sun sets over the horizon.",
    occupancy: "2 Adults + 1 Child",
    size: "45 m²",
    bed: "King Bed",
    view: "Sea View",
    floor: "4th – 6th Floor",
    amenities: ["wifi", "ac", "tv", "coffee", "bath", "parking", "breakfast"],
    inclusions: [
      "Daily Breakfast for 2",
      "Welcome Drink on Arrival",
      "Complimentary Airport Transfer",
      "Evening Turndown Service",
      "Access to Rooftop Pool & Spa",
    ],
    price: 3500,
    rating: 4.8,
    reviewCount: 124,
    badge: "#1 Suite in Goa",
    roomsLeft: 2,
    viewers: 5,
    distances: [
      { place: "Goa International Airport", time: "25 min", icon: "✈️" },
      { place: "Calangute Beach",           time: "5 min",  icon: "🏖️" },
      { place: "Anjuna Flea Market",        time: "15 min", icon: "🛍️" },
      { place: "Basilica of Bom Jesus",     time: "30 min", icon: "⛪" },
    ],
    reviews: [
      { user: "Alice",  rating: 5, date: "Feb 2025", comment: "Amazing stay with breathtaking views! The staff was incredibly attentive." },
      { user: "John",   rating: 4, date: "Jan 2025", comment: "Very comfortable beds and great location. Would definitely come back." },
      { user: "Priya",  rating: 5, date: "Dec 2024", comment: "Best hotel experience I've had. The breakfast spread was phenomenal." },
    ],
    policies: {
      checkIn: "2:00 PM",
      checkOut: "11:00 AM",
      cancellation: "Free cancellation up to 48 hours before check-in",
      smoking: "No smoking inside",
      pets: "No pets allowed",
    },
  },
  {
    id: "suite2",
    name: "Hillside Retreat",
    images: [suite2, suite2, suite2],
    description: "Relax on the hillside with serene views and stylish interiors.",
    occupancy: "2 Adults",
    size: "40 m²",
    bed: "Queen Bed",
    view: "Hillside View",
    floor: "2nd – 3rd Floor",
    amenities: ["wifi", "ac", "tv", "coffee", "bath", "breakfast"],
    inclusions: ["Daily Breakfast for 2", "Welcome Drink on Arrival", "Access to Rooftop Pool"],
    price: 3000,
    rating: 4.6,
    reviewCount: 87,
    badge: "Best Value",
    roomsLeft: 4,
    viewers: 3,
    distances: [
      { place: "Goa International Airport", time: "25 min", icon: "✈️" },
      { place: "Calangute Beach",           time: "8 min",  icon: "🏖️" },
    ],
    reviews: [],
    policies: {
      checkIn: "2:00 PM",
      checkOut: "11:00 AM",
      cancellation: "Free cancellation up to 48 hours before check-in",
      smoking: "No smoking inside",
      pets: "No pets allowed",
    },
  },
  {
    id: "suite3",
    name: "Family Suite",
    images: [suite3, suite3, suite3],
    description: "Ideal for families, with 2 bedrooms, lounge area, and sea-facing terrace.",
    occupancy: "4 Adults + 2 Children",
    size: "80 m²",
    bed: "2 Queen Beds",
    view: "Sea & Garden View",
    floor: "5th – 7th Floor",
    amenities: ["wifi", "ac", "tv", "coffee", "bath", "parking", "breakfast"],
    inclusions: [
      "Daily Breakfast for 4",
      "Kids' Welcome Pack",
      "Complimentary Airport Transfer",
      "Access to Pool & Kids' Club",
      "Evening Turndown Service",
    ],
    price: 6500,
    rating: 4.9,
    reviewCount: 203,
    badge: "Most Popular",
    roomsLeft: 1,
    viewers: 8,
    distances: [
      { place: "Goa International Airport", time: "25 min", icon: "✈️" },
      { place: "Calangute Beach",           time: "5 min",  icon: "🏖️" },
      { place: "Anjuna Flea Market",        time: "15 min", icon: "🛍️" },
    ],
    reviews: [
      { user: "Emma",    rating: 5, date: "Mar 2025", comment: "Perfect for our family vacation, very spacious!" },
      { user: "Michael", rating: 4, date: "Feb 2025", comment: "Kids loved it, great views and amazing pool." },
    ],
    policies: {
      checkIn: "2:00 PM",
      checkOut: "11:00 AM",
      cancellation: "Free cancellation up to 48 hours before check-in",
      smoking: "No smoking inside",
      pets: "Pets not allowed",
    },
  },
];

const amenityIcons = {
  wifi: <FaWifi />, ac: <FaSnowflake />, tv: <FaTv />,
  coffee: <FaCoffee />, bath: <FaBath />, parking: <FaCar />, breakfast: <FaUtensils />,
};

const amenityLabels = {
  wifi: "Free WiFi", ac: "Air Conditioning", tv: "Smart TV",
  coffee: "Coffee Maker", bath: "Bathtub", parking: "Free Parking", breakfast: "Breakfast",
};

function RoomDetails() {
  const { id }       = useParams();
  const navigate     = useNavigate();
  const { user }     = useAuth();

  const suite  = suitesData.find((s) => s.id === id);
  const similar = suitesData.filter((s) => s.id !== id);

  const [wishlisted,    setWishlisted]    = useState(false);
  const [showAllPhotos, setShowAllPhotos] = useState(false);
  const [viewerCount,   setViewerCount]   = useState(suite?.viewers || 0);
  const [copied,        setCopied]        = useState(false);

  // Simulate live viewer count fluctuating
  useEffect(() => {
    const interval = setInterval(() => {
      setViewerCount(v => Math.max(2, Math.min(12, v + (Math.random() > 0.5 ? 1 : -1))));
    }, 7000);
    return () => clearInterval(interval);
  }, []);

  if (!suite) return <div className="p-10 text-center text-xl">Suite not found.</div>;

  function handleShare() {
    navigator.clipboard.writeText(window.location.href);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  }

  const sliderSettings = {
    dots: true, infinite: true, speed: 500,
    slidesToShow: 1, slidesToScroll: 1, arrows: true,
  };

  return (
    <div className="bg-white min-h-screen">

      {/* ── Breadcrumb ── */}
      <div className="max-w-6xl mx-auto px-6 pt-24 pb-3">
        <nav className="flex items-center gap-2 text-xs text-gray-400 tracking-wide">
          <Link to="/" className="hover:text-black transition">Home</Link>
          <FaChevronRight size={8} />
          <Link to="/rooms" className="hover:text-black transition">Suites</Link>
          <FaChevronRight size={8} />
          <span className="text-black">{suite.name}</span>
        </nav>
      </div>

      <div className="max-w-6xl mx-auto px-6 pb-32">

        {/* ── Photo Mosaic ── */}
        <div className="relative mb-10 rounded-2xl overflow-hidden">
          {/* Mobile slider */}
          <div className="md:hidden">
            <Slider {...sliderSettings}>
              {suite.images.map((img, idx) => (
                <div key={idx}>
                  <img src={img} alt={suite.name} className="w-full h-72 object-cover" />
                </div>
              ))}
            </Slider>
          </div>

          {/* Desktop mosaic */}
          <div className="hidden md:grid grid-cols-4 grid-rows-2 gap-2 h-[480px]">
            <div className="col-span-2 row-span-2">
              <img src={suite.images[0]} alt={suite.name} className="w-full h-full object-cover" />
            </div>
            <div className="col-span-1 row-span-1">
              <img src={suite.images[1]} alt={suite.name} className="w-full h-full object-cover" />
            </div>
            <div className="col-span-1 row-span-1">
              <img src={suite.images[2]} alt={suite.name} className="w-full h-full object-cover" />
            </div>
            <div className="col-span-1 row-span-1">
              <img src={suite.images[1]} alt={suite.name} className="w-full h-full object-cover" />
            </div>
            <div className="col-span-1 row-span-1 relative">
              <img src={suite.images[2]} alt={suite.name} className="w-full h-full object-cover" />
              <button
                onClick={() => setShowAllPhotos(true)}
                className="absolute inset-0 bg-black/50 text-white flex items-center justify-center text-sm tracking-widest hover:bg-black/60 transition"
              >
                View All Photos
              </button>
            </div>
          </div>

          {/* Share + Wishlist */}
          <div className="absolute top-4 right-4 flex gap-2 z-10">
            <button
              onClick={handleShare}
              className="bg-white/90 backdrop-blur-sm px-4 py-2 rounded-full text-xs tracking-widest flex items-center gap-2 shadow hover:bg-white transition"
            >
              <FaShare size={11} />
              {copied ? "Copied!" : "Share"}
            </button>
            <button
              onClick={() => setWishlisted(w => !w)}
              className="bg-white/90 backdrop-blur-sm px-4 py-2 rounded-full text-xs tracking-widest flex items-center gap-2 shadow hover:bg-white transition"
            >
              {wishlisted ? <FaHeart size={11} className="text-red-500" /> : <FaRegHeart size={11} />}
              {wishlisted ? "Saved" : "Save"}
            </button>
          </div>
        </div>

        {/* Full-screen photo modal */}
        {showAllPhotos && (
          <div className="fixed inset-0 bg-black z-[200] overflow-y-auto">
            <button
              onClick={() => setShowAllPhotos(false)}
              className="fixed top-6 right-8 text-white text-3xl z-[201] hover:opacity-70"
            >✕</button>
            <div className="max-w-4xl mx-auto py-16 px-6 grid grid-cols-1 gap-4">
              {[...suite.images, ...suite.images].map((img, idx) => (
                <img key={idx} src={img} alt={`${suite.name} ${idx + 1}`} className="w-full rounded-xl" />
              ))}
            </div>
          </div>
        )}

        {/* ── Main 2-col layout ── */}
        <div className="flex flex-col md:flex-row gap-12">

          {/* LEFT */}
          <div className="md:w-2/3 space-y-10">

            {/* Title + social proof */}
            <div>
              <p className="text-xs tracking-[0.3em] uppercase text-gray-400 mb-1 flex items-center gap-1">
                <FaMapMarkerAlt size={10} /> Ocean Suite · Goa
              </p>
              <div className="flex items-start justify-between flex-wrap gap-3">
                <h1 className="text-4xl font-light tracking-wide">{suite.name}</h1>
                {suite.badge && (
                  <span className="text-xs tracking-widest bg-black text-white px-3 py-1.5 rounded-full self-start mt-1">
                    {suite.badge}
                  </span>
                )}
              </div>

              {/* Rating row */}
              <div className="flex items-center gap-4 mt-3 flex-wrap text-sm">
                <span className="text-yellow-400">{"★".repeat(Math.floor(suite.rating))}</span>
                <span className="font-semibold">{suite.rating}</span>
                <span className="text-gray-400 text-xs">({suite.reviewCount} reviews)</span>
                <span className="text-gray-200">|</span>
                <span className="text-xs text-gray-500">{suite.floor}</span>
                <span className="text-gray-200">|</span>
                <span className="text-xs text-gray-500">{suite.size}</span>
              </div>

              {/* Urgency badges */}
              <div className="flex items-center gap-3 mt-4 flex-wrap">
                {suite.roomsLeft <= 3 && (
                  <span className="text-xs bg-red-50 text-red-600 border border-red-200 px-3 py-1.5 rounded-full">
                    🔥 Only {suite.roomsLeft} room{suite.roomsLeft !== 1 ? "s" : ""} left
                  </span>
                )}
                <span className="text-xs bg-gray-50 text-gray-500 border border-gray-200 px-3 py-1.5 rounded-full">
                  👁 {viewerCount} people viewing right now
                </span>
              </div>

              <p className="text-gray-500 leading-relaxed mt-5">{suite.description}</p>
            </div>

            {/* Quick stats */}
            <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
              {[
                { label: "Occupancy", value: suite.occupancy },
                { label: "Room Size", value: suite.size },
                { label: "Bed Type",  value: suite.bed },
                { label: "View",      value: suite.view },
              ].map((s, i) => (
                <div key={i} className="bg-[#f5f5f5] rounded-xl px-4 py-4">
                  <p className="text-[10px] tracking-widest uppercase text-gray-400 mb-1">{s.label}</p>
                  <p className="text-sm font-semibold">{s.value}</p>
                </div>
              ))}
            </div>

            {/* What's Included */}
            <div>
              <p className="text-xs tracking-[0.3em] uppercase text-gray-400 mb-3">What's Included</p>
              <div className="bg-[#f5f5f5] rounded-xl p-5 grid grid-cols-1 md:grid-cols-2 gap-2">
                {suite.inclusions.map((item, i) => (
                  <div key={i} className="flex items-center gap-2 text-sm text-gray-700">
                    <span className="text-green-500 font-bold text-xs">✓</span>
                    {item}
                  </div>
                ))}
              </div>
            </div>

            {/* Amenities */}
            <div>
              <p className="text-xs tracking-[0.3em] uppercase text-gray-400 mb-3">Amenities</p>
              <div className="flex flex-wrap gap-3">
                {suite.amenities.map((a) => (
                  <div key={a} className="flex items-center gap-2 bg-[#f5f5f5] px-4 py-2.5 rounded-full text-sm">
                    <span className="text-gray-500 text-xs">{amenityIcons[a]}</span>
                    <span className="text-gray-700">{amenityLabels[a]}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Location */}
            <div>
              <p className="text-xs tracking-[0.3em] uppercase text-gray-400 mb-3">Location & Distances</p>
              <div className="bg-[#f5f5f5] rounded-xl p-5">
                <p className="text-sm font-semibold mb-4 flex items-center gap-2">
                  <FaMapMarkerAlt className="text-gray-500" />
                  Ocean Suite, Calangute, Goa 403516
                </p>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                  {suite.distances.map((d, i) => (
                    <div key={i} className="flex items-center justify-between bg-white rounded-lg px-4 py-3 text-sm shadow-sm">
                      <span className="flex items-center gap-2 text-gray-600">
                        <span>{d.icon}</span>{d.place}
                      </span>
                      <span className="text-xs font-semibold tracking-wide ml-2 whitespace-nowrap">{d.time}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Policies */}
            <div>
              <p className="text-xs tracking-[0.3em] uppercase text-gray-400 mb-3">Policies</p>
              <div className="bg-[#f5f5f5] rounded-xl p-5 space-y-2">
                {Object.entries(suite.policies).map(([key, val], i) => (
                  <div key={i} className="flex justify-between text-sm border-b border-gray-200 pb-2 last:border-0 last:pb-0">
                    <span className="text-gray-400 capitalize">{key.replace(/([A-Z])/g, " $1")}</span>
                    <span className="text-gray-700 font-medium text-right ml-4">{val}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Reviews */}
            <div>
              <div className="flex items-center justify-between mb-4">
                <p className="text-xs tracking-[0.3em] uppercase text-gray-400">Guest Reviews</p>
                <div className="flex items-center gap-2">
                  <span className="text-2xl font-light">{suite.rating}</span>
                  <div>
                    <p className="text-yellow-400 text-sm leading-none">{"★".repeat(Math.floor(suite.rating))}</p>
                    <p className="text-[10px] text-gray-400">{suite.reviewCount} reviews</p>
                  </div>
                </div>
              </div>
              {suite.reviews.length ? (
                <div className="space-y-4">
                  {suite.reviews.map((r, idx) => (
                    <div key={idx} className="bg-[#f5f5f5] rounded-xl p-5">
                      <div className="flex items-center justify-between mb-2">
                        <div className="flex items-center gap-3">
                          <div className="w-8 h-8 rounded-full bg-black text-white flex items-center justify-center text-xs font-semibold">
                            {r.user[0]}
                          </div>
                          <div>
                            <p className="font-semibold text-sm">{r.user}</p>
                            <p className="text-[10px] text-gray-400">{r.date}</p>
                          </div>
                        </div>
                        <p className="text-yellow-400 text-sm">{"★".repeat(r.rating)}{"☆".repeat(5 - r.rating)}</p>
                      </div>
                      <p className="text-gray-600 text-sm leading-relaxed">{r.comment}</p>
                    </div>
                  ))}
                </div>
              ) : (
                <p className="text-gray-400 text-sm">No reviews yet. Be the first to review!</p>
              )}
            </div>

            {/* Similar Rooms */}
            <div>
              <p className="text-xs tracking-[0.3em] uppercase text-gray-400 mb-4">You May Also Like</p>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                {similar.map((s) => (
                  <div
                    key={s.id}
                    onClick={() => navigate(`/rooms/${s.id}`)}
                    className="bg-[#f5f5f5] rounded-2xl overflow-hidden shadow-sm hover:shadow-lg hover:-translate-y-1 transition duration-300 cursor-pointer"
                  >
                    <img src={s.images[0]} alt={s.name} className="w-full h-44 object-cover" />
                    <div className="p-4">
                      <div className="flex items-center justify-between mb-1">
                        <p className="font-semibold text-sm">{s.name}</p>
                        <span className="text-xs text-gray-400">{s.size}</span>
                      </div>
                      <p className="text-xs text-gray-400 mb-3">{s.bed} · {s.view}</p>
                      <div className="flex items-center justify-between">
                        <div>
                          <span className="text-lg font-light">₹{s.price.toLocaleString()}</span>
                          <span className="text-xs text-gray-400"> / night</span>
                        </div>
                        <div className="flex items-center gap-1 text-xs text-gray-500">
                          <span className="text-yellow-400">★</span> {s.rating}
                        </div>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>

          </div>

          {/* RIGHT: Sidebar */}
          <div className="md:w-1/3">
            <div className="sticky top-24">
              <SidebarBooking pricePerNight={suite.price} roomName={suite.name} />
            </div>
          </div>

        </div>
      </div>

      {/* ── Sticky Mobile Bottom Bar ── */}
      <div className="fixed bottom-0 left-0 right-0 md:hidden bg-white border-t border-gray-200 px-6 py-4 z-50 flex items-center justify-between shadow-2xl">
        <div>
          <p className="text-xs text-gray-400 tracking-wide">Per night</p>
          <p className="text-xl font-semibold">₹{suite.price.toLocaleString()}</p>
        </div>
        <button
          onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
          className="bg-black text-white px-8 py-3 text-xs tracking-widest rounded-xl hover:bg-gray-900 transition"
        >
          Reserve Now
        </button>
      </div>

    </div>
  );
}

export default RoomDetails;
