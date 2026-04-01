// import React, { useState } from "react";
// import { useNavigate, Link, Routes, Route, Navigate } from "react-router-dom";
// import {
//   FaCalendarAlt, FaBed, FaEnvelope, FaRupeeSign,
//   FaChartBar, FaSignOutAlt, FaBars, FaTimes,
//   FaCheck, FaTimes as FaX, FaEye, FaEdit, FaTrash,
// } from "react-icons/fa";
// import { useAuth } from "../context/AuthContext";

// // ── Mock Data ──────────────────────────────────────────────────────────────
// const mockStats = {
//   totalBookings: 24,
//   totalRevenue: 186500,
//   occupancyRate: 78,
//   pendingEnquiries: 5,
// };

// const mockBookings = [
//   { id: "BK-001", guest: "Rajesh Sharma",   room: "Ocean View Suite", checkIn: "2025-04-10", checkOut: "2025-04-14", guests: 2, total: 14000, status: "confirmed" },
//   { id: "BK-002", guest: "Priya Mehta",     room: "Family Suite",     checkIn: "2025-04-12", checkOut: "2025-04-17", guests: 4, total: 32500, status: "pending"   },
//   { id: "BK-003", guest: "James Wilson",    room: "Terrace Suite",    checkIn: "2025-04-15", checkOut: "2025-04-18", guests: 2, total: 12000, status: "confirmed" },
//   { id: "BK-004", guest: "Anita Desai",     room: "Garden View Suite",checkIn: "2025-04-08", checkOut: "2025-04-10", guests: 2, total: 7000,  status: "completed" },
//   { id: "BK-005", guest: "Mohammed Khan",   room: "Family Suite",     checkIn: "2025-04-20", checkOut: "2025-04-25", guests: 3, total: 32500, status: "pending"   },
//   { id: "BK-006", guest: "Sarah Johnson",   room: "Terrace Suite",    checkIn: "2025-03-28", checkOut: "2025-04-01", guests: 2, total: 16000, status: "completed" },
//   { id: "BK-007", guest: "Vikram Nair",     room: "Ocean View Suite", checkIn: "2025-04-22", checkOut: "2025-04-24", guests: 2, total: 7000,  status: "cancelled" },
//   { id: "BK-008", guest: "Emily Chen",      room: "Garden View Suite",checkIn: "2025-05-01", checkOut: "2025-05-05", guests: 2, total: 14000, status: "confirmed" },
// ];

// const mockRooms = [
//   { id: "suite1", name: "Ocean View Suite",  type: "Suite",  bed: "King Bed",          price: 3500, maxGuests: 3, status: "available",    image: null },
//   { id: "suite2", name: "Terrace Suite",     type: "Suite",  bed: "King Bed",          price: 4000, maxGuests: 2, status: "occupied",     image: null },
//   { id: "suite3", name: "Family Suite",      type: "Family", bed: "Queen + Extra Bed", price: 6500, maxGuests: 6, status: "available",    image: null },
//   { id: "suite4", name: "Garden View Suite", type: "Suite",  bed: "King Bed",          price: 3500, maxGuests: 2, status: "maintenance",  image: null },
// ];

// const mockEnquiries = [
//   { id: "ENQ-001", name: "Arjun Patel",   email: "arjun@gmail.com",   subject: "Room Enquiry",          message: "Is the Ocean View Suite available in May?",           date: "2025-04-08", status: "unread" },
//   { id: "ENQ-002", name: "Lisa Brown",    email: "lisa@yahoo.com",    subject: "Special Arrangements",  message: "We're celebrating our anniversary, any special packages?", date: "2025-04-07", status: "read"   },
//   { id: "ENQ-003", name: "Ravi Kumar",    email: "ravi@hotmail.com",  subject: "Airport Transfer",      message: "Do you provide airport pickup from Dabolim?",          date: "2025-04-06", status: "unread" },
//   { id: "ENQ-004", name: "Sofia Martinez",email: "sofia@gmail.com",   subject: "Group Booking",         message: "We are a group of 8, do you accommodate that?",        date: "2025-04-05", status: "unread" },
//   { id: "ENQ-005", name: "David Lee",     email: "david@gmail.com",   subject: "Cancellation Policy",   message: "What is your cancellation policy for peak season?",    date: "2025-04-04", status: "read"   },
// ];

// // ── Shared status badge ────────────────────────────────────────────────────
// const statusStyles = {
//   confirmed:   "bg-green-50 text-green-600 border-green-200",
//   pending:     "bg-yellow-50 text-yellow-600 border-yellow-200",
//   completed:   "bg-blue-50 text-blue-600 border-blue-200",
//   cancelled:   "bg-red-50 text-red-500 border-red-200",
//   available:   "bg-green-50 text-green-600 border-green-200",
//   occupied:    "bg-blue-50 text-blue-600 border-blue-200",
//   maintenance: "bg-orange-50 text-orange-500 border-orange-200",
//   unread:      "bg-red-50 text-red-500 border-red-200",
//   read:        "bg-gray-50 text-gray-500 border-gray-200",
// };

// function StatusBadge({ status }) {
//   return (
//     <span className={`text-[10px] tracking-widest uppercase px-3 py-1 rounded-full border ${statusStyles[status] || "bg-gray-50 text-gray-500 border-gray-200"}`}>
//       {status}
//     </span>
//   );
// }

// // ── Sidebar ────────────────────────────────────────────────────────────────
// const navItems = [
//   { label: "Dashboard",  path: "/admin",           icon: <FaChartBar size={13} />   },
//   { label: "Bookings",   path: "/admin/bookings",  icon: <FaCalendarAlt size={13} /> },
//   { label: "Rooms",      path: "/admin/rooms",     icon: <FaBed size={13} />        },
//   { label: "Enquiries",  path: "/admin/enquiries", icon: <FaEnvelope size={13} />   },
// ];

// function Sidebar({ collapsed, setCollapsed }) {
//   const navigate  = useNavigate();
//   const { logout } = useAuth();
//   const current   = window.location.pathname;

//   return (
//     <aside className={`fixed top-0 left-0 h-full bg-[#1a1a1a] text-white z-40 transition-all duration-300 flex flex-col ${collapsed ? "w-16" : "w-56"}`}>

//       {/* Logo */}
//       <div className="flex items-center justify-between px-4 py-5 border-b border-gray-800">
//         {!collapsed && (
//           <div>
//             <p className="text-xs tracking-[0.3em] uppercase font-light">Ocean Suite</p>
//             <p className="text-[9px] text-gray-500 tracking-widest uppercase">Admin Panel</p>
//           </div>
//         )}
//         <button onClick={() => setCollapsed(c => !c)} className="text-gray-400 hover:text-white transition ml-auto">
//           {collapsed ? <FaBars size={14} /> : <FaTimes size={14} />}
//         </button>
//       </div>

//       {/* Nav */}
//       <nav className="flex-1 py-4 space-y-1 px-2">
//         {navItems.map(item => (
//           <button
//             key={item.path}
//             onClick={() => navigate(item.path)}
//             className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-xl text-xs tracking-wide transition ${
//               current === item.path
//                 ? "bg-white text-black font-semibold"
//                 : "text-gray-400 hover:bg-gray-800 hover:text-white"
//             }`}
//           >
//             <span>{item.icon}</span>
//             {!collapsed && <span>{item.label}</span>}
//           </button>
//         ))}
//       </nav>

//       {/* Bottom */}
//       <div className="p-3 border-t border-gray-800 space-y-1">
//         <button
//           onClick={() => navigate("/")}
//           className="w-full flex items-center gap-3 px-3 py-2.5 rounded-xl text-xs text-gray-400 hover:bg-gray-800 hover:text-white transition"
//         >
//           <FaEye size={12} />
//           {!collapsed && <span>View Site</span>}
//         </button>
//         <button
//           onClick={() => { logout(); navigate("/login"); }}
//           className="w-full flex items-center gap-3 px-3 py-2.5 rounded-xl text-xs text-red-400 hover:bg-red-900/30 transition"
//         >
//           <FaSignOutAlt size={12} />
//           {!collapsed && <span>Sign Out</span>}
//         </button>
//       </div>
//     </aside>
//   );
// }

// // ── Dashboard ──────────────────────────────────────────────────────────────
// function Dashboard() {
//   const recentBookings = mockBookings.slice(0, 5);

//   const stats = [
//     { label: "Total Bookings",    value: mockStats.totalBookings,                          icon: <FaCalendarAlt size={16} />, color: "bg-blue-50 text-blue-500"   },
//     { label: "Total Revenue",     value: `₹${mockStats.totalRevenue.toLocaleString()}`,    icon: <FaRupeeSign size={16} />,   color: "bg-green-50 text-green-500" },
//     { label: "Occupancy Rate",    value: `${mockStats.occupancyRate}%`,                    icon: <FaBed size={16} />,         color: "bg-purple-50 text-purple-500"},
//     { label: "Pending Enquiries", value: mockStats.pendingEnquiries,                       icon: <FaEnvelope size={16} />,    color: "bg-orange-50 text-orange-500"},
//   ];

//   // Simple bar chart data
//   const monthlyData = [
//     { month: "Nov", revenue: 45000, bookings: 6  },
//     { month: "Dec", revenue: 82000, bookings: 11 },
//     { month: "Jan", revenue: 61000, bookings: 8  },
//     { month: "Feb", revenue: 93000, bookings: 13 },
//     { month: "Mar", revenue: 78000, bookings: 10 },
//     { month: "Apr", revenue: 186500,bookings: 24 },
//   ];
//   const maxRevenue = Math.max(...monthlyData.map(d => d.revenue));

//   return (
//     <div className="space-y-8">
//       <div>
//         <p className="text-xs tracking-[0.3em] uppercase text-gray-400 mb-1">Welcome back</p>
//         <h1 className="text-2xl font-light tracking-wide">Dashboard</h1>
//       </div>

//       {/* Stat cards */}
//       <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
//         {stats.map((s, i) => (
//           <div key={i} className="bg-white rounded-2xl p-5 shadow-sm border border-gray-100">
//             <div className={`w-10 h-10 rounded-xl flex items-center justify-center mb-3 ${s.color}`}>
//               {s.icon}
//             </div>
//             <p className="text-2xl font-light mb-1">{s.value}</p>
//             <p className="text-[10px] tracking-widest uppercase text-gray-400">{s.label}</p>
//           </div>
//         ))}
//       </div>

//       {/* Revenue chart + Room status */}
//       <div className="grid grid-cols-1 md:grid-cols-3 gap-6">

//         {/* Bar chart */}
//         <div className="md:col-span-2 bg-white rounded-2xl p-6 shadow-sm border border-gray-100">
//           <p className="text-xs tracking-[0.3em] uppercase text-gray-400 mb-6">Monthly Revenue</p>
//           <div className="flex items-end gap-3 h-40">
//             {monthlyData.map((d, i) => (
//               <div key={i} className="flex-1 flex flex-col items-center gap-2">
//                 <p className="text-[9px] text-gray-400">₹{(d.revenue/1000).toFixed(0)}k</p>
//                 <div
//                   className="w-full bg-black rounded-t-lg transition-all duration-500"
//                   style={{ height: `${(d.revenue / maxRevenue) * 100}%` }}
//                 />
//                 <p className="text-[9px] text-gray-400 tracking-wide">{d.month}</p>
//               </div>
//             ))}
//           </div>
//         </div>

//         {/* Room status */}
//         <div className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100">
//           <p className="text-xs tracking-[0.3em] uppercase text-gray-400 mb-5">Room Status</p>
//           <div className="space-y-3">
//             {mockRooms.map((room, i) => (
//               <div key={i} className="flex items-center justify-between">
//                 <p className="text-xs text-gray-600 truncate flex-1">{room.name}</p>
//                 <StatusBadge status={room.status} />
//               </div>
//             ))}
//           </div>
//         </div>
//       </div>

//       {/* Recent bookings */}
//       <div className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden">
//         <div className="flex items-center justify-between px-6 py-4 border-b border-gray-100">
//           <p className="text-xs tracking-[0.3em] uppercase text-gray-400">Recent Bookings</p>
//           <Link to="/admin/bookings" className="text-xs text-black underline underline-offset-2 hover:opacity-60 transition">View All</Link>
//         </div>
//         <div className="overflow-x-auto">
//           <table className="w-full">
//             <thead className="bg-[#fafaf9]">
//               <tr>
//                 {["Booking ID", "Guest", "Room", "Check-in", "Check-out", "Total", "Status"].map(h => (
//                   <th key={h} className="text-left text-[10px] tracking-widest uppercase text-gray-400 px-5 py-3">{h}</th>
//                 ))}
//               </tr>
//             </thead>
//             <tbody>
//               {recentBookings.map((b, i) => (
//                 <tr key={i} className="border-t border-gray-50 hover:bg-[#fafaf9] transition">
//                   <td className="px-5 py-3 text-xs text-gray-400">{b.id}</td>
//                   <td className="px-5 py-3 text-xs font-medium">{b.guest}</td>
//                   <td className="px-5 py-3 text-xs text-gray-600">{b.room}</td>
//                   <td className="px-5 py-3 text-xs text-gray-600">{b.checkIn}</td>
//                   <td className="px-5 py-3 text-xs text-gray-600">{b.checkOut}</td>
//                   <td className="px-5 py-3 text-xs font-medium">₹{b.total.toLocaleString()}</td>
//                   <td className="px-5 py-3"><StatusBadge status={b.status} /></td>
//                 </tr>
//               ))}
//             </tbody>
//           </table>
//         </div>
//       </div>
//     </div>
//   );
// }

// // ── Bookings Page ──────────────────────────────────────────────────────────
// function BookingsPage() {
//   const [bookings, setBookings] = useState(mockBookings);
//   const [filter,   setFilter]   = useState("all");
//   const [search,   setSearch]   = useState("");

//   const filtered = bookings.filter(b => {
//     const matchFilter = filter === "all" || b.status === filter;
//     const matchSearch = b.guest.toLowerCase().includes(search.toLowerCase()) ||
//                         b.room.toLowerCase().includes(search.toLowerCase()) ||
//                         b.id.toLowerCase().includes(search.toLowerCase());
//     return matchFilter && matchSearch;
//   });

//   function updateStatus(id, status) {
//     setBookings(bs => bs.map(b => b.id === id ? { ...b, status } : b));
//   }

//   return (
//     <div className="space-y-6">
//       <div>
//         <p className="text-xs tracking-[0.3em] uppercase text-gray-400 mb-1">Manage</p>
//         <h1 className="text-2xl font-light tracking-wide">Bookings</h1>
//       </div>

//       {/* Filters */}
//       <div className="flex flex-wrap items-center gap-3">
//         <input
//           type="text"
//           placeholder="Search guest, room, ID..."
//           value={search}
//           onChange={e => setSearch(e.target.value)}
//           className="border border-gray-200 px-4 py-2 rounded-xl text-xs outline-none focus:border-black transition w-56"
//         />
//         {["all","confirmed","pending","completed","cancelled"].map(f => (
//           <button
//             key={f}
//             onClick={() => setFilter(f)}
//             className={`px-4 py-2 rounded-full text-xs tracking-widest uppercase transition ${
//               filter === f ? "bg-black text-white" : "bg-white border border-gray-200 text-gray-500 hover:border-black"
//             }`}
//           >
//             {f}
//           </button>
//         ))}
//       </div>

//       {/* Table */}
//       <div className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden">
//         <div className="overflow-x-auto">
//           <table className="w-full">
//             <thead className="bg-[#fafaf9]">
//               <tr>
//                 {["ID","Guest","Room","Check-in","Check-out","Guests","Total","Status","Actions"].map(h => (
//                   <th key={h} className="text-left text-[10px] tracking-widest uppercase text-gray-400 px-5 py-3 whitespace-nowrap">{h}</th>
//                 ))}
//               </tr>
//             </thead>
//             <tbody>
//               {filtered.map((b, i) => (
//                 <tr key={i} className="border-t border-gray-50 hover:bg-[#fafaf9] transition">
//                   <td className="px-5 py-3 text-xs text-gray-400">{b.id}</td>
//                   <td className="px-5 py-3 text-xs font-medium whitespace-nowrap">{b.guest}</td>
//                   <td className="px-5 py-3 text-xs text-gray-600 whitespace-nowrap">{b.room}</td>
//                   <td className="px-5 py-3 text-xs text-gray-600 whitespace-nowrap">{b.checkIn}</td>
//                   <td className="px-5 py-3 text-xs text-gray-600 whitespace-nowrap">{b.checkOut}</td>
//                   <td className="px-5 py-3 text-xs text-gray-600">{b.guests}</td>
//                   <td className="px-5 py-3 text-xs font-medium whitespace-nowrap">₹{b.total.toLocaleString()}</td>
//                   <td className="px-5 py-3"><StatusBadge status={b.status} /></td>
//                   <td className="px-5 py-3">
//                     <div className="flex items-center gap-2">
//                       {b.status === "pending" && (
//                         <>
//                           <button onClick={() => updateStatus(b.id, "confirmed")}
//                             className="w-7 h-7 rounded-lg bg-green-50 text-green-600 flex items-center justify-center hover:bg-green-100 transition" title="Confirm">
//                             <FaCheck size={10} />
//                           </button>
//                           <button onClick={() => updateStatus(b.id, "cancelled")}
//                             className="w-7 h-7 rounded-lg bg-red-50 text-red-500 flex items-center justify-center hover:bg-red-100 transition" title="Cancel">
//                             <FaX size={10} />
//                           </button>
//                         </>
//                       )}
//                       {b.status === "confirmed" && (
//                         <button onClick={() => updateStatus(b.id, "completed")}
//                           className="text-[10px] tracking-widest border border-gray-200 px-2 py-1 rounded-lg hover:border-black transition whitespace-nowrap">
//                           Mark Done
//                         </button>
//                       )}
//                     </div>
//                   </td>
//                 </tr>
//               ))}
//             </tbody>
//           </table>
//           {filtered.length === 0 && (
//             <div className="text-center py-12 text-gray-400 text-xs">No bookings found</div>
//           )}
//         </div>
//       </div>
//     </div>
//   );
// }

// // ── Rooms Page ─────────────────────────────────────────────────────────────
// function RoomsPage() {
//   const [rooms,    setRooms]    = useState(mockRooms);
//   const [editing,  setEditing]  = useState(null);
//   const [showForm, setShowForm] = useState(false);
//   const [form,     setForm]     = useState({ name: "", type: "", bed: "", price: "", maxGuests: "", status: "available" });

//   function handleEdit(room) {
//     setForm({ ...room });
//     setEditing(room.id);
//     setShowForm(true);
//   }

//   function handleSave() {
//     if (editing) {
//       setRooms(rs => rs.map(r => r.id === editing ? { ...r, ...form } : r));
//     } else {
//       setRooms(rs => [...rs, { ...form, id: `suite${rs.length + 1}` }]);
//     }
//     setShowForm(false);
//     setEditing(null);
//     setForm({ name: "", type: "", bed: "", price: "", maxGuests: "", status: "available" });
//   }

//   function handleDelete(id) {
//     if (window.confirm("Delete this room?")) setRooms(rs => rs.filter(r => r.id !== id));
//   }

//   function updateStatus(id, status) {
//     setRooms(rs => rs.map(r => r.id === id ? { ...r, status } : r));
//   }

//   return (
//     <div className="space-y-6">
//       <div className="flex items-center justify-between">
//         <div>
//           <p className="text-xs tracking-[0.3em] uppercase text-gray-400 mb-1">Manage</p>
//           <h1 className="text-2xl font-light tracking-wide">Rooms</h1>
//         </div>
//         <button
//           onClick={() => { setEditing(null); setForm({ name: "", type: "", bed: "", price: "", maxGuests: "", status: "available" }); setShowForm(true); }}
//           className="bg-black text-white text-xs tracking-widest uppercase px-5 py-2.5 rounded-xl hover:bg-gray-900 transition"
//         >
//           + Add Room
//         </button>
//       </div>

//       {/* Add/Edit form modal */}
//       {showForm && (
//         <div className="fixed inset-0 bg-black/40 z-50 flex items-center justify-center px-4">
//           <div className="bg-white rounded-2xl p-8 w-full max-w-md shadow-2xl">
//             <h3 className="text-lg font-light tracking-wide mb-6">{editing ? "Edit Room" : "Add New Room"}</h3>
//             <div className="space-y-4">
//               {[
//                 { label: "Room Name",   field: "name",      placeholder: "Ocean View Suite" },
//                 { label: "Type",        field: "type",      placeholder: "Suite / Family"   },
//                 { label: "Bed Type",    field: "bed",       placeholder: "King Bed"         },
//                 { label: "Price/Night", field: "price",     placeholder: "3500"             },
//                 { label: "Max Guests",  field: "maxGuests", placeholder: "2"                },
//               ].map(({ label, field, placeholder }) => (
//                 <div key={field}>
//                   <label className="text-[10px] tracking-widest uppercase text-gray-400 mb-1.5 block">{label}</label>
//                   <input
//                     value={form[field]}
//                     onChange={e => setForm(f => ({ ...f, [field]: e.target.value }))}
//                     placeholder={placeholder}
//                     className="w-full border border-gray-200 px-4 py-2.5 rounded-xl text-sm outline-none focus:border-black transition"
//                   />
//                 </div>
//               ))}
//               <div>
//                 <label className="text-[10px] tracking-widest uppercase text-gray-400 mb-1.5 block">Status</label>
//                 <select
//                   value={form.status}
//                   onChange={e => setForm(f => ({ ...f, status: e.target.value }))}
//                   className="w-full border border-gray-200 px-4 py-2.5 rounded-xl text-sm outline-none focus:border-black transition bg-white"
//                 >
//                   <option value="available">Available</option>
//                   <option value="occupied">Occupied</option>
//                   <option value="maintenance">Maintenance</option>
//                 </select>
//               </div>
//             </div>
//             <div className="flex gap-3 mt-6">
//               <button onClick={handleSave} className="flex-1 bg-black text-white py-2.5 rounded-xl text-xs tracking-widest uppercase hover:bg-gray-900 transition">
//                 {editing ? "Save Changes" : "Add Room"}
//               </button>
//               <button onClick={() => setShowForm(false)} className="flex-1 border border-gray-200 py-2.5 rounded-xl text-xs tracking-widest uppercase hover:border-black transition">
//                 Cancel
//               </button>
//             </div>
//           </div>
//         </div>
//       )}

//       {/* Rooms grid */}
//       <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
//         {rooms.map((room, i) => (
//           <div key={i} className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100">
//             <div className="flex items-start justify-between mb-4">
//               <div>
//                 <h3 className="font-semibold tracking-wide mb-1">{room.name}</h3>
//                 <p className="text-xs text-gray-400">{room.type} · {room.bed}</p>
//               </div>
//               <StatusBadge status={room.status} />
//             </div>
//             <div className="grid grid-cols-2 gap-3 mb-5">
//               <div className="bg-[#f5f5f5] rounded-xl p-3">
//                 <p className="text-[9px] tracking-widest uppercase text-gray-400 mb-0.5">Price / Night</p>
//                 <p className="text-sm font-semibold">₹{Number(room.price).toLocaleString()}</p>
//               </div>
//               <div className="bg-[#f5f5f5] rounded-xl p-3">
//                 <p className="text-[9px] tracking-widest uppercase text-gray-400 mb-0.5">Max Guests</p>
//                 <p className="text-sm font-semibold">{room.maxGuests} Guests</p>
//               </div>
//             </div>
//             <div className="flex items-center gap-2 flex-wrap">
//               <select
//                 value={room.status}
//                 onChange={e => updateStatus(room.id, e.target.value)}
//                 className="text-xs border border-gray-200 px-3 py-1.5 rounded-lg outline-none focus:border-black transition bg-white"
//               >
//                 <option value="available">Available</option>
//                 <option value="occupied">Occupied</option>
//                 <option value="maintenance">Maintenance</option>
//               </select>
//               <button onClick={() => handleEdit(room)}
//                 className="flex items-center gap-1.5 text-xs border border-gray-200 px-3 py-1.5 rounded-lg hover:border-black transition">
//                 <FaEdit size={10} /> Edit
//               </button>
//               <button onClick={() => handleDelete(room.id)}
//                 className="flex items-center gap-1.5 text-xs border border-red-200 text-red-400 px-3 py-1.5 rounded-lg hover:bg-red-50 transition">
//                 <FaTrash size={10} /> Delete
//               </button>
//             </div>
//           </div>
//         ))}
//       </div>
//     </div>
//   );
// }

// // ── Enquiries Page ─────────────────────────────────────────────────────────
// function EnquiriesPage() {
//   const [enquiries, setEnquiries] = useState(mockEnquiries);
//   const [selected,  setSelected]  = useState(null);
//   const [filter,    setFilter]    = useState("all");

//   const filtered = filter === "all" ? enquiries : enquiries.filter(e => e.status === filter);

//   function markRead(id) {
//     setEnquiries(es => es.map(e => e.id === id ? { ...e, status: "read" } : e));
//   }

//   function deleteEnquiry(id) {
//     setEnquiries(es => es.filter(e => e.id !== id));
//     if (selected?.id === id) setSelected(null);
//   }

//   return (
//     <div className="space-y-6">
//       <div className="flex items-center justify-between flex-wrap gap-3">
//         <div>
//           <p className="text-xs tracking-[0.3em] uppercase text-gray-400 mb-1">Manage</p>
//           <h1 className="text-2xl font-light tracking-wide">Enquiries</h1>
//         </div>
//         <div className="flex gap-2">
//           {["all","unread","read"].map(f => (
//             <button key={f} onClick={() => setFilter(f)}
//               className={`px-4 py-2 rounded-full text-xs tracking-widest uppercase transition ${
//                 filter === f ? "bg-black text-white" : "bg-white border border-gray-200 text-gray-500 hover:border-black"
//               }`}>
//               {f} {f === "unread" && `(${enquiries.filter(e => e.status === "unread").length})`}
//             </button>
//           ))}
//         </div>
//       </div>

//       <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
//         {/* List */}
//         <div className="space-y-3">
//           {filtered.map((e, i) => (
//             <div
//               key={i}
//               onClick={() => { setSelected(e); markRead(e.id); }}
//               className={`bg-white rounded-2xl p-5 shadow-sm border cursor-pointer transition ${
//                 selected?.id === e.id ? "border-black" : "border-gray-100 hover:border-gray-300"
//               }`}
//             >
//               <div className="flex items-start justify-between mb-2">
//                 <div className="flex items-center gap-3">
//                   <div className="w-8 h-8 rounded-full bg-black text-white flex items-center justify-center text-xs font-semibold">
//                     {e.name[0]}
//                   </div>
//                   <div>
//                     <p className="text-sm font-medium">{e.name}</p>
//                     <p className="text-[10px] text-gray-400">{e.email}</p>
//                   </div>
//                 </div>
//                 <StatusBadge status={e.status} />
//               </div>
//               <p className="text-xs font-medium text-gray-700 mb-1">{e.subject}</p>
//               <p className="text-xs text-gray-400 truncate">{e.message}</p>
//               <p className="text-[10px] text-gray-300 mt-2">{e.date}</p>
//             </div>
//           ))}
//           {filtered.length === 0 && (
//             <div className="text-center py-12 text-gray-400 text-xs">No enquiries found</div>
//           )}
//         </div>

//         {/* Detail view */}
//         <div className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100">
//           {selected ? (
//             <div>
//               <div className="flex items-start justify-between mb-5">
//                 <div className="flex items-center gap-3">
//                   <div className="w-10 h-10 rounded-full bg-black text-white flex items-center justify-center font-semibold">
//                     {selected.name[0]}
//                   </div>
//                   <div>
//                     <p className="font-semibold">{selected.name}</p>
//                     <p className="text-xs text-gray-400">{selected.email}</p>
//                   </div>
//                 </div>
//                 <button onClick={() => deleteEnquiry(selected.id)}
//                   className="text-red-400 hover:text-red-600 transition">
//                   <FaTrash size={13} />
//                 </button>
//               </div>
//               <div className="bg-[#f5f5f5] rounded-xl p-4 mb-4">
//                 <p className="text-[10px] tracking-widest uppercase text-gray-400 mb-1">Subject</p>
//                 <p className="text-sm font-medium">{selected.subject}</p>
//               </div>
//               <div className="bg-[#f5f5f5] rounded-xl p-4 mb-4">
//                 <p className="text-[10px] tracking-widest uppercase text-gray-400 mb-2">Message</p>
//                 <p className="text-sm text-gray-700 leading-relaxed">{selected.message}</p>
//               </div>
//               <p className="text-[10px] text-gray-400 tracking-wide mb-5">{selected.date} · {selected.id}</p>
//               <a
//                 href={`mailto:${selected.email}?subject=Re: ${selected.subject}`}
//                 className="w-full bg-black text-white py-2.5 rounded-xl text-xs tracking-widest uppercase hover:bg-gray-900 transition flex items-center justify-center gap-2"
//               >
//                 <FaEnvelope size={11} /> Reply via Email
//               </a>
//             </div>
//           ) : (
//             <div className="h-full flex items-center justify-center text-gray-300 text-xs tracking-wide">
//               Select an enquiry to view details
//             </div>
//           )}
//         </div>
//       </div>
//     </div>
//   );
// }

// // ── Admin Layout ───────────────────────────────────────────────────────────
// export default function AdminPanel() {
//   const [collapsed, setCollapsed] = useState(false);
//   const { user } = useAuth();

//   // Protect admin route
//   if (!user) return <Navigate to="/login" />;

//   return (
//     <div className="min-h-screen bg-[#fafaf9] flex">
//       <Sidebar collapsed={collapsed} setCollapsed={setCollapsed} />

//       <main className={`flex-1 transition-all duration-300 ${collapsed ? "ml-16" : "ml-56"} p-8 min-h-screen`}>
//         <Routes>
//           <Route path="/"          element={<Dashboard />}    />
//           <Route path="/bookings"  element={<BookingsPage />} />
//           <Route path="/rooms"     element={<RoomsPage />}    />
//           <Route path="/enquiries" element={<EnquiriesPage />}/>
//           <Route path="*"          element={<Navigate to="/admin" />} />
//         </Routes>
//       </main>
//     </div>
//   );
// }



import React, { useState, useEffect } from "react";
import { useNavigate, Link, Routes, Route, Navigate } from "react-router-dom";
import {
  FaCalendarAlt, FaBed, FaEnvelope, FaRupeeSign,
  FaChartBar, FaSignOutAlt, FaBars, FaTimes,
  FaCheck, FaTimes as FaX, FaEye, FaEdit, FaTrash,
} from "react-icons/fa";
import { useAuth } from "../context/AuthContext";
import { bookingsAPI, enquiriesAPI, roomsAPI } from "../services/api";

// ── Status badge ───────────────────────────────────────────────────────────
const statusStyles = {
  confirmed:   "bg-green-50 text-green-600 border-green-200",
  pending:     "bg-yellow-50 text-yellow-600 border-yellow-200",
  completed:   "bg-blue-50 text-blue-600 border-blue-200",
  cancelled:   "bg-red-50 text-red-500 border-red-200",
  available:   "bg-green-50 text-green-600 border-green-200",
  occupied:    "bg-blue-50 text-blue-600 border-blue-200",
  maintenance: "bg-orange-50 text-orange-500 border-orange-200",
  unread:      "bg-red-50 text-red-500 border-red-200",
  read:        "bg-gray-50 text-gray-500 border-gray-200",
};

function StatusBadge({ status }) {
  return (
    <span className={`text-[10px] tracking-widest uppercase px-3 py-1 rounded-full border ${statusStyles[status] || "bg-gray-50 text-gray-500 border-gray-200"}`}>
      {status}
    </span>
  );
}

function Loader() {
  return (
    <div className="flex items-center justify-center py-20">
      <span className="w-8 h-8 border-2 border-gray-200 border-t-black rounded-full animate-spin" />
    </div>
  );
}

// ── Sidebar ────────────────────────────────────────────────────────────────
const navItems = [
  { label: "Dashboard",  path: "/admin",           icon: <FaChartBar size={13} />    },
  { label: "Bookings",   path: "/admin/bookings",  icon: <FaCalendarAlt size={13} /> },
  { label: "Rooms",      path: "/admin/rooms",     icon: <FaBed size={13} />         },
  { label: "Enquiries",  path: "/admin/enquiries", icon: <FaEnvelope size={13} />    },
];

function Sidebar({ collapsed, setCollapsed }) {
  const navigate   = useNavigate();
  const { logout, user } = useAuth();
  const current    = window.location.pathname;

  return (
    <aside className={`fixed top-0 left-0 h-full bg-[#1a1a1a] text-white z-40 transition-all duration-300 flex flex-col ${collapsed ? "w-16" : "w-56"}`}>
      <div className="flex items-center justify-between px-4 py-5 border-b border-gray-800">
        {!collapsed && (
          <div>
            <p className="text-xs tracking-[0.3em] uppercase font-light">Ocean Suite</p>
            <p className="text-[9px] text-gray-500 tracking-widest uppercase">Admin Panel</p>
          </div>
        )}
        <button onClick={() => setCollapsed(c => !c)} className="text-gray-400 hover:text-white transition ml-auto">
          {collapsed ? <FaBars size={14} /> : <FaTimes size={14} />}
        </button>
      </div>

      <nav className="flex-1 py-4 space-y-1 px-2">
        {navItems.map(item => (
          <button key={item.path} onClick={() => navigate(item.path)}
            className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-xl text-xs tracking-wide transition ${
              current === item.path ? "bg-white text-black font-semibold" : "text-gray-400 hover:bg-gray-800 hover:text-white"
            }`}>
            <span>{item.icon}</span>
            {!collapsed && <span>{item.label}</span>}
          </button>
        ))}
      </nav>

      <div className="p-3 border-t border-gray-800 space-y-1">
        {!collapsed && user && (
          <div className="px-3 py-2 mb-2">
            <p className="text-xs text-white font-medium truncate">{user.name}</p>
            <p className="text-[10px] text-gray-500 truncate">{user.email}</p>
          </div>
        )}
        <button onClick={() => navigate("/")}
          className="w-full flex items-center gap-3 px-3 py-2.5 rounded-xl text-xs text-gray-400 hover:bg-gray-800 hover:text-white transition">
          <FaEye size={12} />
          {!collapsed && <span>View Site</span>}
        </button>
        <button onClick={() => { logout(); navigate("/login"); }}
          className="w-full flex items-center gap-3 px-3 py-2.5 rounded-xl text-xs text-red-400 hover:bg-red-900/30 transition">
          <FaSignOutAlt size={12} />
          {!collapsed && <span>Sign Out</span>}
        </button>
      </div>
    </aside>
  );
}

// ── Dashboard ──────────────────────────────────────────────────────────────
function Dashboard() {
  const [stats,    setStats]    = useState(null);
  const [bookings, setBookings] = useState([]);
  const [rooms,    setRooms]    = useState([]);
  const [loading,  setLoading]  = useState(true);

  useEffect(() => {
    Promise.all([
      bookingsAPI.getStats(),
      bookingsAPI.getAll(),
      roomsAPI.getAll(),
    ]).then(([s, b, r]) => {
      setStats(s);
      setBookings(b.slice(0, 5));
      setRooms(r);
    }).catch(console.error)
      .finally(() => setLoading(false));
  }, []);

  if (loading) return <Loader />;

  const statCards = [
    { label: "Total Bookings",    value: stats?.total || 0,                              icon: <FaCalendarAlt size={16} />, color: "bg-blue-50 text-blue-500"    },
    { label: "Total Revenue",     value: `₹${(stats?.totalRevenue || 0).toLocaleString()}`, icon: <FaRupeeSign size={16} />,   color: "bg-green-50 text-green-500"  },
    { label: "Confirmed",         value: stats?.confirmed || 0,                          icon: <FaBed size={16} />,         color: "bg-purple-50 text-purple-500" },
    { label: "Pending",           value: stats?.pending || 0,                            icon: <FaEnvelope size={16} />,    color: "bg-orange-50 text-orange-500" },
  ];

  return (
    <div className="space-y-8">
      <div>
        <p className="text-xs tracking-[0.3em] uppercase text-gray-400 mb-1">Welcome back</p>
        <h1 className="text-2xl font-light tracking-wide">Dashboard</h1>
      </div>

      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        {statCards.map((s, i) => (
          <div key={i} className="bg-white rounded-2xl p-5 shadow-sm border border-gray-100">
            <div className={`w-10 h-10 rounded-xl flex items-center justify-center mb-3 ${s.color}`}>{s.icon}</div>
            <p className="text-2xl font-light mb-1">{s.value}</p>
            <p className="text-[10px] tracking-widest uppercase text-gray-400">{s.label}</p>
          </div>
        ))}
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {/* Room status */}
        <div className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100">
          <p className="text-xs tracking-[0.3em] uppercase text-gray-400 mb-5">Room Status</p>
          <div className="space-y-3">
            {rooms.map((room, i) => (
              <div key={i} className="flex items-center justify-between">
                <p className="text-xs text-gray-600 truncate flex-1">{room.name}</p>
                <StatusBadge status={room.status} />
              </div>
            ))}
            {rooms.length === 0 && <p className="text-xs text-gray-400">No rooms found</p>}
          </div>
        </div>

        {/* Recent bookings */}
        <div className="md:col-span-2 bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden">
          <div className="flex items-center justify-between px-6 py-4 border-b border-gray-100">
            <p className="text-xs tracking-[0.3em] uppercase text-gray-400">Recent Bookings</p>
            <Link to="/admin/bookings" className="text-xs text-black underline underline-offset-2 hover:opacity-60">View All</Link>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead className="bg-[#fafaf9]">
                <tr>
                  {["Guest", "Room", "Check-in", "Total", "Status"].map(h => (
                    <th key={h} className="text-left text-[10px] tracking-widest uppercase text-gray-400 px-5 py-3">{h}</th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {bookings.map((b, i) => (
                  <tr key={i} className="border-t border-gray-50 hover:bg-[#fafaf9] transition">
                    <td className="px-5 py-3 text-xs font-medium">{b.guestName}</td>
                    <td className="px-5 py-3 text-xs text-gray-600">{b.room}</td>
                    <td className="px-5 py-3 text-xs text-gray-600">{new Date(b.checkIn).toLocaleDateString()}</td>
                    <td className="px-5 py-3 text-xs font-medium">₹{b.totalPrice?.toLocaleString()}</td>
                    <td className="px-5 py-3"><StatusBadge status={b.status} /></td>
                  </tr>
                ))}
                {bookings.length === 0 && (
                  <tr><td colSpan={5} className="px-5 py-8 text-center text-xs text-gray-400">No bookings yet</td></tr>
                )}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>
  );
}

// ── Bookings Page ──────────────────────────────────────────────────────────
function BookingsPage() {
  const [bookings, setBookings] = useState([]);
  const [loading,  setLoading]  = useState(true);
  const [filter,   setFilter]   = useState("all");
  const [search,   setSearch]   = useState("");

  useEffect(() => {
    setLoading(true);
    bookingsAPI.getAll(filter, search)
      .then(setBookings)
      .catch(console.error)
      .finally(() => setLoading(false));
  }, [filter, search]);

  async function updateStatus(id, status) {
    try {
      await bookingsAPI.updateStatus(id, status);
      setBookings(bs => bs.map(b => b._id === id ? { ...b, status } : b));
    } catch (err) {
      alert(err.message);
    }
  }

  return (
    <div className="space-y-6">
      <div>
        <p className="text-xs tracking-[0.3em] uppercase text-gray-400 mb-1">Manage</p>
        <h1 className="text-2xl font-light tracking-wide">Bookings</h1>
      </div>

      <div className="flex flex-wrap items-center gap-3">
        <input type="text" placeholder="Search guest or room..."
          value={search} onChange={e => setSearch(e.target.value)}
          className="border border-gray-200 px-4 py-2 rounded-xl text-xs outline-none focus:border-black transition w-56" />
        {["all","confirmed","pending","completed","cancelled"].map(f => (
          <button key={f} onClick={() => setFilter(f)}
            className={`px-4 py-2 rounded-full text-xs tracking-widest uppercase transition ${
              filter === f ? "bg-black text-white" : "bg-white border border-gray-200 text-gray-500 hover:border-black"
            }`}>{f}</button>
        ))}
      </div>

      {loading ? <Loader /> : (
        <div className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead className="bg-[#fafaf9]">
                <tr>
                  {["Guest","Room","Check-in","Check-out","Guests","Total","Status","Actions"].map(h => (
                    <th key={h} className="text-left text-[10px] tracking-widest uppercase text-gray-400 px-5 py-3 whitespace-nowrap">{h}</th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {bookings.map((b, i) => (
                  <tr key={i} className="border-t border-gray-50 hover:bg-[#fafaf9] transition">
                    <td className="px-5 py-3 text-xs font-medium whitespace-nowrap">{b.guestName}</td>
                    <td className="px-5 py-3 text-xs text-gray-600 whitespace-nowrap">{b.room}</td>
                    <td className="px-5 py-3 text-xs text-gray-600 whitespace-nowrap">{new Date(b.checkIn).toLocaleDateString()}</td>
                    <td className="px-5 py-3 text-xs text-gray-600 whitespace-nowrap">{new Date(b.checkOut).toLocaleDateString()}</td>
                    <td className="px-5 py-3 text-xs text-gray-600">{b.adults + (b.children || 0)}</td>
                    <td className="px-5 py-3 text-xs font-medium whitespace-nowrap">₹{b.totalPrice?.toLocaleString()}</td>
                    <td className="px-5 py-3"><StatusBadge status={b.status} /></td>
                    <td className="px-5 py-3">
                      <div className="flex items-center gap-2">
                        {b.status === "pending" && (
                          <>
                            <button onClick={() => updateStatus(b._id, "confirmed")}
                              className="w-7 h-7 rounded-lg bg-green-50 text-green-600 flex items-center justify-center hover:bg-green-100 transition" title="Confirm">
                              <FaCheck size={10} />
                            </button>
                            <button onClick={() => updateStatus(b._id, "cancelled")}
                              className="w-7 h-7 rounded-lg bg-red-50 text-red-500 flex items-center justify-center hover:bg-red-100 transition" title="Cancel">
                              <FaX size={10} />
                            </button>
                          </>
                        )}
                        {b.status === "confirmed" && (
                          <button onClick={() => updateStatus(b._id, "completed")}
                            className="text-[10px] tracking-widest border border-gray-200 px-2 py-1 rounded-lg hover:border-black transition whitespace-nowrap">
                            Mark Done
                          </button>
                        )}
                      </div>
                    </td>
                  </tr>
                ))}
                {bookings.length === 0 && (
                  <tr><td colSpan={8} className="text-center py-12 text-gray-400 text-xs">No bookings found</td></tr>
                )}
              </tbody>
            </table>
          </div>
        </div>
      )}
    </div>
  );
}

// ── Rooms Page ─────────────────────────────────────────────────────────────
function RoomsPage() {
  const [rooms,    setRooms]    = useState([]);
  const [loading,  setLoading]  = useState(true);
  const [editing,  setEditing]  = useState(null);
  const [showForm, setShowForm] = useState(false);
  const [form,     setForm]     = useState({ name:"", type:"", bed:"", price:"", maxGuests:"", status:"available" });

  useEffect(() => {
    roomsAPI.getAll()
      .then(setRooms)
      .catch(console.error)
      .finally(() => setLoading(false));
  }, []);

  async function handleSave() {
    try {
      if (editing) {
        const data = await roomsAPI.update(editing, form);
        setRooms(rs => rs.map(r => r._id === editing ? data.room : r));
      } else {
        const data = await roomsAPI.create(form);
        setRooms(rs => [...rs, data.room]);
      }
      setShowForm(false); setEditing(null);
      setForm({ name:"", type:"", bed:"", price:"", maxGuests:"", status:"available" });
    } catch (err) { alert(err.message); }
  }

  async function handleDelete(id) {
    if (!window.confirm("Delete this room?")) return;
    try {
      await roomsAPI.delete(id);
      setRooms(rs => rs.filter(r => r._id !== id));
    } catch (err) { alert(err.message); }
  }

  async function updateStatus(id, status) {
    try {
      await roomsAPI.update(id, { status });
      setRooms(rs => rs.map(r => r._id === id ? { ...r, status } : r));
    } catch (err) { alert(err.message); }
  }

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <p className="text-xs tracking-[0.3em] uppercase text-gray-400 mb-1">Manage</p>
          <h1 className="text-2xl font-light tracking-wide">Rooms</h1>
        </div>
        <button onClick={() => { setEditing(null); setForm({ name:"", type:"", bed:"", price:"", maxGuests:"", status:"available" }); setShowForm(true); }}
          className="bg-black text-white text-xs tracking-widest uppercase px-5 py-2.5 rounded-xl hover:bg-gray-900 transition">
          + Add Room
        </button>
      </div>

      {showForm && (
        <div className="fixed inset-0 bg-black/40 z-50 flex items-center justify-center px-4">
          <div className="bg-white rounded-2xl p-8 w-full max-w-md shadow-2xl">
            <h3 className="text-lg font-light tracking-wide mb-6">{editing ? "Edit Room" : "Add New Room"}</h3>
            <div className="space-y-4">
              {[
                { label:"Room Name",   field:"name",      placeholder:"Ocean View Suite" },
                { label:"Type",        field:"type",      placeholder:"Suite / Family"   },
                { label:"Bed Type",    field:"bed",       placeholder:"King Bed"         },
                { label:"Price/Night", field:"price",     placeholder:"3500"             },
                { label:"Max Guests",  field:"maxGuests", placeholder:"2"                },
              ].map(({ label, field, placeholder }) => (
                <div key={field}>
                  <label className="text-[10px] tracking-widest uppercase text-gray-400 mb-1.5 block">{label}</label>
                  <input value={form[field]} onChange={e => setForm(f => ({ ...f, [field]: e.target.value }))}
                    placeholder={placeholder}
                    className="w-full border border-gray-200 px-4 py-2.5 rounded-xl text-sm outline-none focus:border-black transition" />
                </div>
              ))}
              <div>
                <label className="text-[10px] tracking-widest uppercase text-gray-400 mb-1.5 block">Status</label>
                <select value={form.status} onChange={e => setForm(f => ({ ...f, status: e.target.value }))}
                  className="w-full border border-gray-200 px-4 py-2.5 rounded-xl text-sm outline-none focus:border-black transition bg-white">
                  <option value="available">Available</option>
                  <option value="occupied">Occupied</option>
                  <option value="maintenance">Maintenance</option>
                </select>
              </div>
            </div>
            <div className="flex gap-3 mt-6">
              <button onClick={handleSave} className="flex-1 bg-black text-white py-2.5 rounded-xl text-xs tracking-widest uppercase hover:bg-gray-900 transition">
                {editing ? "Save Changes" : "Add Room"}
              </button>
              <button onClick={() => setShowForm(false)} className="flex-1 border border-gray-200 py-2.5 rounded-xl text-xs tracking-widest uppercase hover:border-black transition">
                Cancel
              </button>
            </div>
          </div>
        </div>
      )}

      {loading ? <Loader /> : (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          {rooms.map((room, i) => (
            <div key={i} className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100">
              <div className="flex items-start justify-between mb-4">
                <div>
                  <h3 className="font-semibold tracking-wide mb-1">{room.name}</h3>
                  <p className="text-xs text-gray-400">{room.type} · {room.bed}</p>
                </div>
                <StatusBadge status={room.status} />
              </div>
              <div className="grid grid-cols-2 gap-3 mb-5">
                <div className="bg-[#f5f5f5] rounded-xl p-3">
                  <p className="text-[9px] tracking-widest uppercase text-gray-400 mb-0.5">Price / Night</p>
                  <p className="text-sm font-semibold">₹{Number(room.price).toLocaleString()}</p>
                </div>
                <div className="bg-[#f5f5f5] rounded-xl p-3">
                  <p className="text-[9px] tracking-widest uppercase text-gray-400 mb-0.5">Max Guests</p>
                  <p className="text-sm font-semibold">{room.maxGuests} Guests</p>
                </div>
              </div>
              <div className="flex items-center gap-2 flex-wrap">
                <select value={room.status} onChange={e => updateStatus(room._id, e.target.value)}
                  className="text-xs border border-gray-200 px-3 py-1.5 rounded-lg outline-none focus:border-black transition bg-white">
                  <option value="available">Available</option>
                  <option value="occupied">Occupied</option>
                  <option value="maintenance">Maintenance</option>
                </select>
                <button onClick={() => { setForm({ name:room.name, type:room.type, bed:room.bed, price:room.price, maxGuests:room.maxGuests, status:room.status }); setEditing(room._id); setShowForm(true); }}
                  className="flex items-center gap-1.5 text-xs border border-gray-200 px-3 py-1.5 rounded-lg hover:border-black transition">
                  <FaEdit size={10} /> Edit
                </button>
                <button onClick={() => handleDelete(room._id)}
                  className="flex items-center gap-1.5 text-xs border border-red-200 text-red-400 px-3 py-1.5 rounded-lg hover:bg-red-50 transition">
                  <FaTrash size={10} /> Delete
                </button>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

// ── Enquiries Page ─────────────────────────────────────────────────────────
function EnquiriesPage() {
  const [enquiries, setEnquiries] = useState([]);
  const [loading,   setLoading]   = useState(true);
  const [selected,  setSelected]  = useState(null);
  const [filter,    setFilter]    = useState("all");

  useEffect(() => {
    setLoading(true);
    enquiriesAPI.getAll(filter)
      .then(setEnquiries)
      .catch(console.error)
      .finally(() => setLoading(false));
  }, [filter]);

  async function handleSelect(e) {
    setSelected(e);
    if (e.status === "unread") {
      try {
        await enquiriesAPI.markRead(e._id);
        setEnquiries(es => es.map(en => en._id === e._id ? { ...en, status: "read" } : en));
      } catch {}
    }
  }

  async function handleDelete(id) {
    try {
      await enquiriesAPI.delete(id);
      setEnquiries(es => es.filter(e => e._id !== id));
      if (selected?._id === id) setSelected(null);
    } catch (err) { alert(err.message); }
  }

  const unreadCount = enquiries.filter(e => e.status === "unread").length;

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between flex-wrap gap-3">
        <div>
          <p className="text-xs tracking-[0.3em] uppercase text-gray-400 mb-1">Manage</p>
          <h1 className="text-2xl font-light tracking-wide">Enquiries</h1>
        </div>
        <div className="flex gap-2">
          {["all","unread","read"].map(f => (
            <button key={f} onClick={() => setFilter(f)}
              className={`px-4 py-2 rounded-full text-xs tracking-widest uppercase transition ${
                filter === f ? "bg-black text-white" : "bg-white border border-gray-200 text-gray-500 hover:border-black"
              }`}>
              {f} {f === "unread" && unreadCount > 0 && `(${unreadCount})`}
            </button>
          ))}
        </div>
      </div>

      {loading ? <Loader /> : (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="space-y-3">
            {enquiries.map((e, i) => (
              <div key={i} onClick={() => handleSelect(e)}
                className={`bg-white rounded-2xl p-5 shadow-sm border cursor-pointer transition ${
                  selected?._id === e._id ? "border-black" : "border-gray-100 hover:border-gray-300"
                }`}>
                <div className="flex items-start justify-between mb-2">
                  <div className="flex items-center gap-3">
                    <div className="w-8 h-8 rounded-full bg-black text-white flex items-center justify-center text-xs font-semibold">
                      {e.name[0]}
                    </div>
                    <div>
                      <p className="text-sm font-medium">{e.name}</p>
                      <p className="text-[10px] text-gray-400">{e.email}</p>
                    </div>
                  </div>
                  <StatusBadge status={e.status} />
                </div>
                <p className="text-xs font-medium text-gray-700 mb-1">{e.subject}</p>
                <p className="text-xs text-gray-400 truncate">{e.message}</p>
                <p className="text-[10px] text-gray-300 mt-2">{new Date(e.createdAt).toLocaleDateString()}</p>
              </div>
            ))}
            {enquiries.length === 0 && (
              <div className="text-center py-12 text-gray-400 text-xs">No enquiries found</div>
            )}
          </div>

          <div className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100">
            {selected ? (
              <div>
                <div className="flex items-start justify-between mb-5">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-full bg-black text-white flex items-center justify-center font-semibold">
                      {selected.name[0]}
                    </div>
                    <div>
                      <p className="font-semibold">{selected.name}</p>
                      <p className="text-xs text-gray-400">{selected.email}</p>
                      {selected.phone && <p className="text-xs text-gray-400">{selected.phone}</p>}
                    </div>
                  </div>
                  <button onClick={() => handleDelete(selected._id)} className="text-red-400 hover:text-red-600 transition">
                    <FaTrash size={13} />
                  </button>
                </div>
                <div className="bg-[#f5f5f5] rounded-xl p-4 mb-4">
                  <p className="text-[10px] tracking-widest uppercase text-gray-400 mb-1">Subject</p>
                  <p className="text-sm font-medium">{selected.subject}</p>
                </div>
                <div className="bg-[#f5f5f5] rounded-xl p-4 mb-4">
                  <p className="text-[10px] tracking-widest uppercase text-gray-400 mb-2">Message</p>
                  <p className="text-sm text-gray-700 leading-relaxed">{selected.message}</p>
                </div>
                <p className="text-[10px] text-gray-400 tracking-wide mb-5">
                  {new Date(selected.createdAt).toLocaleDateString()}
                </p>
                <a href={`mailto:${selected.email}?subject=Re: ${selected.subject}`}
                  className="w-full bg-black text-white py-2.5 rounded-xl text-xs tracking-widest uppercase hover:bg-gray-900 transition flex items-center justify-center gap-2">
                  <FaEnvelope size={11} /> Reply via Email
                </a>
              </div>
            ) : (
              <div className="h-full flex items-center justify-center text-gray-300 text-xs tracking-wide">
                Select an enquiry to view details
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
}

// ── Admin Layout ───────────────────────────────────────────────────────────
export default function AdminPanel() {
  const [collapsed, setCollapsed] = useState(false);
  const { user, isAdmin } = useAuth();

  if (!user)    return <Navigate to="/login" />;
  if (!isAdmin) return <Navigate to="/" />;

  return (
    <div className="min-h-screen bg-[#fafaf9] flex">
      <Sidebar collapsed={collapsed} setCollapsed={setCollapsed} />
      <main className={`flex-1 transition-all duration-300 ${collapsed ? "ml-16" : "ml-56"} p-8 min-h-screen`}>
        <Routes>
          <Route path="/"          element={<Dashboard />}     />
          <Route path="/bookings"  element={<BookingsPage />}  />
          <Route path="/rooms"     element={<RoomsPage />}     />
          <Route path="/enquiries" element={<EnquiriesPage />} />
          <Route path="*"          element={<Navigate to="/admin" />} />
        </Routes>
      </main>
    </div>
  );
}
