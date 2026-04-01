// import React from "react";

// const images = [
//   "https://images.unsplash.com/photo-1542314831-068cd1dbfeeb?q=80&w=1600",
//   "https://images.unsplash.com/photo-1501117716987-c8e1ecb2109b?q=80&w=1600",
//   "https://images.unsplash.com/photo-1582719478250-c89cae4dc85b?q=80&w=1600",
//   "https://images.unsplash.com/photo-1500375592092-40eb2168fd21?q=80&w=1600",
//   "https://images.unsplash.com/photo-1566073771259-6a8506099945?q=80&w=1600",
//   "https://images.unsplash.com/photo-1590490360182-c33d57733427?q=80&w=1600",
// ];

// function Gallery() {
//   return (
//     <section className="py-24 px-12 bg-[#f5f3ef]">

//       {/* TITLE */}
//       <div className="text-center mb-16">
//         <p className="text-sm tracking-widest mb-4">GALLERY</p>

//         <h2 className="text-4xl tracking-widest font-light">
//           OCEAN SUITE MOMENTS
//         </h2>
//       </div>

//       {/* MASONRY GRID */}
//       <div className="columns-1 md:columns-3 gap-6 space-y-6">

//         {images.map((img, index) => (
//           <div key={index} className="overflow-hidden">

//             <img
//               src={img}
//               alt="Ocean Suite"
//               className="w-full rounded-md object-cover hover:scale-110 transition duration-700 cursor-pointer"
//             />

//           </div>
//         ))}

//       </div>

//     </section>
//   );
// }

// export default Gallery;


import React from "react";
import gallery1 from "../assets/balcony.jpeg";
import gallery2 from "../assets/balcony2.jpeg";
import gallery3 from "../assets/hotelview.jpeg";
import gallery4 from "../assets/imgroomview.jpeg";
import gallery5 from "../assets/sittingroom.jpeg";
import gallery6 from "../assets/bedroom.jpeg";

const images = [gallery1, gallery2, gallery3, gallery4, gallery5, gallery6];

function Gallery() {
  return (
    <section id="gallery" className="py-20 px-12 bg-[#f4f1ec]">
      <h2 className="text-4xl text-center font-light tracking-[0.2em] mb-12">GALLERY</h2>
      <div className="grid sm:grid-cols-2 md:grid-cols-3 gap-6">
        {images.map((img, idx) => (
          <div key={idx} className="overflow-hidden rounded shadow hover:scale-105 transition duration-300">
            <img src={img} alt={`Gallery ${idx + 1}`} className="w-full h-64 object-cover" />
          </div>
        ))}
      </div>
    </section>
  );
}

export default Gallery;