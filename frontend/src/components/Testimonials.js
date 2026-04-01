

// import React from "react";
// import user1 from "../assets/serviceman.jpeg";
// import user2 from "../assets/serviceman.jpeg";
// import user3 from "../assets/serviceman.jpeg";

// const testimonials = [
//   { id: 1, name: "Ananya Sharma", review: "The stay was unforgettable! Ocean views and luxury at its best.", image: user1 },
//   { id: 2, name: "Rohan Mehta", review: "Amazing hospitality and experiences. Highly recommended!", image: user2 },
//   { id: 3, name: "Priya Nair", review: "Perfect getaway for couples and families alike.", image: user3 },
// ];

// function Testimonials() {
//   return (
//     <section id="testimonials" className="py-20 px-12 bg-white">
//       <h2 className="text-4xl text-center font-light tracking-[0.2em] mb-12">WHAT OUR GUESTS SAY</h2>
//       <div className="grid md:grid-cols-3 gap-8">
//         {testimonials.map((testi) => (
//           <div key={testi.id} className="bg-[#f4f1ec] p-6 rounded shadow hover:scale-105 transition duration-300">
//             <p className="italic mb-4">"{testi.review}"</p>
//             <div className="flex items-center space-x-4 mt-4">
//               <img src={testi.image} alt={testi.name} className="w-12 h-12 rounded-full object-cover" />
//               <span className="font-semibold">{testi.name}</span>
//             </div>
//           </div>
//         ))}
//       </div>
//     </section>
//   );
// }

// export default Testimonials;



import React, { useState } from "react";

const testimonials = [
  {
    id: 1,
    name: "Gaurav Shingadia",
    location: "Mumbai",
    rating: 5,
    review: "Firstly, this is not a hotel but a big bungalow with luxurious rooms and all the amenities. The rooms were very well equipped — we had a balcony view with a huge bathtub. The hospitality was just amazing and owner Anjali and her crew were equally awesome. We felt very welcomed and pampered. Even our dog Bruno had an amazing time. This is also a pet-friendly place. Breakfast was awesome too. Worth every penny!",
    highlight: "Pet-friendly · Bathtub · Amazing hospitality",
  },
  {
    id: 2,
    name: "Rajendra C",
    location: "Pune",
    rating: 5,
    review: "Located near Dona Paula Beach (15–20 min walk). Panjim is reachable by local bus, auto, and taxi. Regarding service, I give a full 5 out of 5. The breakfast was very tasty, and the maid is always ready to help. The facilities provided compared to the price are really appreciated.",
    highlight: "Breakfast · Staff · Great value",
  },
  {
    id: 3,
    name: "Shihab",
    location: "Kerala",
    rating: 5,
    review: "If you have a vehicle, this is a perfect place to stay with family. Everything was perfect — pool, behaviour of staff, behaviour of owner Anjali, cleanliness of rooms and bathrooms. Breakfast and tea were very tasty. Owner Anjali even dropped us to Dona Paula circle in her own car. It's like a homely atmosphere. Strongly recommending!",
    highlight: "Pool · Family-friendly · Homely feel",
  },
];

function StarRating({ rating }) {
  return (
    <div className="flex gap-0.5">
      {[1,2,3,4,5].map(i => (
        <span key={i} className={i <= rating ? "text-yellow-400" : "text-gray-200"}>★</span>
      ))}
    </div>
  );
}

function Testimonials() {
  const [expanded, setExpanded] = useState(null);

  return (
    <section id="testimonials" className="py-24 px-12 bg-white">
      <div className="text-center mb-14">
        <p className="text-xs tracking-[0.4em] text-gray-400 uppercase mb-3">Real Guests · Real Experiences</p>
        <h2 className="text-3xl font-semibold mb-2 tracking-wide">What Our Guests Say</h2>
        <div className="w-12 h-[1px] bg-black mx-auto" />
      </div>

      <div className="grid md:grid-cols-3 gap-8 max-w-6xl mx-auto">
        {testimonials.map((t) => {
          const isExpanded = expanded === t.id;
          const shortReview = t.review.length > 180 ? t.review.slice(0, 180) + "..." : t.review;

          return (
            <div
              key={t.id}
              className="bg-[#f5f5f5] p-8 rounded-2xl shadow-sm hover:shadow-lg transition duration-300 flex flex-col justify-between"
            >
              {/* Top */}
              <div>
                {/* Quote mark */}
                <p className="text-5xl text-gray-200 font-serif leading-none mb-3">"</p>

                <StarRating rating={t.rating} />

                <p className="text-gray-600 text-sm leading-relaxed mt-3 mb-2">
                  {isExpanded ? t.review : shortReview}
                </p>

                {t.review.length > 180 && (
                  <button
                    onClick={() => setExpanded(isExpanded ? null : t.id)}
                    className="text-xs text-black underline underline-offset-2 hover:opacity-60 transition tracking-wide"
                  >
                    {isExpanded ? "Show less" : "Read more"}
                  </button>
                )}

                {/* Highlight tag */}
                <p className="text-[10px] tracking-widest text-gray-400 uppercase mt-4 border-t border-gray-200 pt-4">
                  {t.highlight}
                </p>
              </div>

              {/* Guest info */}
              <div className="flex items-center gap-3 mt-5">
                <div className="w-10 h-10 rounded-full bg-black text-white flex items-center justify-center text-sm font-semibold flex-shrink-0">
                  {t.name[0]}
                </div>
                <div>
                  <p className="font-semibold text-sm tracking-wide">{t.name}</p>
                  <p className="text-xs text-gray-400">{t.location} · Verified Guest</p>
                </div>
              </div>
            </div>
          );
        })}
      </div>

      {/* Source note */}
      <p className="text-center text-xs text-gray-300 tracking-widest mt-10 uppercase">
        Reviews sourced from Google · Booking.com · Direct guests
      </p>
    </section>
  );
}

export default Testimonials;
