// import React, { useState } from "react";

// const roomsData = [
//   {
//     id: 1,
//     name: "Ocean View Suite",
//     price: 450,
//     guests: 2,
//     type: "Suite",
//     image: "https://images.unsplash.com/photo-1566073771259-6a8506099945?q=80&w=1600"
//   },
//   {
//     id: 2,
//     name: "Presidential Suite",
//     price: 900,
//     guests: 4,
//     type: "Luxury",
//     image: "https://images.unsplash.com/photo-1590490360182-c33d57733427?q=80&w=1600"
//   },
//   {
//     id: 3,
//     name: "Private Pool Villa",
//     price: 1200,
//     guests: 4,
//     type: "Villa",
//     image: "https://images.unsplash.com/photo-1582719478250-c89cae4dc85b?q=80&w=1600"
//   },
//   {
//     id: 4,
//     name: "Deluxe Room",
//     price: 250,
//     guests: 2,
//     type: "Standard",
//     image: "https://images.unsplash.com/photo-1542314831-068cd1dbfeeb?q=80&w=1600"
//   }
// ];

// function Rooms() {

//   const [price, setPrice] = useState(1500);
//   const [guests, setGuests] = useState("all");
//   const [type, setType] = useState("all");

//   const filteredRooms = roomsData.filter(room => {
//     return (
//       room.price <= price &&
//       (guests === "all" || room.guests >= guests) &&
//       (type === "all" || room.type === type)
//     );
//   });

//   return (
//     <section className="px-12 py-24 bg-[#f5f3ef]">

//       {/* TITLE */}
//       <div className="text-center mb-16">
//         <p className="text-sm tracking-widest mb-4">FIND YOUR STAY</p>
//         <h1 className="text-4xl tracking-widest font-light">
//           AVAILABLE ROOMS
//         </h1>
//       </div>

//       {/* FILTERS */}

//       <div className="grid md:grid-cols-3 gap-6 mb-16">

//         {/* PRICE */}
//         <div>
//           <label className="text-sm tracking-widest">MAX PRICE ${price}</label>

//           <input
//             type="range"
//             min="200"
//             max="1500"
//             value={price}
//             onChange={(e) => setPrice(e.target.value)}
//             className="w-full"
//           />
//         </div>

//         {/* GUESTS */}
//         <select
//           className="border p-3"
//           onChange={(e) => setGuests(e.target.value)}
//         >
//           <option value="all">All Guests</option>
//           <option value="2">2 Guests</option>
//           <option value="4">4 Guests</option>
//         </select>

//         {/* ROOM TYPE */}
//         <select
//           className="border p-3"
//           onChange={(e) => setType(e.target.value)}
//         >
//           <option value="all">All Types</option>
//           <option value="Suite">Suite</option>
//           <option value="Luxury">Luxury</option>
//           <option value="Villa">Villa</option>
//           <option value="Standard">Standard</option>
//         </select>

//       </div>

//       {/* ROOM GRID */}

//       <div className="grid md:grid-cols-3 gap-10">

//         {filteredRooms.map(room => (

//           <div key={room.id} className="bg-white shadow-lg">

//             <img
//               src={room.image}
//               alt={room.name}
//               className="h-[250px] w-full object-cover"
//             />

//             <div className="p-6">

//               <h3 className="text-lg tracking-widest mb-2">
//                 {room.name}
//               </h3>

//               <p className="text-gray-600 mb-4">
//                 Up to {room.guests} Guests
//               </p>

//               <div className="flex justify-between items-center">

//                 <span className="text-xl font-light">
//                   ${room.price}/night
//                 </span>

//                 <button className="border px-4 py-2 hover:bg-black hover:text-white transition">
//                   Book
//                 </button>

//               </div>

//             </div>

//           </div>

//         ))}

//       </div>

//     </section>
//   );
// }

// export default Rooms;




import React from "react";
import { useNavigate } from "react-router-dom";
import room1 from "../assets/bedroom.jpeg";
import room2 from "../assets/imgroomview.jpeg";
import room3 from "../assets/sittingroom.jpeg";

const rooms = [
  { id: "suite1", name: "Ocean View Suite", image: room1, price: 3500 },
  { id: "suite2", name: "Hillside Retreat", image: room2, price: 3000 },
  { id: "suite3", name: "Family Suite", image: room3, price: 5000 },
];

function Rooms() {
  const navigate = useNavigate();

  return (
    <section className="py-20 px-12 bg-[#f4f1ec]">
      <h2 className="text-4xl text-center font-light tracking-[0.2em] mb-12">
        AVAILABLE SUITES
      </h2>

      <div className="grid md:grid-cols-3 gap-8">
        {rooms.map((room) => (
          <div
            key={room.id}
            className="bg-white shadow-lg rounded overflow-hidden hover:scale-105 transition duration-300 cursor-pointer"
            onClick={() => navigate(`/rooms/${room.id}`)}
          >
            <img src={room.image} alt={room.name} className="w-full h-64 object-cover" />
            <div className="p-6">
              <h3 className="text-2xl font-semibold mb-2">{room.name}</h3>
              <p className="font-semibold">₹{room.price}/night</p>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}

export default Rooms;