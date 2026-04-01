// import React, { useState } from "react";
// import { useNavigate } from "react-router-dom";
// import { useAuth } from "../context/AuthContext";
// import {
//   FaUser, FaCalendarAlt, FaLock, FaSignOutAlt,
//   FaEye, FaEyeSlash, FaChevronRight, FaMapMarkerAlt,
// } from "react-icons/fa";

// // ── Mock bookings data ─────────────────────────────────────────────────────
// const mockBookings = [
//   {
//     id: "BK-2025-001",
//     room: "Ocean View Suite",
//     checkIn: "2025-04-10",
//     checkOut: "2025-04-14",
//     guests: 2,
//     nights: 4,
//     total: 14000,
//     status: "upcoming",
//     image: null,
//   },
//   {
//     id: "BK-2024-089",
//     room: "Family Suite",
//     checkIn: "2024-12-22",
//     checkOut: "2024-12-27",
//     guests: 4,
//     nights: 5,
//     total: 32500,
//     status: "completed",
//     image: null,
//   },
//   {
//     id: "BK-2024-044",
//     room: "Hillside Retreat",
//     checkIn: "2024-08-01",
//     checkOut: "2024-08-04",
//     guests: 2,
//     nights: 3,
//     total: 9000,
//     status: "cancelled",
//     image: null,
//   },
// ];

// const statusStyle = {
//   upcoming:  { bg: "bg-blue-50",   text: "text-blue-600",  border: "border-blue-200",  label: "Upcoming"  },
//   completed: { bg: "bg-green-50",  text: "text-green-600", border: "border-green-200", label: "Completed" },
//   cancelled: { bg: "bg-red-50",    text: "text-red-500",   border: "border-red-200",   label: "Cancelled" },
// };

// const tabs = [
//   { id: "info",     label: "Personal Info",  icon: <FaUser size={13} />       },
//   { id: "bookings", label: "My Bookings",    icon: <FaCalendarAlt size={13} /> },
//   { id: "password", label: "Change Password",icon: <FaLock size={13} />       },
// ];

// // ── Personal Info Tab ──────────────────────────────────────────────────────
// function PersonalInfo({ user, updateUser }) {
//   const [form, setForm]     = useState({
//     firstName:   user?.name?.split(" ")[0] || "",
//     lastName:    user?.name?.split(" ")[1] || "",
//     email:       user?.email || "",
//     phone:       user?.phone || "",
//     dob:         user?.dob || "",
//     nationality: user?.nationality || "",
//     gender:      user?.gender || "",
//   });
//   const [saved,   setSaved]   = useState(false);
//   const [editing, setEditing] = useState(false);

//   function handleSave(e) {
//     e.preventDefault();
//     updateUser({
//       name: `${form.firstName} ${form.lastName}`,
//       phone: form.phone,
//       dob: form.dob,
//       nationality: form.nationality,
//       gender: form.gender,
//     });
//     setSaved(true);
//     setEditing(false);
//     setTimeout(() => setSaved(false), 3000);
//   }

//   function Field({ label, value, type = "text", onChange, options }) {
//     return (
//       <div className="flex flex-col">
//         <label className="text-[10px] tracking-[0.25em] uppercase text-gray-400 mb-1.5">{label}</label>
//         {options ? (
//           <select
//             value={value}
//             onChange={e => onChange(e.target.value)}
//             disabled={!editing}
//             className="border border-gray-200 px-4 py-2.5 rounded-xl text-sm outline-none focus:border-black transition bg-white disabled:bg-[#f9f9f9] disabled:text-gray-500"
//           >
//             <option value="">Select...</option>
//             {options.map(o => <option key={o}>{o}</option>)}
//           </select>
//         ) : (
//           <input
//             type={type}
//             value={value}
//             onChange={e => onChange(e.target.value)}
//             disabled={!editing}
//             className="border border-gray-200 px-4 py-2.5 rounded-xl text-sm outline-none focus:border-black transition disabled:bg-[#f9f9f9] disabled:text-gray-500"
//           />
//         )}
//       </div>
//     );
//   }

//   return (
//     <div>
//       <div className="flex items-center justify-between mb-6">
//         <div>
//           <h3 className="text-xl font-light tracking-wide">Personal Information</h3>
//           <p className="text-xs text-gray-400 mt-0.5 tracking-wide">Manage your profile details</p>
//         </div>
//         {!editing ? (
//           <button
//             onClick={() => setEditing(true)}
//             className="text-xs tracking-widest border border-black px-5 py-2 rounded-xl hover:bg-black hover:text-white transition"
//           >
//             Edit Profile
//           </button>
//         ) : (
//           <button
//             onClick={() => setEditing(false)}
//             className="text-xs tracking-widest text-gray-400 hover:text-black transition"
//           >
//             Cancel
//           </button>
//         )}
//       </div>

//       {saved && (
//         <div className="bg-green-50 border border-green-200 text-green-600 text-xs px-4 py-3 rounded-xl mb-5 tracking-wide">
//           ✓ Profile updated successfully
//         </div>
//       )}

//       {/* Avatar */}
//       <div className="flex items-center gap-5 mb-8 p-5 bg-[#f5f5f5] rounded-2xl">
//         <div className="w-16 h-16 rounded-full bg-black text-white flex items-center justify-center text-2xl font-light">
//           {form.firstName?.[0]?.toUpperCase() || "G"}
//         </div>
//         <div>
//           <p className="font-semibold tracking-wide">{form.firstName} {form.lastName}</p>
//           <p className="text-xs text-gray-400 mt-0.5">{form.email}</p>
//           <p className="text-[10px] tracking-widest uppercase text-gray-300 mt-1">Ocean Suite Guest</p>
//         </div>
//       </div>

//       <form onSubmit={handleSave} className="space-y-4">
//         <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
//           <Field label="First Name"   value={form.firstName}   onChange={v => setForm(f => ({...f, firstName: v}))} />
//           <Field label="Last Name"    value={form.lastName}    onChange={v => setForm(f => ({...f, lastName: v}))} />
//           <Field label="Email Address" value={form.email}      type="email" onChange={v => setForm(f => ({...f, email: v}))} />
//           <Field label="Phone Number" value={form.phone}       type="tel"   onChange={v => setForm(f => ({...f, phone: v}))} />
//           <Field label="Date of Birth" value={form.dob}        type="date"  onChange={v => setForm(f => ({...f, dob: v}))} />
//           <Field label="Nationality"  value={form.nationality} onChange={v => setForm(f => ({...f, nationality: v}))}
//             options={["Indian","American","British","Australian","Canadian","German","French","Other"]} />
//           <Field label="Gender"       value={form.gender}      onChange={v => setForm(f => ({...f, gender: v}))}
//             options={["Male","Female","Non-binary","Prefer not to say"]} />
//         </div>

//         {editing && (
//           <button
//             type="submit"
//             className="mt-2 bg-black text-white px-8 py-3 rounded-xl text-xs tracking-[0.25em] uppercase hover:bg-gray-900 transition"
//           >
//             Save Changes
//           </button>
//         )}
//       </form>
//     </div>
//   );
// }

// // ── My Bookings Tab ────────────────────────────────────────────────────────
// function MyBookings() {
//   const [filter, setFilter] = useState("all");

//   const filtered = filter === "all"
//     ? mockBookings
//     : mockBookings.filter(b => b.status === filter);

//   function fmt(dateStr) {
//     return new Date(dateStr).toLocaleDateString("en-GB", { day: "2-digit", month: "short", year: "numeric" });
//   }

//   return (
//     <div>
//       <div className="mb-6">
//         <h3 className="text-xl font-light tracking-wide">My Bookings</h3>
//         <p className="text-xs text-gray-400 mt-0.5 tracking-wide">View and manage your reservations</p>
//       </div>

//       {/* Filter tabs */}
//       <div className="flex gap-2 mb-6 flex-wrap">
//         {["all", "upcoming", "completed", "cancelled"].map(f => (
//           <button
//             key={f}
//             onClick={() => setFilter(f)}
//             className={`px-4 py-1.5 rounded-full text-xs tracking-widest uppercase transition ${
//               filter === f ? "bg-black text-white" : "bg-[#f5f5f5] text-gray-500 hover:bg-gray-200"
//             }`}
//           >
//             {f}
//           </button>
//         ))}
//       </div>

//       {/* Booking cards */}
//       {filtered.length === 0 ? (
//         <div className="text-center py-16 text-gray-400">
//           <FaCalendarAlt size={32} className="mx-auto mb-3 opacity-30" />
//           <p className="text-sm tracking-wide">No {filter} bookings found</p>
//         </div>
//       ) : (
//         <div className="space-y-4">
//           {filtered.map(booking => {
//             const s = statusStyle[booking.status];
//             return (
//               <div key={booking.id} className="border border-gray-100 rounded-2xl p-5 hover:shadow-md transition bg-white">
//                 <div className="flex items-start justify-between flex-wrap gap-3">

//                   {/* Left info */}
//                   <div className="flex-1 min-w-0">
//                     <div className="flex items-center gap-3 mb-2 flex-wrap">
//                       <h4 className="font-semibold tracking-wide">{booking.room}</h4>
//                       <span className={`text-[10px] tracking-widest uppercase px-3 py-1 rounded-full border ${s.bg} ${s.text} ${s.border}`}>
//                         {s.label}
//                       </span>
//                     </div>

//                     <div className="flex items-center gap-1 text-xs text-gray-400 mb-3">
//                       <FaMapMarkerAlt size={9} />
//                       <span className="tracking-wide">Ocean Suite · Goa</span>
//                     </div>

//                     <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
//                       {[
//                         { label: "Check-in",  value: fmt(booking.checkIn)  },
//                         { label: "Check-out", value: fmt(booking.checkOut) },
//                         { label: "Guests",    value: `${booking.guests} Guest${booking.guests > 1 ? "s" : ""}` },
//                         { label: "Duration",  value: `${booking.nights} Night${booking.nights > 1 ? "s" : ""}` },
//                       ].map((d, i) => (
//                         <div key={i}>
//                           <p className="text-[10px] tracking-widest uppercase text-gray-400 mb-0.5">{d.label}</p>
//                           <p className="text-sm font-medium">{d.value}</p>
//                         </div>
//                       ))}
//                     </div>
//                   </div>

//                   {/* Right price + actions */}
//                   <div className="text-right flex flex-col items-end gap-3">
//                     <div>
//                       <p className="text-[10px] tracking-widest uppercase text-gray-400">Total Paid</p>
//                       <p className="text-xl font-light">₹{booking.total.toLocaleString()}</p>
//                     </div>
//                     <p className="text-[10px] text-gray-300 tracking-widest">{booking.id}</p>
//                     <div className="flex gap-2">
//                       {booking.status === "upcoming" && (
//                         <button className="text-xs tracking-widest border border-red-200 text-red-400 px-3 py-1.5 rounded-lg hover:bg-red-50 transition">
//                           Cancel
//                         </button>
//                       )}
//                       {booking.status === "completed" && (
//                         <button className="text-xs tracking-widest border border-gray-200 text-gray-500 px-3 py-1.5 rounded-lg hover:bg-gray-50 transition">
//                           Review
//                         </button>
//                       )}
//                       <button className="text-xs tracking-widest border border-black text-black px-3 py-1.5 rounded-lg hover:bg-black hover:text-white transition">
//                         View Details
//                       </button>
//                     </div>
//                   </div>
//                 </div>
//               </div>
//             );
//           })}
//         </div>
//       )}
//     </div>
//   );
// }

// // ── Change Password Tab ────────────────────────────────────────────────────
// function ChangePassword() {
//   const [form, setForm]       = useState({ current: "", newPass: "", confirm: "" });
//   const [show, setShow]       = useState({ current: false, newPass: false, confirm: false });
//   const [error,   setError]   = useState("");
//   const [success, setSuccess] = useState("");
//   const [loading, setLoading] = useState(false);

//   function getStrength(pw) {
//     let s = 0;
//     if (pw.length >= 8)          s++;
//     if (/[A-Z]/.test(pw))        s++;
//     if (/[0-9]/.test(pw))        s++;
//     if (/[^A-Za-z0-9]/.test(pw)) s++;
//     return s;
//   }
//   const strength      = getStrength(form.newPass);
//   const strengthLabel = ["", "Weak", "Fair", "Good", "Strong"];
//   const strengthColor = ["", "bg-red-400", "bg-yellow-400", "bg-blue-400", "bg-green-500"];

//   async function handleSubmit(e) {
//     e.preventDefault();
//     setError(""); setSuccess("");
//     if (!form.current)              return setError("Please enter your current password.");
//     if (form.newPass.length < 6)    return setError("New password must be at least 6 characters.");
//     if (strength < 2)               return setError("Please choose a stronger password.");
//     if (form.newPass !== form.confirm) return setError("New passwords do not match.");
//     if (form.current === form.newPass) return setError("New password must differ from current.");

//     setLoading(true);
//     await new Promise(r => setTimeout(r, 1200));
//     setLoading(false);
//     setSuccess("Password updated successfully!");
//     setForm({ current: "", newPass: "", confirm: "" });
//   }

//   function PassField({ label, field }) {
//     return (
//       <div className="flex flex-col">
//         <label className="text-[10px] tracking-[0.25em] uppercase text-gray-400 mb-1.5">{label}</label>
//         <div className="relative">
//           <input
//             type={show[field] ? "text" : "password"}
//             value={form[field]}
//             onChange={e => setForm(f => ({...f, [field]: e.target.value}))}
//             placeholder="••••••••"
//             required
//             className="w-full border border-gray-200 px-4 py-2.5 rounded-xl text-sm outline-none focus:border-black transition pr-10"
//           />
//           <button
//             type="button"
//             onClick={() => setShow(s => ({...s, [field]: !s[field]}))}
//             className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 hover:text-black transition"
//           >
//             {show[field] ? <FaEyeSlash size={13} /> : <FaEye size={13} />}
//           </button>
//         </div>
//       </div>
//     );
//   }

//   return (
//     <div className="max-w-md">
//       <div className="mb-6">
//         <h3 className="text-xl font-light tracking-wide">Change Password</h3>
//         <p className="text-xs text-gray-400 mt-0.5 tracking-wide">Keep your account secure</p>
//       </div>

//       {error && (
//         <div className="bg-red-50 border border-red-200 text-red-500 text-xs px-4 py-3 rounded-xl mb-5 tracking-wide">
//           ⚠ {error}
//         </div>
//       )}
//       {success && (
//         <div className="bg-green-50 border border-green-200 text-green-600 text-xs px-4 py-3 rounded-xl mb-5 tracking-wide">
//           ✓ {success}
//         </div>
//       )}

//       <form onSubmit={handleSubmit} className="space-y-4">
//         <PassField label="Current Password" field="current" />
//         <PassField label="New Password"     field="newPass" />

//         {/* Strength meter */}
//         {form.newPass.length > 0 && (
//           <div>
//             <div className="flex gap-1 mb-1">
//               {[1,2,3,4].map(i => (
//                 <div key={i} className={`h-1 flex-1 rounded-full transition-all duration-300 ${i <= strength ? strengthColor[strength] : "bg-gray-200"}`} />
//               ))}
//             </div>
//             <p className="text-[10px] text-gray-400 tracking-wide">{strengthLabel[strength]} password</p>
//           </div>
//         )}

//         <PassField label="Confirm New Password" field="confirm" />

//         {form.confirm && form.confirm !== form.newPass && (
//           <p className="text-[10px] text-red-400 tracking-wide">Passwords do not match</p>
//         )}

//         {/* Security tips */}
//         <div className="bg-[#f5f5f5] rounded-xl p-4 space-y-1">
//           <p className="text-[10px] tracking-widest uppercase text-gray-400 mb-2">Password Tips</p>
//           {[
//             "At least 8 characters long",
//             "Include uppercase letters",
//             "Include numbers",
//             "Include special characters (!@#$)",
//           ].map((tip, i) => (
//             <p key={i} className="text-xs text-gray-500 flex items-center gap-2">
//               <span className="text-gray-300">—</span> {tip}
//             </p>
//           ))}
//         </div>

//         <button
//           type="submit"
//           disabled={loading}
//           className="w-full bg-black text-white py-3 rounded-xl text-xs tracking-[0.25em] uppercase hover:bg-gray-900 transition disabled:bg-gray-300 flex items-center justify-center gap-2"
//         >
//           {loading ? (
//             <>
//               <span className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
//               Updating...
//             </>
//           ) : "Update Password"}
//         </button>
//       </form>
//     </div>
//   );
// }

// // ── Main ProfilePage ───────────────────────────────────────────────────────
// export default function ProfilePage() {
//   const { user, logout, updateUser } = useAuth();
//   const navigate = useNavigate();
//   const [activeTab, setActiveTab] = useState("info");

//   function handleLogout() {
//     logout();
//     navigate("/login");
//   }

//   return (
//     <div className="min-h-screen bg-[#fafaf9] pt-24 pb-16 px-4">
//       <div className="max-w-5xl mx-auto">

//         {/* Page header */}
//         <div className="mb-8">
//           <p className="text-xs tracking-[0.4em] uppercase text-gray-400 mb-1">Ocean Suite · Goa</p>
//           <h1 className="text-3xl font-light tracking-wide">My Account</h1>
//         </div>

//         <div className="flex flex-col md:flex-row gap-8">

//           {/* ── Sidebar nav ── */}
//           <aside className="md:w-64 flex-shrink-0">
//             <div className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden">

//               {/* User card */}
//               <div className="bg-black text-white p-6">
//                 <div className="w-12 h-12 rounded-full bg-white/10 flex items-center justify-center text-xl font-light mb-3">
//                   {user?.name?.[0]?.toUpperCase() || "G"}
//                 </div>
//                 <p className="font-medium tracking-wide text-sm">{user?.name || "Guest"}</p>
//                 <p className="text-white/50 text-xs mt-0.5 truncate">{user?.email || ""}</p>
//               </div>

//               {/* Nav items */}
//               <nav className="p-2">
//                 {tabs.map(tab => (
//                   <button
//                     key={tab.id}
//                     onClick={() => setActiveTab(tab.id)}
//                     className={`w-full flex items-center justify-between px-4 py-3 rounded-xl text-sm transition mb-0.5 ${
//                       activeTab === tab.id
//                         ? "bg-[#f5f5f5] text-black font-medium"
//                         : "text-gray-500 hover:bg-gray-50 hover:text-black"
//                     }`}
//                   >
//                     <span className="flex items-center gap-3">
//                       <span className="text-gray-400">{tab.icon}</span>
//                       <span className="tracking-wide text-xs">{tab.label}</span>
//                     </span>
//                     <FaChevronRight size={9} className="text-gray-300" />
//                   </button>
//                 ))}

//                 {/* Logout */}
//                 <button
//                   onClick={handleLogout}
//                   className="w-full flex items-center gap-3 px-4 py-3 rounded-xl text-sm text-red-400 hover:bg-red-50 transition mt-2"
//                 >
//                   <FaSignOutAlt size={13} />
//                   <span className="tracking-wide text-xs">Sign Out</span>
//                 </button>
//               </nav>
//             </div>
//           </aside>

//           {/* ── Main content ── */}
//           <main className="flex-1 bg-white rounded-2xl shadow-sm border border-gray-100 p-8">
//             {activeTab === "info"     && <PersonalInfo user={user} updateUser={updateUser} />}
//             {activeTab === "bookings" && <MyBookings />}
//             {activeTab === "password" && <ChangePassword />}
//           </main>

//         </div>
//       </div>
//     </div>
//   );
// }




import React, { useState, useEffect } from "react";
import { useNavigate, Link } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import { bookingsAPI, authAPI } from "../services/api";
import {
  FaUser, FaCalendarAlt, FaLock, FaSignOutAlt,
  FaEye, FaEyeSlash, FaChevronRight, FaMapMarkerAlt,
} from "react-icons/fa";

const tabs = [
  { id: "info",     label: "Personal Info",   icon: <FaUser size={13} />        },
  { id: "bookings", label: "My Bookings",     icon: <FaCalendarAlt size={13} /> },
  { id: "password", label: "Change Password", icon: <FaLock size={13} />        },
];

const statusStyle = {
  confirmed: { bg:"bg-blue-50",  text:"text-blue-600",  border:"border-blue-200",  label:"Confirmed" },
  pending:   { bg:"bg-yellow-50",text:"text-yellow-600",border:"border-yellow-200",label:"Pending"   },
  completed: { bg:"bg-green-50", text:"text-green-600", border:"border-green-200", label:"Completed" },
  cancelled: { bg:"bg-red-50",   text:"text-red-500",   border:"border-red-200",   label:"Cancelled" },
};

function Loader() {
  return (
    <div className="flex items-center justify-center py-16">
      <span className="w-8 h-8 border-2 border-gray-200 border-t-black rounded-full animate-spin" />
    </div>
  );
}

// ── Personal Info ──────────────────────────────────────────────────────────
function PersonalInfo({ user, updateUser }) {
  const [form, setForm] = useState({
    firstName:   user?.firstName || user?.name?.split(" ")[0] || "",
    lastName:    user?.lastName  || user?.name?.split(" ")[1] || "",
    email:       user?.email       || "",
    phone:       user?.phone       || "",
    dob:         user?.dob         || "",
    nationality: user?.nationality || "",
    gender:      user?.gender      || "",
  });
  const [editing, setEditing] = useState(false);
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState("");
  const [error,   setError]   = useState("");

  async function handleSave(e) {
    e.preventDefault();
    setLoading(true); setError(""); setSuccess("");
    try {
      await updateUser(form);
      setSuccess("Profile updated successfully!");
      setEditing(false);
      setTimeout(() => setSuccess(""), 3000);
    } catch (err) {
      setError(err.message || "Failed to update profile.");
    } finally {
      setLoading(false);
    }
  }

  function Field({ label, value, type="text", onChange, options }) {
    return (
      <div className="flex flex-col">
        <label className="text-[10px] tracking-[0.25em] uppercase text-gray-400 mb-1.5">{label}</label>
        {options ? (
          <select value={value} onChange={e => onChange(e.target.value)} disabled={!editing}
            className="border border-gray-200 px-4 py-2.5 rounded-xl text-sm outline-none focus:border-black transition bg-white disabled:bg-[#f9f9f9] disabled:text-gray-500">
            <option value="">Select...</option>
            {options.map(o => <option key={o}>{o}</option>)}
          </select>
        ) : (
          <input type={type} value={value} onChange={e => onChange(e.target.value)} disabled={!editing}
            className="border border-gray-200 px-4 py-2.5 rounded-xl text-sm outline-none focus:border-black transition disabled:bg-[#f9f9f9] disabled:text-gray-500" />
        )}
      </div>
    );
  }

  return (
    <div>
      <div className="flex items-center justify-between mb-6">
        <div>
          <h3 className="text-xl font-light tracking-wide">Personal Information</h3>
          <p className="text-xs text-gray-400 mt-0.5 tracking-wide">Manage your profile details</p>
        </div>
        {!editing
          ? <button onClick={() => setEditing(true)} className="text-xs tracking-widest border border-black px-5 py-2 rounded-xl hover:bg-black hover:text-white transition">Edit Profile</button>
          : <button onClick={() => setEditing(false)} className="text-xs tracking-widest text-gray-400 hover:text-black transition">Cancel</button>
        }
      </div>

      {success && <div className="bg-green-50 border border-green-200 text-green-600 text-xs px-4 py-3 rounded-xl mb-5 tracking-wide">✓ {success}</div>}
      {error   && <div className="bg-red-50 border border-red-200 text-red-500 text-xs px-4 py-3 rounded-xl mb-5 tracking-wide">⚠ {error}</div>}

      {/* Avatar */}
      <div className="flex items-center gap-5 mb-8 p-5 bg-[#f5f5f5] rounded-2xl">
        <div className="w-16 h-16 rounded-full bg-black text-white flex items-center justify-center text-2xl font-light">
          {form.firstName?.[0]?.toUpperCase() || "G"}
        </div>
        <div>
          <p className="font-semibold tracking-wide">{form.firstName} {form.lastName}</p>
          <p className="text-xs text-gray-400 mt-0.5">{form.email}</p>
          <p className="text-[10px] tracking-widest uppercase text-gray-300 mt-1">Ocean Suite Guest</p>
        </div>
      </div>

      <form onSubmit={handleSave} className="space-y-4">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <Field label="First Name"    value={form.firstName}   onChange={v => setForm(f => ({...f, firstName: v}))} />
          <Field label="Last Name"     value={form.lastName}    onChange={v => setForm(f => ({...f, lastName: v}))} />
          <Field label="Email Address" value={form.email}       type="email" onChange={v => setForm(f => ({...f, email: v}))} />
          <Field label="Phone Number"  value={form.phone}       type="tel"   onChange={v => setForm(f => ({...f, phone: v}))} />
          <Field label="Date of Birth" value={form.dob}         type="date"  onChange={v => setForm(f => ({...f, dob: v}))} />
          <Field label="Nationality"   value={form.nationality} onChange={v => setForm(f => ({...f, nationality: v}))}
            options={["Indian","American","British","Australian","Canadian","German","French","Other"]} />
          <Field label="Gender"        value={form.gender}      onChange={v => setForm(f => ({...f, gender: v}))}
            options={["Male","Female","Non-binary","Prefer not to say"]} />
        </div>
        {editing && (
          <button type="submit" disabled={loading}
            className="mt-2 bg-black text-white px-8 py-3 rounded-xl text-xs tracking-[0.25em] uppercase hover:bg-gray-900 transition disabled:bg-gray-300 flex items-center gap-2">
            {loading ? <><span className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />Saving...</> : "Save Changes"}
          </button>
        )}
      </form>
    </div>
  );
}

// ── My Bookings ────────────────────────────────────────────────────────────
function MyBookings() {
  const [bookings, setBookings] = useState([]);
  const [loading,  setLoading]  = useState(true);
  const [filter,   setFilter]   = useState("all");
  const [error,    setError]    = useState("");

  useEffect(() => {
    bookingsAPI.getMine()
      .then(setBookings)
      .catch(e => setError(e.message))
      .finally(() => setLoading(false));
  }, []);

  async function handleCancel(id) {
    if (!window.confirm("Cancel this booking?")) return;
    try {
      await bookingsAPI.cancel(id);
      setBookings(bs => bs.map(b => b._id === id ? { ...b, status: "cancelled" } : b));
    } catch (err) {
      alert(err.message);
    }
  }

  const filtered = filter === "all" ? bookings : bookings.filter(b => b.status === filter);

  function fmt(dateStr) {
    return new Date(dateStr).toLocaleDateString("en-GB", { day:"2-digit", month:"short", year:"numeric" });
  }

  return (
    <div>
      <div className="mb-6">
        <h3 className="text-xl font-light tracking-wide">My Bookings</h3>
        <p className="text-xs text-gray-400 mt-0.5 tracking-wide">View and manage your reservations</p>
      </div>

      {error && <div className="bg-red-50 border border-red-200 text-red-500 text-xs px-4 py-3 rounded-xl mb-4 tracking-wide">⚠ {error}</div>}

      <div className="flex gap-2 mb-6 flex-wrap">
        {["all","confirmed","pending","completed","cancelled"].map(f => (
          <button key={f} onClick={() => setFilter(f)}
            className={`px-4 py-1.5 rounded-full text-xs tracking-widest uppercase transition ${
              filter === f ? "bg-black text-white" : "bg-[#f5f5f5] text-gray-500 hover:bg-gray-200"
            }`}>{f}</button>
        ))}
      </div>

      {loading ? <Loader /> : filtered.length === 0 ? (
        <div className="text-center py-16 text-gray-400">
          <FaCalendarAlt size={32} className="mx-auto mb-3 opacity-30" />
          <p className="text-sm tracking-wide">No {filter} bookings found</p>
        </div>
      ) : (
        <div className="space-y-4">
          {filtered.map((booking, i) => {
            const s = statusStyle[booking.status] || statusStyle.pending;
            const n = Math.round((new Date(booking.checkOut) - new Date(booking.checkIn)) / 86400000);
            return (
              <div key={i} className="border border-gray-100 rounded-2xl p-5 hover:shadow-md transition bg-white">
                <div className="flex items-start justify-between flex-wrap gap-3">
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-3 mb-2 flex-wrap">
                      <h4 className="font-semibold tracking-wide">{booking.room}</h4>
                      <span className={`text-[10px] tracking-widest uppercase px-3 py-1 rounded-full border ${s.bg} ${s.text} ${s.border}`}>
                        {s.label}
                      </span>
                    </div>
                    <div className="flex items-center gap-1 text-xs text-gray-400 mb-3">
                      <FaMapMarkerAlt size={9} />
                      <span className="tracking-wide">Ocean Suite · Goa</span>
                    </div>
                    <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
                      {[
                        { label:"Check-in",  value: fmt(booking.checkIn)  },
                        { label:"Check-out", value: fmt(booking.checkOut) },
                        { label:"Guests",    value: `${booking.adults + (booking.children||0)} Guest${(booking.adults+(booking.children||0))>1?"s":""}` },
                        { label:"Duration",  value: `${n} Night${n>1?"s":""}` },
                      ].map((d,i) => (
                        <div key={i}>
                          <p className="text-[10px] tracking-widest uppercase text-gray-400 mb-0.5">{d.label}</p>
                          <p className="text-sm font-medium">{d.value}</p>
                        </div>
                      ))}
                    </div>
                  </div>
                  <div className="text-right flex flex-col items-end gap-3">
                    <div>
                      <p className="text-[10px] tracking-widest uppercase text-gray-400">Total</p>
                      <p className="text-xl font-light">₹{booking.totalPrice?.toLocaleString()}</p>
                    </div>
                    <div className="flex gap-2">
                      {booking.status === "pending" && (
                        <button onClick={() => handleCancel(booking._id)}
                          className="text-xs tracking-widest border border-red-200 text-red-400 px-3 py-1.5 rounded-lg hover:bg-red-50 transition">
                          Cancel
                        </button>
                      )}
                    </div>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}

// ── Change Password ────────────────────────────────────────────────────────
function ChangePassword() {
  const [form,    setForm]    = useState({ current:"", newPass:"", confirm:"" });
  const [show,    setShow]    = useState({ current:false, newPass:false, confirm:false });
  const [loading, setLoading] = useState(false);
  const [error,   setError]   = useState("");
  const [success, setSuccess] = useState("");

  function getStrength(pw) {
    let s = 0;
    if (pw.length >= 8)          s++;
    if (/[A-Z]/.test(pw))        s++;
    if (/[0-9]/.test(pw))        s++;
    if (/[^A-Za-z0-9]/.test(pw)) s++;
    return s;
  }
  const strength      = getStrength(form.newPass);
  const strengthLabel = ["","Weak","Fair","Good","Strong"];
  const strengthColor = ["","bg-red-400","bg-yellow-400","bg-blue-400","bg-green-500"];

  async function handleSubmit(e) {
    e.preventDefault();
    setError(""); setSuccess("");
    if (!form.current)                 return setError("Please enter your current password.");
    if (form.newPass.length < 6)       return setError("New password must be at least 6 characters.");
    if (strength < 2)                  return setError("Please choose a stronger password.");
    if (form.newPass !== form.confirm)  return setError("Passwords do not match.");
    if (form.current === form.newPass)  return setError("New password must differ from current.");

    setLoading(true);
    try {
      await authAPI.changePassword(form.current, form.newPass);
      setSuccess("Password updated successfully!");
      setForm({ current:"", newPass:"", confirm:"" });
      setTimeout(() => setSuccess(""), 3000);
    } catch (err) {
      setError(err.message || "Failed to update password.");
    } finally {
      setLoading(false);
    }
  }

  function PassField({ label, field }) {
    return (
      <div className="flex flex-col">
        <label className="text-[10px] tracking-[0.25em] uppercase text-gray-400 mb-1.5">{label}</label>
        <div className="relative">
          <input type={show[field] ? "text" : "password"} value={form[field]}
            onChange={e => setForm(f => ({...f, [field]: e.target.value}))}
            placeholder="••••••••" required
            className="w-full border border-gray-200 px-4 py-2.5 rounded-xl text-sm outline-none focus:border-black transition pr-10" />
          <button type="button" onClick={() => setShow(s => ({...s, [field]: !s[field]}))}
            className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 hover:text-black transition">
            {show[field] ? <FaEyeSlash size={13} /> : <FaEye size={13} />}
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="max-w-md">
      <div className="mb-6">
        <h3 className="text-xl font-light tracking-wide">Change Password</h3>
        <p className="text-xs text-gray-400 mt-0.5 tracking-wide">Keep your account secure</p>
      </div>

      {error   && <div className="bg-red-50 border border-red-200 text-red-500 text-xs px-4 py-3 rounded-xl mb-5 tracking-wide">⚠ {error}</div>}
      {success && <div className="bg-green-50 border border-green-200 text-green-600 text-xs px-4 py-3 rounded-xl mb-5 tracking-wide">✓ {success}</div>}

      <form onSubmit={handleSubmit} className="space-y-4">
        <PassField label="Current Password"     field="current" />
        <PassField label="New Password"         field="newPass" />

        {form.newPass.length > 0 && (
          <div>
            <div className="flex gap-1 mb-1">
              {[1,2,3,4].map(i => (
                <div key={i} className={`h-1 flex-1 rounded-full transition-all duration-300 ${i <= strength ? strengthColor[strength] : "bg-gray-200"}`} />
              ))}
            </div>
            <p className="text-[10px] text-gray-400 tracking-wide">{strengthLabel[strength]} password</p>
          </div>
        )}

        <PassField label="Confirm New Password" field="confirm" />
        {form.confirm && form.confirm !== form.newPass && (
          <p className="text-[10px] text-red-400 tracking-wide">Passwords do not match</p>
        )}

        <div className="bg-[#f5f5f5] rounded-xl p-4 space-y-1">
          <p className="text-[10px] tracking-widest uppercase text-gray-400 mb-2">Password Tips</p>
          {["At least 8 characters","Include uppercase letters","Include numbers","Include special characters (!@#$)"].map((tip,i) => (
            <p key={i} className="text-xs text-gray-500 flex items-center gap-2"><span className="text-gray-300">—</span>{tip}</p>
          ))}
        </div>

        <button type="submit" disabled={loading}
          className="w-full bg-black text-white py-3 rounded-xl text-xs tracking-[0.25em] uppercase hover:bg-gray-900 transition disabled:bg-gray-300 flex items-center justify-center gap-2">
          {loading ? <><span className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />Updating...</> : "Update Password"}
        </button>
      </form>
    </div>
  );
}

// ── Main ProfilePage ───────────────────────────────────────────────────────
export default function ProfilePage() {
  const { user, logout, updateUser } = useAuth();
  const navigate  = useNavigate();
  const [activeTab, setActiveTab] = useState("info");

  if (!user) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-[#fafaf9]">
        <div className="text-center">
          <p className="text-gray-400 mb-4 text-sm">Please log in to view your profile</p>
          <button onClick={() => navigate("/login")}
            className="bg-black text-white px-8 py-3 rounded-xl text-xs tracking-widest uppercase hover:bg-gray-900 transition">
            Sign In
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#fafaf9] pt-24 pb-16 px-4">
      <div className="max-w-5xl mx-auto">

        <div className="mb-8">
          <p className="text-xs tracking-[0.4em] uppercase text-gray-400 mb-1">Ocean Suite · Goa</p>
          <h1 className="text-3xl font-light tracking-wide">My Account</h1>
        </div>

        <div className="flex flex-col md:flex-row gap-8">

          {/* Sidebar */}
          <aside className="md:w-64 flex-shrink-0">
            <div className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden">
              <div className="bg-black text-white p-6">
                <div className="w-12 h-12 rounded-full bg-white/10 flex items-center justify-center text-xl font-light mb-3">
                  {user?.name?.[0]?.toUpperCase() || user?.firstName?.[0]?.toUpperCase() || "G"}
                </div>
                <p className="font-medium tracking-wide text-sm">{user?.name || `${user?.firstName} ${user?.lastName}`}</p>
                <p className="text-white/50 text-xs mt-0.5 truncate">{user?.email}</p>
              </div>
              <nav className="p-2">
                {tabs.map(tab => (
                  <button key={tab.id} onClick={() => setActiveTab(tab.id)}
                    className={`w-full flex items-center justify-between px-4 py-3 rounded-xl text-sm transition mb-0.5 ${
                      activeTab === tab.id ? "bg-[#f5f5f5] text-black font-medium" : "text-gray-500 hover:bg-gray-50 hover:text-black"
                    }`}>
                    <span className="flex items-center gap-3">
                      <span className="text-gray-400">{tab.icon}</span>
                      <span className="tracking-wide text-xs">{tab.label}</span>
                    </span>
                    <FaChevronRight size={9} className="text-gray-300" />
                  </button>
                ))}
                <button onClick={() => { logout(); navigate("/login"); }}
                  className="w-full flex items-center gap-3 px-4 py-3 rounded-xl text-sm text-red-400 hover:bg-red-50 transition mt-2">
                  <FaSignOutAlt size={13} />
                  <span className="tracking-wide text-xs">Sign Out</span>
                </button>
              </nav>
            </div>
          </aside>

          {/* Main content */}
          <main className="flex-1 bg-white rounded-2xl shadow-sm border border-gray-100 p-8">
            {activeTab === "info"     && <PersonalInfo user={user} updateUser={updateUser} />}
            {activeTab === "bookings" && <MyBookings />}
            {activeTab === "password" && <ChangePassword />}
          </main>

        </div>
      </div>
    </div>
  );
}
