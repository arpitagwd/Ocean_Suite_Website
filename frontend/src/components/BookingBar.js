// import React, { useState } from "react";
// import { useNavigate } from "react-router-dom";

// function BookingBar({ fullWidth = false }) {
//   const navigate = useNavigate();
//   const today = new Date().toISOString().split("T")[0];

//   const [checkin, setCheckin] = useState("");
//   const [checkout, setCheckout] = useState("");
//   const [guests, setGuests] = useState("1");
//   const [rooms, setRooms] = useState("1");
//   const [roomType, setRoomType] = useState("Any Room");

//   const handleSearch = () => {
//     navigate("/rooms", {
//       state: { checkin, checkout, guests, rooms, roomType },
//     });
//   };

//   return (
//     <div
//       className={`${
//         fullWidth
//           ? "w-full px-6 py-8"
//           : "w-[95%] md:w-[80%] mx-auto py-6"
//       } bg-gray-100 rounded-xl shadow-lg relative z-50 -mt-20 md:-mt-24`}
//     >
//       <div className="bg-white shadow-xl rounded-xl p-6 grid grid-cols-1 md:grid-cols-6 gap-4 items-end">
//         {/* Location */}
//         <div className="flex flex-col justify-center">
//           <label className="text-xs tracking-widest mb-1">LOCATION</label>
//           <p className="text-sm font-semibold">Ocean Suite</p>
//           <p className="text-xs text-gray-500">Goa</p>
//         </div>

//         {/* Check In */}
//         <div className="flex flex-col">
//           <label className="text-xs tracking-widest mb-1">CHECK IN</label>
//           <input
//             type="date"
//             min={today}
//             value={checkin}
//             onChange={(e) => setCheckin(e.target.value)}
//             className="border p-2 rounded w-full"
//           />
//         </div>

//         {/* Check Out */}
//         <div className="flex flex-col">
//           <label className="text-xs tracking-widest mb-1">CHECK OUT</label>
//           <input
//             type="date"
//             min={checkin || today}
//             value={checkout}
//             onChange={(e) => setCheckout(e.target.value)}
//             className="border p-2 rounded w-full"
//           />
//         </div>

//         {/* Guests */}
//         <div className="flex flex-col">
//           <label className="text-xs tracking-widest mb-1">GUESTS</label>
//           <select
//             className="border p-2 rounded w-full"
//             value={guests}
//             onChange={(e) => setGuests(e.target.value)}
//           >
//             {[1, 2, 3, 4].map((n) => (
//               <option key={n} value={n}>
//                 {n} Guest{n > 1 ? "s" : ""}
//               </option>
//             ))}
//           </select>
//         </div>

//         {/* Rooms */}
//         <div className="flex flex-col">
//           <label className="text-xs tracking-widest mb-1">ROOMS</label>
//           <select
//             className="border p-2 rounded w-full"
//             value={rooms}
//             onChange={(e) => setRooms(e.target.value)}
//           >
//             {[1, 2, 3].map((n) => (
//               <option key={n} value={n}>
//                 {n} Room{n > 1 ? "s" : ""}
//               </option>
//             ))}
//           </select>
//         </div>

//         {/* Room Type */}
//         <div className="flex flex-col">
//           <label className="text-xs tracking-widest mb-1">ROOM TYPE</label>
//           <select
//             className="border p-2 rounded w-full"
//             value={roomType}
//             onChange={(e) => setRoomType(e.target.value)}
//           >
//             {[
//               "Any Room",
//               "Deluxe Sea View",
//               "Ocean Suite",
//               "Family Suite",
//               "Luxury Villa",
//             ].map((type, idx) => (
//               <option key={idx}>{type}</option>
//             ))}
//           </select>
//         </div>
//       </div>

//       {/* Search Button */}
//       <div className="flex justify-center mt-4">
//         <button
//           onClick={handleSearch}
//           disabled={!checkin || !checkout}
//           className="bg-black text-white px-10 py-3 tracking-widest text-sm hover:bg-gray-800 transition duration-300 disabled:bg-gray-400 rounded w-full md:w-auto"
//         >
//           SEARCH AVAILABILITY
//         </button>
//       </div>
//     </div>
//   );
// }

// export default BookingBar;




import React, { useState, useRef, useEffect } from "react";
import { useNavigate } from "react-router-dom";

// ── tiny calendar helpers ──────────────────────────────────────────────────
const MONTHS = ["January","February","March","April","May","June",
                "July","August","September","October","November","December"];
const DAYS   = ["Su","Mo","Tu","We","Th","Fr","Sa"];

function getDaysInMonth(year, month) {
  return new Date(year, month + 1, 0).getDate();
}
function getFirstDay(year, month) {
  return new Date(year, month, 1).getDay();
}
function sameDay(a, b) {
  return a && b && a.toDateString() === b.toDateString();
}
function isBetween(d, start, end) {
  return start && end && d > start && d < end;
}
function toDisplay(date) {
  if (!date) return "";
  return date.toLocaleDateString("en-GB", { day:"2-digit", month:"short", year:"numeric" });
}
function nightsBetween(a, b) {
  if (!a || !b) return 0;
  return Math.round((b - a) / 86400000);
}

// ── Calendar popup ─────────────────────────────────────────────────────────
function Calendar({ checkin, checkout, onChange, onClose }) {
  const today = new Date(); today.setHours(0,0,0,0);
  const [view, setView] = useState({ year: today.getFullYear(), month: today.getMonth() });
  const [hovered, setHovered] = useState(null);
  const [selecting, setSelecting] = useState(checkin && checkout ? "checkin" : checkin ? "checkout" : "checkin");

  function prevMonth() {
    setView(v => {
      const d = new Date(v.year, v.month - 1);
      return { year: d.getFullYear(), month: d.getMonth() };
    });
  }
  function nextMonth() {
    setView(v => {
      const d = new Date(v.year, v.month + 1);
      return { year: d.getFullYear(), month: d.getMonth() };
    });
  }

  function handleDay(date) {
    if (date < today) return;
    if (selecting === "checkin") {
      onChange({ checkin: date, checkout: null });
      setSelecting("checkout");
    } else {
      if (date <= checkin) {
        onChange({ checkin: date, checkout: null });
        setSelecting("checkout");
      } else {
        onChange({ checkin, checkout: date });
        setSelecting("checkin");
        onClose();
      }
    }
  }

  function renderMonth(year, month) {
    const days = getDaysInMonth(year, month);
    const firstDay = getFirstDay(year, month);
    const cells = [];

    for (let i = 0; i < firstDay; i++) cells.push(<div key={`e${i}`} />);

    for (let d = 1; d <= days; d++) {
      const date = new Date(year, month, d);
      date.setHours(0,0,0,0);
      const isPast     = date < today;
      const isCheckin  = sameDay(date, checkin);
      const isCheckout = sameDay(date, checkout);
      const isEnd      = sameDay(date, hovered) && selecting === "checkout" && checkin && date > checkin;
      const inRange    = isBetween(date, checkin, checkout || hovered);

      let cls = "relative flex items-center justify-center h-9 w-9 mx-auto text-sm cursor-pointer rounded-full transition-all duration-150 select-none ";
      if (isPast)              cls += "text-gray-300 cursor-not-allowed ";
      else if (isCheckin || isCheckout) cls += "bg-black text-white font-semibold ";
      else if (isEnd)          cls += "bg-gray-700 text-white ";
      else if (inRange)        cls += "bg-gray-200 rounded-none ";
      else                     cls += "hover:bg-gray-100 text-gray-800 ";

      cells.push(
        <div
          key={d}
          className={cls}
          onClick={() => !isPast && handleDay(date)}
          onMouseEnter={() => setHovered(date)}
          onMouseLeave={() => setHovered(null)}
        >
          {d}
        </div>
      );
    }
    return cells;
  }

  const next = { year: view.month === 11 ? view.year+1 : view.year,
                  month: view.month === 11 ? 0 : view.month+1 };

  return (
    <div className="absolute top-full left-0 mt-3 bg-white shadow-2xl rounded-2xl z-[100] p-6 w-[680px] border border-gray-100">
      {/* header */}
      <div className="flex items-center justify-between mb-5">
        <button onClick={prevMonth} className="p-2 hover:bg-gray-100 rounded-full transition">
          <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
          </svg>
        </button>
        <div className="flex gap-16 text-sm font-semibold tracking-widest uppercase">
          <span>{MONTHS[view.month]} {view.year}</span>
          <span>{MONTHS[next.month]} {next.year}</span>
        </div>
        <button onClick={nextMonth} className="p-2 hover:bg-gray-100 rounded-full transition">
          <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
          </svg>
        </button>
      </div>

      {/* two months side by side */}
      <div className="grid grid-cols-2 gap-8">
        {[view, next].map((v, mi) => (
          <div key={mi}>
            <div className="grid grid-cols-7 mb-2">
              {DAYS.map(d => (
                <div key={d} className="text-center text-xs text-gray-400 tracking-wider py-1">{d}</div>
              ))}
            </div>
            <div className="grid grid-cols-7 gap-y-1">
              {renderMonth(v.year, v.month)}
            </div>
          </div>
        ))}
      </div>

      {/* footer hint */}
      <div className="mt-5 pt-4 border-t border-gray-100 flex items-center justify-between">
        <p className="text-xs text-gray-400 tracking-wide">
          {selecting === "checkin" ? "Select check-in date" : "Select check-out date"}
        </p>
        {checkin && checkout && (
          <p className="text-xs font-semibold tracking-widest">
            {nightsBetween(checkin, checkout)} NIGHT{nightsBetween(checkin, checkout) !== 1 ? "S" : ""}
          </p>
        )}
      </div>
    </div>
  );
}

// ── Guest picker popup ─────────────────────────────────────────────────────
function GuestPicker({ adults, children, rooms, onChange, onClose }) {
  const ref = useRef();

  useEffect(() => {
    function handle(e) {
      if (ref.current && !ref.current.contains(e.target)) onClose();
    }
    document.addEventListener("mousedown", handle);
    return () => document.removeEventListener("mousedown", handle);
  }, [onClose]);

  function Counter({ label, sub, value, onInc, onDec, min = 0 }) {
    return (
      <div className="flex items-center justify-between py-3 border-b border-gray-100 last:border-0">
        <div>
          <p className="text-sm font-medium">{label}</p>
          {sub && <p className="text-xs text-gray-400">{sub}</p>}
        </div>
        <div className="flex items-center gap-4">
          <button
            onClick={onDec}
            disabled={value <= min}
            className="w-8 h-8 rounded-full border border-gray-300 flex items-center justify-center text-lg disabled:opacity-30 hover:border-black transition"
          >−</button>
          <span className="w-4 text-center text-sm font-semibold">{value}</span>
          <button
            onClick={onInc}
            className="w-8 h-8 rounded-full border border-gray-300 flex items-center justify-center text-lg hover:border-black transition"
          >+</button>
        </div>
      </div>
    );
  }

  return (
    <div ref={ref} className="absolute top-full left-0 mt-3 bg-white shadow-2xl rounded-2xl z-[100] p-5 w-72 border border-gray-100">
      <Counter
        label="Adults" sub="Age 13+"
        value={adults} min={1}
        onInc={() => onChange({ adults: adults+1, children, rooms })}
        onDec={() => onChange({ adults: adults-1, children, rooms })}
      />
      <Counter
        label="Children" sub="Age 2–12"
        value={children}
        onInc={() => onChange({ adults, children: children+1, rooms })}
        onDec={() => onChange({ adults, children: children-1, rooms })}
      />
      <Counter
        label="Rooms"
        value={rooms} min={1}
        onInc={() => onChange({ adults, children, rooms: rooms+1 })}
        onDec={() => onChange({ adults, children, rooms: rooms-1 })}
      />
      <button
        onClick={onClose}
        className="mt-4 w-full bg-black text-white py-2 text-xs tracking-widest rounded-lg hover:bg-gray-800 transition"
      >
        DONE
      </button>
    </div>
  );
}

// ── Main BookingBar ────────────────────────────────────────────────────────
function BookingBar({ fullWidth = false }) {
  const navigate  = useNavigate();
  const today     = new Date(); today.setHours(0,0,0,0);

  const [checkin,  setCheckin]  = useState(null);
  const [checkout, setCheckout] = useState(null);
  const [adults,   setAdults]   = useState(2);
  const [children, setChildren] = useState(0);
  const [rooms,    setRooms]    = useState(1);
  const [roomType, setRoomType] = useState("Any Room");
  const [promoCode, setPromoCode] = useState("");
  const [showPromo, setShowPromo] = useState(false);

  const [calOpen,   setCalOpen]   = useState(false);
  const [guestOpen, setGuestOpen] = useState(false);

  const calRef   = useRef();
  const guestRef = useRef();

  // close calendar on outside click
  useEffect(() => {
    function handle(e) {
      if (calRef.current && !calRef.current.contains(e.target)) setCalOpen(false);
    }
    document.addEventListener("mousedown", handle);
    return () => document.removeEventListener("mousedown", handle);
  }, []);

  const nights = nightsBetween(checkin, checkout);

  function handleSearch() {
    navigate("/rooms", {
      state: { checkin: checkin?.toISOString(), checkout: checkout?.toISOString(),
               adults, children, rooms, roomType, promoCode },
    });
  }

  const guestLabel = `${adults} Adult${adults !== 1 ? "s" : ""}${children ? `, ${children} Child${children !== 1 ? "ren" : ""}` : ""} · ${rooms} Room${rooms !== 1 ? "s" : ""}`;

  return (
    <div className={`${fullWidth ? "w-full px-6 py-8" : "w-[95%] md:w-[85%] mx-auto py-6"} relative z-50 -mt-16 md:-mt-20`}>
      <div className="bg-white shadow-2xl rounded-2xl overflow-visible">

        {/* Top label bar */}
        <div className="flex items-center px-8 pt-5 pb-2 border-b border-gray-100 gap-6">
          <span className="text-xs tracking-[0.3em] uppercase font-semibold text-gray-800">Ocean Suite · Goa</span>
          {nights > 0 && (
            <span className="text-xs tracking-widest bg-black text-white px-3 py-1 rounded-full">
              {nights} Night{nights !== 1 ? "s" : ""}
            </span>
          )}
        </div>

        {/* Main inputs */}
        <div className="grid grid-cols-1 md:grid-cols-4 divide-y md:divide-y-0 md:divide-x divide-gray-100 px-2 py-2">

          {/* Dates */}
          <div ref={calRef} className="relative col-span-1 md:col-span-2">
            <button
              onClick={() => { setCalOpen(o => !o); setGuestOpen(false); }}
              className="w-full flex items-stretch gap-0 px-6 py-4 hover:bg-gray-50 rounded-xl transition text-left"
            >
              <div className="flex-1 border-r border-gray-200 pr-6">
                <p className="text-[10px] tracking-[0.3em] uppercase text-gray-400 mb-1">Check In</p>
                <p className={`text-sm font-medium ${checkin ? "text-black" : "text-gray-400"}`}>
                  {checkin ? toDisplay(checkin) : "Select date"}
                </p>
              </div>
              <div className="flex-1 pl-6">
                <p className="text-[10px] tracking-[0.3em] uppercase text-gray-400 mb-1">Check Out</p>
                <p className={`text-sm font-medium ${checkout ? "text-black" : "text-gray-400"}`}>
                  {checkout ? toDisplay(checkout) : "Select date"}
                </p>
              </div>
            </button>

            {calOpen && (
              <Calendar
                checkin={checkin}
                checkout={checkout}
                onChange={({ checkin: ci, checkout: co }) => { setCheckin(ci); setCheckout(co); }}
                onClose={() => setCalOpen(false)}
              />
            )}
          </div>

          {/* Guests */}
          <div ref={guestRef} className="relative">
            <button
              onClick={() => { setGuestOpen(o => !o); setCalOpen(false); }}
              className="w-full px-6 py-4 hover:bg-gray-50 rounded-xl transition text-left"
            >
              <p className="text-[10px] tracking-[0.3em] uppercase text-gray-400 mb-1">Guests & Rooms</p>
              <p className="text-sm font-medium text-black truncate">{guestLabel}</p>
            </button>

            {guestOpen && (
              <GuestPicker
                adults={adults} children={children} rooms={rooms}
                onChange={({ adults: a, children: c, rooms: r }) => { setAdults(a); setChildren(c); setRooms(r); }}
                onClose={() => setGuestOpen(false)}
              />
            )}
          </div>

          {/* Room Type */}
          <div className="px-6 py-4">
            <p className="text-[10px] tracking-[0.3em] uppercase text-gray-400 mb-1">Room Type</p>
            <select
              value={roomType}
              onChange={e => setRoomType(e.target.value)}
              className="w-full text-sm font-medium bg-transparent outline-none cursor-pointer text-black"
            >
              {["Any Room","Deluxe Sea View","Sea Breeze Suite","Family Suite"].map((t, i) => (
                <option key={i}>{t}</option>
              ))}
            </select>
          </div>
        </div>


        {/* Search button */}
        <div className="px-6 pb-5 pt-2">
          <button
            onClick={handleSearch}
            disabled={!checkin || !checkout}
            className="w-full bg-black text-white py-3.5 text-xs tracking-[0.3em] uppercase rounded-xl hover:bg-gray-900 transition duration-300 disabled:bg-gray-300 disabled:cursor-not-allowed"
          >
            {!checkin || !checkout
              ? "Select Dates to Search"
              : `Search Availability · ${nights} Night${nights !== 1 ? "s" : ""}`}
          </button>
        </div>
      </div>
    </div>
  );
}

export default BookingBar;
