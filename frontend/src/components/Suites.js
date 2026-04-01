

// import React from "react";
// import { useNavigate } from "react-router-dom"; // <- import
// import suite3 from "../assets/imgroomview.jpeg";
// import suite1 from "../assets/bedroom.jpeg";
// import suite2 from "../assets/sittingroom.jpeg";

// const suites = [
//   {
//     id: "suite1",
//     name: "Deluxe Sea View",
//     description: "Spacious room with panoramic sea views, modern decor, and balcony.",
//     image: suite2,
//   },
//   {
//     id: "suite2",
//     name: "Sea Breeze Suite",
//     description: "Luxury suite with private lounge, ocean view, and king-size bed.",
//     image: suite3,
//   },
//   {
//     id: "suite3",
//     name: "Family Suite",
//     description: "Ideal for families, with 2 bedrooms, lounge, and sea-facing terrace.",
//     image: suite1,
//   },
// ];

// function Suites() {
//   const navigate = useNavigate();

//   return (
//     <section id="suites" className="py-20 px-12 bg-[#f4f1ec]">
//       <h2 className="text-4xl text-center font-light tracking-[0.2em] mb-12">
//         OUR SUITES
//       </h2>

//       <div className="grid md:grid-cols-3 gap-8">
//         {suites.map((suite) => (
//           <div
//             key={suite.id}
//             className="bg-white shadow-lg rounded overflow-hidden hover:scale-105 transition duration-300 cursor-pointer"
//             onClick={() => navigate(`/rooms/${suite.id}`)} // <- navigate to RoomDetails
//           >
//             <img src={suite.image} alt={suite.name} className="w-full h-64 object-cover" />
//             <div className="p-6">
//               <h3 className="text-2xl font-semibold mb-2">{suite.name}</h3>
//               <p className="text-gray-600 mb-4">{suite.description}</p>
//             </div>
//           </div>
//         ))}
//       </div>
//     </section>
//   );
// }

// export default Suites;



import React from "react";
import { useNavigate } from "react-router-dom";
import suite3 from "../assets/imgroomview.jpeg";
import suite1 from "../assets/bedroom.jpeg";
import suite2 from "../assets/sittingroom.jpeg";

const suites = [
  {
    id: "suite1",
    name: "Family Room",
    tag: "Ideal for Families",
    description: "Comfortable and spacious room designed for families, with lounge seating, work desk, coffee station, and ample storage.",
    bed: "Queen Bed + Extra Bed",
    view: "Garden View",
    size: "Sleeps 4",
    price: "₹3,000",
    image: suite2,
    amenities: ["WiFi", "AC", "Smart TV", "Coffee Station"],
  },
  {
    id: "suite2",
    name: "Terrace Suite",
    tag: "Most Popular",
    description: "Elegant suite with direct access to a private terrace — perfect for unwinding under the Goan sky with a sundowner in hand.",
    bed: "King Bed",
    view: "Private Terrace",
    size: "Sleeps 2",
    price: "₹3,500",
    image: suite3,
    amenities: ["WiFi", "AC", "Smart TV", "Private Terrace"],
  },
  {
    id: "suite3",
    name: "Garden View Suite",
    tag: "Best for Couples",
    description: "Spacious suite with a private balcony overlooking the serene garden — perfect for slow mornings, sunset tea, and quiet evenings.",
    bed: "King Bed",
    view: "Garden & Balcony",
    size: "Sleeps 2",
    price: "₹3,500",
    image: suite1,
    amenities: ["WiFi", "AC", "Ensuite Bath", "Balcony"],
  },
];

function Suites() {
  const navigate = useNavigate();

  return (
    <section id="suites" className="py-24 px-12 bg-[#f4f1ec]">
      <div className="text-center mb-14">
        <p className="text-xs tracking-[0.4em] text-gray-400 uppercase mb-3">Thoughtfully Appointed Spaces</p>
        <h2 className="text-3xl font-semibold mb-2 tracking-wide">Our Suites</h2>
        <div className="w-12 h-[1px] bg-black mx-auto" />
      </div>

      <div className="grid md:grid-cols-3 gap-8 max-w-6xl mx-auto">
        {suites.map((suite) => (
          <div
            key={suite.id}
            onClick={() => navigate(`/rooms/${suite.id}`)}
            className="bg-white shadow-lg rounded-2xl overflow-hidden hover:-translate-y-1 hover:shadow-2xl transition duration-300 cursor-pointer group"
          >
            {/* Image */}
            <div className="relative overflow-hidden h-64">
              <img
                src={suite.image}
                alt={suite.name}
                className="w-full h-full object-cover group-hover:scale-105 transition duration-500"
              />
              {/* Tag */}
              <span className="absolute top-4 left-4 bg-black text-white text-[10px] tracking-widest uppercase px-3 py-1.5 rounded-full">
                {suite.tag}
              </span>
            </div>

            {/* Content */}
            <div className="p-6">
              <h3 className="text-xl font-semibold mb-1 tracking-wide">{suite.name}</h3>
              <p className="text-gray-500 text-sm mb-4 leading-relaxed">{suite.description}</p>

              {/* Quick info */}
              <div className="grid grid-cols-3 gap-2 mb-4">
                {[
                  { label: "Bed",  value: suite.bed  },
                  { label: "View", value: suite.view },
                  { label: "Size", value: suite.size },
                ].map((d, i) => (
                  <div key={i} className="bg-[#f5f5f5] rounded-lg px-2 py-2 text-center">
                    <p className="text-[9px] tracking-widest uppercase text-gray-400">{d.label}</p>
                    <p className="text-xs font-semibold mt-0.5 leading-tight">{d.value}</p>
                  </div>
                ))}
              </div>

              {/* Amenity pills */}
              <div className="flex flex-wrap gap-1.5 mb-5">
                {suite.amenities.map((a, i) => (
                  <span key={i} className="text-[10px] tracking-wide bg-[#f5f5f5] text-gray-500 px-2.5 py-1 rounded-full">
                    {a}
                  </span>
                ))}
              </div>

              {/* Price + CTA */}
              <div className="flex items-center justify-between border-t border-gray-100 pt-4">
                <div>
                  <span className="text-xl font-light">{suite.price}</span>
                  <span className="text-xs text-gray-400"> / night</span>
                </div>
                <span className="text-xs tracking-widest border border-black px-4 py-1.5 rounded-full group-hover:bg-black group-hover:text-white transition duration-300">
                  View Details →
                </span>
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}

export default Suites;
