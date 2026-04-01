// import React from "react";
// import heroImage from "../assets/herobgimg.jpeg";

// function Hero({ onReserve }) {
//   return (
//     <section className="h-screen w-full relative">
//       {/* Background */}
//       <img src={heroImage} alt="Ocean Suite" className="absolute w-full h-full object-cover" />
//       <div className="absolute inset-0 bg-black/40"></div>

//       {/* Content */}
//       <div className="relative h-full flex flex-col items-center justify-center text-center text-white">
//         <h1 className="text-5xl md:text-7xl tracking-[0.3em] font-light mb-6">OCEAN SUITE</h1>
//         <p className="text-lg tracking-widest mb-8">Experience Coastal Luxury</p>

//         <button
//           onClick={onReserve}
//           className="border border-white px-10 py-3 tracking-widest hover:bg-white hover:text-black transition duration-300"
//         >
//           Book Now
//         </button>
//       </div>
//     </section>
//   );
// }

// export default Hero;



import React from "react";
import heroImage from "../assets/herobgimg.jpeg";

function Hero({ onReserve }) {
  return (
    <section className="h-screen w-full relative">

      {/* Background */}
      <img src={heroImage} alt="Ocean Suite Goa" className="absolute w-full h-full object-cover" />
      <div className="absolute inset-0 bg-black/45" />

      {/* Content */}
      <div className="relative h-full flex flex-col items-center justify-center text-center text-white px-6">

        {/* Location pill */}
        <p className="text-xs tracking-[0.5em] uppercase text-white/60 mb-5">
          Dona Paula · Goa · India
        </p>

        {/* Title */}
        <h1 className="text-5xl md:text-7xl tracking-[0.3em] font-light mb-4">
          OCEAN SUITE
        </h1>

        {/* Divider */}
        <div className="w-12 h-px bg-white/40 mb-5" />

        {/* Tagline */}
        <p className="text-base md:text-lg tracking-widest text-white/80 mb-3 font-light">
          A Goan–Italian Villa Since 2012
        </p>
        <p className="text-sm text-white/55 tracking-wide mb-10 max-w-md">
          Luxury homestay with infinity pool, 4★ amenities, and Anjali's personal touch —
          your home away from home in Goa.
        </p>

        {/* CTAs */}
        <div className="flex flex-col sm:flex-row gap-4 items-center">
          <button
            onClick={onReserve}
            className="border border-white px-10 py-3 tracking-widest text-sm hover:bg-white hover:text-black transition duration-300"
          >
            Book Now
          </button>
          {/* <a
            href="tel:+919112365449"
            className="text-white/70 text-sm tracking-widest hover:text-white transition duration-300 flex items-center gap-2"
          >
            <span>📞</span> +91 91123 65449
          </a> */}
        </div>

        {/* Quick badges */}
        <div className="absolute bottom-10 flex gap-8 text-white/50 text-xs tracking-widest">
          <span>🏖 Beach 15 min</span>
          <span>🎰 Casinos 10 min</span>
          <span>🏊 Infinity Pool</span>
          <span>🐾 Pet Friendly</span>
        </div>

      </div>
    </section>
  );
}

export default Hero;
