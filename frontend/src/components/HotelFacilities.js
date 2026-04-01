

// import React from "react";

// const facilities = [
//   {
//     title: "Infinity Pool",
//     description: "Unwind in our serene infinity-edge pool with ocean-view deck, lounge seating, sunbeds, and soft evening lighting.",
//     icon: "🏊",
//   },
//   {
//     title: "Free High-Speed WiFi",
//     description: "Stay connected with complimentary high-speed internet throughout all rooms and common areas.",
//     icon: "📶",
//   },
//   {
//     title: "Airport Transfer",
//     description: "Hassle-free pickup and drop service from Goa International Airport on request.",
//     icon: "✈️",
//   },
//   {
//     title: "Private Parking",
//     description: "Secure, unlimited access to private parking within our gated premises throughout your stay.",
//     icon: "🚗",
//   },
//   {
//     title: "Kitchen & Private Chef",
//     description: "Full kitchen access with local organic village produce. Private chef available on request.",
//     icon: "🍽️",
//   },
//   {
//     title: "24/7 Security",
//     description: "Gated entrance with round-the-clock security so you can relax with complete peace of mind.",
//     icon: "🔒",
//   },
//   {
//     title: "Daily Housekeeping",
//     description: "Premium linens, daily housekeeping, and laundry service available on request.",
//     icon: "🛎️",
//   },
//   {
//     title: "Garden & Terrace",
//     description: "Beautiful garden and open terrace — perfect for family gatherings, sundowners, and starlit evenings.",
//     icon: "🌿",
//   },
//   {
//     title: "Concierge & Local Experiences",
//     description: "Personalised concierge support for beach trips, casino nights, local tours, and restaurant bookings.",
//     icon: "🗺️",
//   },
// ];

// function HotelFacilities() {
//   return (
//     <section id="hotel-facilities" className="py-24 px-12 bg-[#f5f5f5] text-center">
//       <p className="text-xs tracking-[0.4em] text-gray-400 uppercase mb-3">What We Offer</p>
//       <h2 className="text-3xl font-semibold mb-2 tracking-wide">Hotel Facilities</h2>
//       <div className="w-12 h-[1px] bg-black mx-auto mb-14"></div>

//       <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-6xl mx-auto">
//         {facilities.map((facility, idx) => (
//           <div
//             key={idx}
//             className="bg-white p-8 rounded shadow hover:shadow-xl hover:-translate-y-1 transition duration-300 text-left"
//           >
//             <div className="text-3xl mb-4">{facility.icon}</div>
//             <h3 className="text-lg font-semibold mb-2 tracking-wide">{facility.title}</h3>
//             <p className="text-gray-500 text-sm leading-relaxed">{facility.description}</p>
//           </div>
//         ))}
//       </div>
//     </section>
//   );
// }

// export default HotelFacilities;




import React from "react";

const facilities = [
  { title: "Infinity Pool",         description: "Serene infinity-edge pool with ocean-view deck, lounge seating, sunbeds, and soft evening lighting.", icon: "🏊" },
  { title: "Free High-Speed WiFi",  description: "Complimentary high-speed internet throughout all rooms and common areas.", icon: "📶" },
  { title: "Private Parking",       description: "Secure, unlimited access to private parking within our gated premises.", icon: "🚗" },
  { title: "24/7 Security",         description: "Gated entrance with round-the-clock security for complete peace of mind.", icon: "🔒" },
  { title: "Garden & Terrace",      description: "Beautiful garden and open terrace — perfect for sundowners and starlit evenings.", icon: "🌿" },
  { title: "Air-Conditioned Rooms", description: "All bedrooms and living areas fully air-conditioned for year-round comfort.", icon: "❄️" },
];

const services = [
  { title: "Airport Transfer",              description: "Hassle-free pickup and drop from Goa International Airport on request.", icon: "✈️" },
  { title: "Private Chef",                  description: "Authentic Goan and Italian cuisine prepared in-villa by a private chef on request.", icon: "🍽️" },
  { title: "Kitchen Access",                description: "Fully equipped kitchen with fresh local organic village produce.", icon: "🍳" },
  { title: "Daily Housekeeping",            description: "Premium linens and thorough daily housekeeping to keep your space fresh.", icon: "🛏️" },
  { title: "Laundry Service",               description: "Same-day laundry and pressing available on request.", icon: "👔" },
  { title: "Concierge & Local Experiences", description: "Personalised support for beach trips, casino nights, local tours, and dining bookings.", icon: "🗺️" },
];

function HotelFacilities() {
  return (
    <section id="hotel-facilities" className="py-24 px-12 bg-[#f5f5f5]">
      <div className="max-w-6xl mx-auto">

        {/* Header */}
        <div className="text-center mb-16">
          <p className="text-xs tracking-[0.4em] text-gray-400 uppercase mb-3">Everything You Need</p>
          <h2 className="text-3xl font-semibold mb-2 tracking-wide">Facilities & Services</h2>
          <div className="w-12 h-[1px] bg-black mx-auto" />
        </div>

        {/* In-Property Facilities */}
        <div className="mb-14">
          <div className="flex items-center gap-4 mb-8">
            <span className="flex-1 h-px bg-gray-200" />
            <p className="text-xs tracking-[0.4em] text-gray-400 uppercase whitespace-nowrap">In-Property Facilities</p>
            <span className="flex-1 h-px bg-gray-200" />
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {facilities.map((item, idx) => (
              <div
                key={idx}
                className="bg-white p-7 rounded-xl shadow-sm hover:shadow-lg hover:-translate-y-1 transition duration-300 flex items-start gap-4"
              >
                <span className="text-2xl mt-0.5">{item.icon}</span>
                <div>
                  <h3 className="text-sm font-semibold mb-1 tracking-wide">{item.title}</h3>
                  <p className="text-gray-400 text-xs leading-relaxed">{item.description}</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Guest Services */}
        <div>
          <div className="flex items-center gap-4 mb-8">
            <span className="flex-1 h-px bg-gray-200" />
            <p className="text-xs tracking-[0.4em] text-gray-400 uppercase whitespace-nowrap">Guest Services</p>
            <span className="flex-1 h-px bg-gray-200" />
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {services.map((item, idx) => (
              <div
                key={idx}
                className="bg-white p-7 rounded-xl shadow-sm hover:shadow-lg hover:-translate-y-1 transition duration-300 flex items-start gap-4"
              >
                <span className="text-2xl mt-0.5">{item.icon}</span>
                <div>
                  <h3 className="text-sm font-semibold mb-1 tracking-wide">{item.title}</h3>
                  <p className="text-gray-400 text-xs leading-relaxed">{item.description}</p>
                </div>
              </div>
            ))}
          </div>
        </div>

      </div>
    </section>
  );
}

export default HotelFacilities;
