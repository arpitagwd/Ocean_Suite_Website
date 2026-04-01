// import React from "react";

// const stats = [
//   { value: "15+", label: "Years of Excellence" },
//   { value: "120", label: "Luxury Suites" },
//   { value: "98%", label: "Guest Satisfaction" },
//   { value: "40+", label: "Awards Won" },
// ];

// function AboutUs() {
//   return (
//     <section id="about" className="py-24 px-12 bg-white text-center">
//       <p className="text-xs tracking-[0.4em] text-gray-400 uppercase mb-3">Our Story</p>
//       <h2 className="text-3xl font-semibold mb-2 tracking-wide">About Us</h2>
//       <div className="w-12 h-[1px] bg-black mx-auto mb-14"></div>

//       <div className="max-w-5xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-16 items-center text-left">
//         {/* Text */}
//         <div>
//           <h3 className="text-2xl font-light mb-6 leading-snug tracking-wide">
//             A Legacy of Coastal Luxury Since 2009
//           </h3>
//           <p className="text-gray-500 text-sm leading-relaxed mb-5">
//             Nestled along the pristine coastline, Ocean Suite was founded with a singular vision — to create a sanctuary
//             where luxury meets the tranquility of the sea. Every detail, from our hand-selected furnishings to our
//             curated culinary experiences, reflects our unwavering commitment to excellence.
//           </p>
//           <p className="text-gray-500 text-sm leading-relaxed mb-8">
//             Our team of dedicated hospitality professionals works tirelessly to ensure each guest's stay is not just
//             comfortable, but truly unforgettable. We believe in personalised experiences that leave lasting impressions.
//           </p>
//           <button className="border border-black px-8 py-2 text-sm tracking-widest hover:bg-black hover:text-white transition duration-300">
//             Our Philosophy
//           </button>
//         </div>

//         {/* Stats */}
//         <div className="grid grid-cols-2 gap-8">
//           {stats.map((stat, idx) => (
//             <div
//               key={idx}
//               className="bg-[#f5f5f5] p-8 rounded shadow hover:shadow-md transition duration-300 text-center"
//             >
//               <p className="text-4xl font-light mb-2 tracking-wide">{stat.value}</p>
//               <p className="text-xs tracking-widest text-gray-400 uppercase">{stat.label}</p>
//             </div>
//           ))}
//         </div>
//       </div>
//     </section>
//   );
// }

// export default AboutUs;



import React from "react";

const stats = [
  { value: "2012", label: "Established"    },
  { value: "3",    label: "Luxury Suites"  },
  { value: "4★",   label: "Guest Rating"   },
  { value: "Goa",  label: "Dona Paula"     },
];

function AboutUs() {
  return (
    <section id="about" className="py-24 px-12 bg-white text-center">
      <p className="text-xs tracking-[0.4em] text-gray-400 uppercase mb-3">Our Story</p>
      <h2 className="text-3xl font-semibold mb-2 tracking-wide">About Us</h2>
      <div className="w-12 h-[1px] bg-black mx-auto mb-14"></div>

      <div className="max-w-5xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-16 items-center text-left">

        {/* Text */}
        <div>
          <h3 className="text-2xl font-light mb-6 leading-snug tracking-wide">
            A Goan–Italian Legacy Since 2012
          </h3>
          <p className="text-gray-500 text-sm leading-relaxed mb-5">
            Nestled in Nagalli Hills, Dona Paula — one of Goa's most exclusive coastal
            neighbourhoods — Ocean Suite was born from a dream shared by an Indian and
            Italian couple who chose this paradise as their home in 2012. Their vision:
            a sanctuary that blends Goan warmth with Italian elegance.
          </p>
          <p className="text-gray-500 text-sm leading-relaxed mb-5">
            Today, their daughter <strong className="text-black font-medium">Anjali</strong> carries
            that legacy forward, personally welcoming guests from around the world. Every
            stay here is intimate — you feel not like a guest, but like family.
          </p>
          <p className="text-gray-500 text-sm leading-relaxed mb-8">
            Minutes from Miramar Beach, Panjim city, casino boats, and the Taj Convention
            Centre — Ocean Suite is your perfect base for the very best of Goa.
          </p>
          
        </div>

        {/* Stats */}
        <div className="grid grid-cols-2 gap-8">
          {stats.map((stat, idx) => (
            <div key={idx} className="bg-[#f5f5f5] p-8 rounded shadow hover:shadow-md transition duration-300 text-center">
              <p className="text-4xl font-light mb-2 tracking-wide">{stat.value}</p>
              <p className="text-xs tracking-widest text-gray-400 uppercase">{stat.label}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default AboutUs;
