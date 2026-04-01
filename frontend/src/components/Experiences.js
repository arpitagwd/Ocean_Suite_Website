// import React from "react";

// const experiences = [
//   {
//     title: "Private Beach",
//     image:
//       "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?q=80&w=1600",
//   },
//   {
//     title: "Luxury Spa",
//     image:
//       "https://images.unsplash.com/photo-1544161515-4ab6ce6db874?q=80&w=1600",
//   },
//   {
//     title: "Fine Dining",
//     image:
//       "https://images.unsplash.com/photo-1414235077428-338989a2e8c0?q=80&w=1600",
//   },
//   {
//     title: "Sunset Cruise",
//     image:
//       "https://images.unsplash.com/photo-1500375592092-40eb2168fd21?q=80&w=1600",
//   },
// ];

// function Experiences() {
//   return (
//     <section className="py-24 bg-white px-12">

//       {/* TITLE */}
//       <div className="text-center mb-16">
//         <p className="text-sm tracking-widest mb-4">EXPERIENCES</p>

//         <h2 className="text-4xl tracking-widest font-light">
//           CURATED FOR YOU
//         </h2>
//       </div>

//       {/* GRID */}
//       <div className="grid md:grid-cols-2 gap-10">

//         {experiences.map((item, index) => (
//           <div key={index} className="relative group cursor-pointer">

//             <img
//               src={item.image}
//               alt={item.title}
//               className="w-full h-[420px] object-cover group-hover:scale-110 transition duration-700"
//             />

//             {/* DARK OVERLAY */}
//             <div className="absolute inset-0 bg-black/30"></div>

//             {/* TEXT */}
//             <div className="absolute inset-0 flex items-center justify-center text-white text-2xl tracking-widest">
//               {item.title}
//             </div>

//           </div>
//         ))}

//       </div>

//     </section>
//   );
// }

// export default Experiences;


import React from "react";
import exp1 from "../assets/balcony.jpeg";
import exp2 from "../assets/balcony2.jpeg";
import exp3 from "../assets/hotelview.jpeg";

const experiences = [
  { id: 1, title: "Mediterranean Sunset Evenings", description: "Relax on our open terrace as the sun sets over Goa’s coastline. Enjoy calm sea breezes, soft lighting, and the peaceful ambiance inspired by Mediterranean coastal living.", image: exp1 },
  { id: 2, title: "Gourmet Dining", description: "Savor authentic European-inspired cuisine prepared with fresh ingredients and served in a relaxed, elegant setting.", image: exp2 },
  { id: 3, title: "Hillside Sea View Retreat", description: "Wake up to serene hillside views blending with the distant sea. Our location offers the perfect balance of nature, quietness, and coastal beauty just minutes from the beach.", image: exp3 },
];

function Experiences() {
  return (
    <section id="experiences" className="py-20 px-12 bg-white">
      <h2 className="text-4xl text-center font-light tracking-[0.2em] mb-12">
        EXPERIENCES
      </h2>
      <div className="grid md:grid-cols-3 gap-8">
        {experiences.map((exp) => (
          <div key={exp.id} className="bg-[#f4f1ec] rounded overflow-hidden shadow hover:scale-105 transition duration-300">
            <img src={exp.image} alt={exp.title} className="w-full h-64 object-cover" />
            <div className="p-6">
              <h3 className="text-2xl font-semibold mb-2">{exp.title}</h3>
              <p className="text-gray-600">{exp.description}</p>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}

export default Experiences;