// import React, { useState, useRef, useEffect } from "react";
// import { useNavigate } from "react-router-dom";

// // ── helpers ────────────────────────────────────────────────────────────────
// const MONTHS = ["Jan","Feb","Mar","Apr","May","Jun","Jul","Aug","Sep","Oct","Nov","Dec"];
// const DAYS   = ["Su","Mo","Tu","We","Th","Fr","Sa"];

// function getDaysInMonth(y, m) { return new Date(y, m + 1, 0).getDate(); }
// function getFirstDay(y, m)    { return new Date(y, m, 1).getDay(); }
// function sameDay(a, b)        { return a && b && a.toDateString() === b.toDateString(); }
// function isBetween(d, s, e)   { return s && e && d > s && d < e; }
// function nights(a, b)         { return (!a || !b) ? 0 : Math.round((b - a) / 86400000); }
// function fmt(d)               { return d ? d.toLocaleDateString("en-GB",{day:"2-digit",month:"short"}) : "—"; }

// // ── Mini Calendar ──────────────────────────────────────────────────────────
// function MiniCalendar({ checkin, checkout, onChange, onClose }) {
//   const today = new Date(); today.setHours(0,0,0,0);
//   const [view, setView] = useState({ year: today.getFullYear(), month: today.getMonth() });
//   const [hovered, setHovered] = useState(null);
//   const [step, setStep] = useState(checkin && !checkout ? "checkout" : "checkin");
//   const ref = useRef();

//   useEffect(() => {
//     function handle(e) {
//       if (ref.current && !ref.current.contains(e.target)) onClose();
//     }
//     document.addEventListener("mousedown", handle);
//     return () => document.removeEventListener("mousedown", handle);
//   }, [onClose]);

//   function pick(date) {
//     if (date < today) return;
//     if (step === "checkin") {
//       onChange({ checkin: date, checkout: null });
//       setStep("checkout");
//     } else {
//       if (date <= checkin) { onChange({ checkin: date, checkout: null }); setStep("checkout"); }
//       else { onChange({ checkin, checkout: date }); onClose(); }
//     }
//   }

//   const prev = () => setView(v => { const d = new Date(v.year, v.month-1); return { year: d.getFullYear(), month: d.getMonth() }; });
//   const next = () => setView(v => { const d = new Date(v.year, v.month+1); return { year: d.getFullYear(), month: d.getMonth() }; });

//   const totalDays = getDaysInMonth(view.year, view.month);
//   const firstDay  = getFirstDay(view.year, view.month);
//   const cells = [];
//   for (let i = 0; i < firstDay; i++) cells.push(<div key={`e${i}`}/>);
//   for (let d = 1; d <= totalDays; d++) {
//     const date = new Date(view.year, view.month, d); date.setHours(0,0,0,0);
//     const past = date < today;
//     const isCI = sameDay(date, checkin);
//     const isCO = sameDay(date, checkout);
//     const isHov = sameDay(date, hovered) && step === "checkout" && checkin && date > checkin;
//     const inR  = isBetween(date, checkin, checkout || hovered);

//     let cls = "h-8 w-8 mx-auto flex items-center justify-center text-xs rounded-full transition-all cursor-pointer select-none ";
//     if (past)        cls += "text-gray-300 cursor-not-allowed ";
//     else if (isCI||isCO) cls += "bg-black text-white font-semibold ";
//     else if (isHov)  cls += "bg-gray-600 text-white ";
//     else if (inR)    cls += "bg-gray-200 rounded-none ";
//     else             cls += "hover:bg-gray-100 text-gray-700 ";

//     cells.push(
//       <div key={d} className={cls}
//         onClick={() => !past && pick(date)}
//         onMouseEnter={() => setHovered(date)}
//         onMouseLeave={() => setHovered(null)}
//       >{d}</div>
//     );
//   }

//   return (
//     <div ref={ref} className="absolute top-full left-0 right-0 mt-2 bg-white shadow-2xl rounded-xl z-50 p-4 border border-gray-100">
//       {/* nav */}
//       <div className="flex items-center justify-between mb-3">
//         <button onClick={prev} className="p-1 hover:bg-gray-100 rounded-full transition text-gray-600">‹</button>
//         <span className="text-xs font-semibold tracking-widest uppercase">{MONTHS[view.month]} {view.year}</span>
//         <button onClick={next} className="p-1 hover:bg-gray-100 rounded-full transition text-gray-600">›</button>
//       </div>
//       {/* day headers */}
//       <div className="grid grid-cols-7 mb-1">
//         {DAYS.map(d => <div key={d} className="text-center text-[10px] text-gray-400">{d}</div>)}
//       </div>
//       {/* days */}
//       <div className="grid grid-cols-7 gap-y-1">{cells}</div>
//       {/* hint */}
//       <p className="text-[10px] text-gray-400 tracking-wide mt-3 text-center">
//         {step === "checkin" ? "Pick check-in date" : "Pick check-out date"}
//       </p>
//     </div>
//   );
// }

// // ── SidebarBooking ─────────────────────────────────────────────────────────
// function SidebarBooking({ pricePerNight = 3500, roomName = "Ocean View Suite" }) {
//   const navigate = useNavigate();
//   const [checkin,  setCheckin]  = useState(null);
//   const [checkout, setCheckout] = useState(null);
//   const [adults,   setAdults]   = useState(2);
//   const [children, setChildren] = useState(0);
//   const [calOpen,  setCalOpen]  = useState(false);
//   const [roomType, setRoomType] = useState(roomName);

//   const n = nights(checkin, checkout);
//   const total = n * pricePerNight;

//   function handleBook() {
//     navigate("/rooms", {
//       state: { checkin: checkin?.toISOString(), checkout: checkout?.toISOString(), adults, children, roomType }
//     });
//   }

//   function Stepper({ label, value, onInc, onDec, min = 0 }) {
//     return (
//       <div className="flex items-center justify-between">
//         <span className="text-sm text-gray-600">{label}</span>
//         <div className="flex items-center gap-3">
//           <button onClick={onDec} disabled={value <= min}
//             className="w-7 h-7 rounded-full border border-gray-300 flex items-center justify-center text-sm disabled:opacity-30 hover:border-black transition">−</button>
//           <span className="text-sm font-semibold w-4 text-center">{value}</span>
//           <button onClick={onInc}
//             className="w-7 h-7 rounded-full border border-gray-300 flex items-center justify-center text-sm hover:border-black transition">+</button>
//         </div>
//       </div>
//     );
//   }

//   return (
//     <div className="bg-white rounded-2xl shadow-xl border border-gray-100 overflow-visible">

//       {/* Price header */}
//       <div className="bg-black text-white px-6 py-5 rounded-t-2xl">
//         <p className="text-xs tracking-[0.3em] uppercase text-gray-400 mb-1">Starting from</p>
//         <div className="flex items-end gap-2">
//           <span className="text-3xl font-light">₹{pricePerNight.toLocaleString()}</span>
//           <span className="text-gray-400 text-sm mb-1">/ night</span>
//         </div>
//         {n > 0 && (
//           <div className="mt-3 pt-3 border-t border-gray-700 flex justify-between text-sm">
//             <span className="text-gray-400">{n} night{n !== 1 ? "s" : ""} × ₹{pricePerNight.toLocaleString()}</span>
//             <span className="font-semibold">₹{total.toLocaleString()}</span>
//           </div>
//         )}
//       </div>

//       <div className="p-5 space-y-4">

//         {/* Date picker */}
//         <div className="relative">
//           <p className="text-[10px] tracking-[0.3em] uppercase text-gray-400 mb-2">Dates</p>
//           <button
//             onClick={() => setCalOpen(o => !o)}
//             className="w-full border border-gray-200 rounded-xl px-4 py-3 flex items-center justify-between hover:border-black transition"
//           >
//             <div className="text-left">
//               <p className="text-xs text-gray-400">Check-in</p>
//               <p className={`text-sm font-medium ${checkin ? "text-black" : "text-gray-400"}`}>{fmt(checkin)}</p>
//             </div>
//             <div className="w-px h-8 bg-gray-200" />
//             <div className="text-right">
//               <p className="text-xs text-gray-400">Check-out</p>
//               <p className={`text-sm font-medium ${checkout ? "text-black" : "text-gray-400"}`}>{fmt(checkout)}</p>
//             </div>
//           </button>

//           {calOpen && (
//             <MiniCalendar
//               checkin={checkin} checkout={checkout}
//               onChange={({ checkin: ci, checkout: co }) => { setCheckin(ci); setCheckout(co); }}
//               onClose={() => setCalOpen(false)}
//             />
//           )}
//         </div>

//         {/* Guests */}
//         <div className="border border-gray-200 rounded-xl px-4 py-3 space-y-3">
//           <p className="text-[10px] tracking-[0.3em] uppercase text-gray-400">Guests</p>
//           <Stepper label="Adults" value={adults} min={1}
//             onInc={() => setAdults(a => a+1)} onDec={() => setAdults(a => a-1)} />
//           <Stepper label="Children" value={children}
//             onInc={() => setChildren(c => c+1)} onDec={() => setChildren(c => c-1)} />
//         </div>

//         {/* Room type */}
//         <div className="border border-gray-200 rounded-xl px-4 py-3">
//           <p className="text-[10px] tracking-[0.3em] uppercase text-gray-400 mb-1">Room Type</p>
//           <select value={roomType} onChange={e => setRoomType(e.target.value)}
//             className="w-full text-sm bg-transparent outline-none cursor-pointer text-black">
//             {["Ocean View Suite","Deluxe Sea View","Family Suite","Luxury Villa"].map((t,i) => (
//               <option key={i}>{t}</option>
//             ))}
//           </select>
//         </div>

//         {/* CTA */}
//         <button
//           onClick={handleBook}
//           disabled={!checkin || !checkout}
//           className="w-full bg-black text-white py-3.5 text-xs tracking-[0.25em] uppercase rounded-xl hover:bg-gray-900 transition disabled:bg-gray-300 disabled:cursor-not-allowed"
//         >
//           {!checkin || !checkout ? "Select Dates" : `Reserve · ₹${total.toLocaleString()}`}
//         </button>

//         {/* Policies note */}
//         <p className="text-[10px] text-center text-gray-400 tracking-wide">
//           Free cancellation · No payment charged now
//         </p>
//       </div>
//     </div>
//   );
// }

// export default SidebarBooking;


import React, { useState, useRef, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import { bookingsAPI } from "../services/api";

// ── helpers ────────────────────────────────────────────────────────────────
const MONTHS = ["Jan","Feb","Mar","Apr","May","Jun","Jul","Aug","Sep","Oct","Nov","Dec"];
const DAYS   = ["Su","Mo","Tu","We","Th","Fr","Sa"];

function getDaysInMonth(y, m) { return new Date(y, m + 1, 0).getDate(); }
function getFirstDay(y, m)    { return new Date(y, m, 1).getDay(); }
function sameDay(a, b)        { return a && b && a.toDateString() === b.toDateString(); }
function isBetween(d, s, e)   { return s && e && d > s && d < e; }
function nights(a, b)         { return (!a || !b) ? 0 : Math.round((b - a) / 86400000); }
function fmt(d)               { return d ? d.toLocaleDateString("en-GB",{day:"2-digit",month:"short"}) : "—"; }

// ── Mini Calendar ──────────────────────────────────────────────────────────
function MiniCalendar({ checkin, checkout, onChange, onClose }) {
  const today = new Date(); today.setHours(0,0,0,0);
  const [view,    setView]    = useState({ year: today.getFullYear(), month: today.getMonth() });
  const [hovered, setHovered] = useState(null);
  const [step,    setStep]    = useState(checkin && !checkout ? "checkout" : "checkin");
  const ref = useRef();

  useEffect(() => {
    function handle(e) {
      if (ref.current && !ref.current.contains(e.target)) onClose();
    }
    document.addEventListener("mousedown", handle);
    return () => document.removeEventListener("mousedown", handle);
  }, [onClose]);

  function pick(date) {
    if (date < today) return;
    if (step === "checkin") {
      onChange({ checkin: date, checkout: null });
      setStep("checkout");
    } else {
      if (date <= checkin) { onChange({ checkin: date, checkout: null }); setStep("checkout"); }
      else { onChange({ checkin, checkout: date }); onClose(); }
    }
  }

  const prev = () => setView(v => { const d = new Date(v.year, v.month-1); return { year: d.getFullYear(), month: d.getMonth() }; });
  const next = () => setView(v => { const d = new Date(v.year, v.month+1); return { year: d.getFullYear(), month: d.getMonth() }; });

  const totalDays = getDaysInMonth(view.year, view.month);
  const firstDay  = getFirstDay(view.year, view.month);
  const cells = [];
  for (let i = 0; i < firstDay; i++) cells.push(<div key={`e${i}`}/>);
  for (let d = 1; d <= totalDays; d++) {
    const date = new Date(view.year, view.month, d); date.setHours(0,0,0,0);
    const past = date < today;
    const isCI = sameDay(date, checkin);
    const isCO = sameDay(date, checkout);
    const isHov = sameDay(date, hovered) && step === "checkout" && checkin && date > checkin;
    const inR  = isBetween(date, checkin, checkout || hovered);

    let cls = "h-8 w-8 mx-auto flex items-center justify-center text-xs rounded-full transition-all cursor-pointer select-none ";
    if (past)            cls += "text-gray-300 cursor-not-allowed ";
    else if (isCI||isCO) cls += "bg-black text-white font-semibold ";
    else if (isHov)      cls += "bg-gray-600 text-white ";
    else if (inR)        cls += "bg-gray-200 rounded-none ";
    else                 cls += "hover:bg-gray-100 text-gray-700 ";

    cells.push(
      <div key={d} className={cls}
        onClick={() => !past && pick(date)}
        onMouseEnter={() => setHovered(date)}
        onMouseLeave={() => setHovered(null)}
      >{d}</div>
    );
  }

  return (
    <div ref={ref} className="absolute top-full left-0 right-0 mt-2 bg-white shadow-2xl rounded-xl z-50 p-4 border border-gray-100">
      <div className="flex items-center justify-between mb-3">
        <button onClick={prev} className="p-1 hover:bg-gray-100 rounded-full transition text-gray-600 text-lg">‹</button>
        <span className="text-xs font-semibold tracking-widest uppercase">{MONTHS[view.month]} {view.year}</span>
        <button onClick={next} className="p-1 hover:bg-gray-100 rounded-full transition text-gray-600 text-lg">›</button>
      </div>
      <div className="grid grid-cols-7 mb-1">
        {DAYS.map(d => <div key={d} className="text-center text-[10px] text-gray-400">{d}</div>)}
      </div>
      <div className="grid grid-cols-7 gap-y-1">{cells}</div>
      <p className="text-[10px] text-gray-400 tracking-wide mt-3 text-center">
        {step === "checkin" ? "Pick check-in date" : "Pick check-out date"}
      </p>
    </div>
  );
}

// ── SidebarBooking ─────────────────────────────────────────────────────────
function SidebarBooking({ pricePerNight = 3500, roomName = "Ocean View Suite" }) {
  const navigate    = useNavigate();
  const { user, isLoggedIn } = useAuth();

  const [checkin,  setCheckin]  = useState(null);
  const [checkout, setCheckout] = useState(null);
  const [adults,   setAdults]   = useState(2);
  const [children, setChildren] = useState(0);
  const [calOpen,  setCalOpen]  = useState(false);
  const [loading,  setLoading]  = useState(false);
  const [success,  setSuccess]  = useState(false);
  const [error,    setError]    = useState("");

  const n     = nights(checkin, checkout);
  const total = n * pricePerNight;

  async function handleBook() {
    if (!isLoggedIn) {
      navigate("/login");
      return;
    }

    setLoading(true);
    setError("");
    try {
      await bookingsAPI.create({
        room:        roomName,
        checkIn:     checkin.toISOString(),
        checkOut:    checkout.toISOString(),
        adults,
        children,
        rooms:       1,
        totalPrice:  total,
        nights:      n,
      });
      setSuccess(true);
    } catch (err) {
      setError(err.message || "Booking failed. Please try again.");
    } finally {
      setLoading(false);
    }
  }

  function Stepper({ label, value, onInc, onDec, min = 0 }) {
    return (
      <div className="flex items-center justify-between">
        <span className="text-sm text-gray-600">{label}</span>
        <div className="flex items-center gap-3">
          <button onClick={onDec} disabled={value <= min}
            className="w-7 h-7 rounded-full border border-gray-300 flex items-center justify-center text-sm disabled:opacity-30 hover:border-black transition">−</button>
          <span className="text-sm font-semibold w-4 text-center">{value}</span>
          <button onClick={onInc}
            className="w-7 h-7 rounded-full border border-gray-300 flex items-center justify-center text-sm hover:border-black transition">+</button>
        </div>
      </div>
    );
  }

  // Success screen
  if (success) {
    return (
      <div className="bg-white rounded-2xl shadow-xl border border-gray-100 p-8 text-center">
        <div className="text-4xl mb-4">🎉</div>
        <h3 className="text-lg font-light tracking-wide mb-2">Booking Confirmed!</h3>
        <p className="text-xs text-gray-400 leading-relaxed mb-2">
          Your reservation for <strong>{roomName}</strong> has been submitted.
        </p>
        <p className="text-xs text-gray-400 mb-6">
          {fmt(checkin)} → {fmt(checkout)} · {n} night{n !== 1 ? "s" : ""} · ₹{total.toLocaleString()}
        </p>
        <button
          onClick={() => navigate("/profile")}
          className="w-full bg-black text-white py-2.5 rounded-xl text-xs tracking-widest uppercase hover:bg-gray-900 transition mb-2"
        >
          View My Bookings
        </button>
        <button
          onClick={() => { setSuccess(false); setCheckin(null); setCheckout(null); }}
          className="w-full border border-gray-200 py-2.5 rounded-xl text-xs tracking-widest uppercase hover:border-black transition"
        >
          Book Another
        </button>
      </div>
    );
  }

  return (
    <div className="bg-white rounded-2xl shadow-xl border border-gray-100 overflow-visible">

      {/* Price header */}
      <div className="bg-black text-white px-6 py-5 rounded-t-2xl">
        <p className="text-xs tracking-[0.3em] uppercase text-gray-400 mb-1">Starting from</p>
        <div className="flex items-end gap-2">
          <span className="text-3xl font-light">₹{pricePerNight.toLocaleString()}</span>
          <span className="text-gray-400 text-sm mb-1">/ night</span>
        </div>
        {n > 0 && (
          <div className="mt-3 pt-3 border-t border-gray-700 flex justify-between text-sm">
            <span className="text-gray-400">{n} night{n !== 1 ? "s" : ""} × ₹{pricePerNight.toLocaleString()}</span>
            <span className="font-semibold">₹{total.toLocaleString()}</span>
          </div>
        )}
      </div>

      <div className="p-5 space-y-4">

        {/* Date picker */}
        <div className="relative">
          <p className="text-[10px] tracking-[0.3em] uppercase text-gray-400 mb-2">Dates</p>
          <button
            onClick={() => setCalOpen(o => !o)}
            className="w-full border border-gray-200 rounded-xl px-4 py-3 flex items-center justify-between hover:border-black transition"
          >
            <div className="text-left">
              <p className="text-xs text-gray-400">Check-in</p>
              <p className={`text-sm font-medium ${checkin ? "text-black" : "text-gray-400"}`}>{fmt(checkin)}</p>
            </div>
            <div className="w-px h-8 bg-gray-200" />
            <div className="text-right">
              <p className="text-xs text-gray-400">Check-out</p>
              <p className={`text-sm font-medium ${checkout ? "text-black" : "text-gray-400"}`}>{fmt(checkout)}</p>
            </div>
          </button>
          {calOpen && (
            <MiniCalendar
              checkin={checkin} checkout={checkout}
              onChange={({ checkin: ci, checkout: co }) => { setCheckin(ci); setCheckout(co); }}
              onClose={() => setCalOpen(false)}
            />
          )}
        </div>

        {/* Guests */}
        <div className="border border-gray-200 rounded-xl px-4 py-3 space-y-3">
          <p className="text-[10px] tracking-[0.3em] uppercase text-gray-400">Guests</p>
          <Stepper label="Adults"   value={adults}   min={1}
            onInc={() => setAdults(a => a+1)}   onDec={() => setAdults(a => a-1)} />
          <Stepper label="Children" value={children}
            onInc={() => setChildren(c => c+1)} onDec={() => setChildren(c => c-1)} />
        </div>

        {/* Error */}
        {error && (
          <div className="bg-red-50 border border-red-200 text-red-500 text-xs px-4 py-3 rounded-xl tracking-wide">
            ⚠ {error}
          </div>
        )}

        {/* CTA */}
        <button
          onClick={handleBook}
          disabled={(!checkin || !checkout) || loading}
          className="w-full bg-black text-white py-3.5 text-xs tracking-[0.25em] uppercase rounded-xl hover:bg-gray-900 transition disabled:bg-gray-300 disabled:cursor-not-allowed flex items-center justify-center gap-2"
        >
          {loading ? (
            <>
              <span className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
              Booking...
            </>
          ) : !isLoggedIn
            ? "Login to Reserve"
            : !checkin || !checkout
              ? "Select Dates"
              : `Reserve · ₹${total.toLocaleString()}`
          }
        </button>

        <p className="text-[10px] text-center text-gray-400 tracking-wide">
          Free cancellation · No payment charged now
        </p>

        {/* Login nudge */}
        {!isLoggedIn && (
          <p className="text-[10px] text-center text-gray-400 tracking-wide">
            <span
              onClick={() => navigate("/login")}
              className="text-black underline underline-offset-2 cursor-pointer hover:opacity-60"
            >
              Sign in
            </span>
            {" "}to complete your reservation
          </p>
        )}
      </div>
    </div>
  );
}

export default SidebarBooking;
