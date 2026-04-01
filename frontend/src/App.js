
// import React from "react";
// import { BrowserRouter as Router, Routes, Route } from "react-router-dom";

// // Layout
// import Navbar from "./components/Navbar";
// import Footer from "./components/Footer";

// // Home sections (in order)
// import Hero from "./components/Hero";
// import Suites from "./components/Suites";
// import HotelFacilities from "./components/HotelFacilities";
// import Gallery from "./components/Gallery";
// import Experiences from "./components/Experiences";
// // import ExclusiveOffers from "./components/ExclusiveOffers";
// import AboutUs from "./components/AboutUs";
// // import GiftCard from "./components/GiftCard";
// import BookingBar from "./components/BookingBar";

// // Pages
// import ContactPage from "./pages/ContactPage";
// import AdminPanel from "./pages/AdminPanel";

// import Rooms from "./pages/Rooms";
// import RoomDetails from "./pages/RoomDetails";
// import Login from "./pages/Login";
// import ForgotPassword from "./pages/ForgotPassword";
// import ProfilePage from "./pages/ProfilePage";

// function App() {
//     // const location = useLocation();

//     // const isAdmin = location.pathname.startsWith("/admin");

//   const handleMenuScroll = (id) => {
//     setTimeout(() => {
//       const section = document.getElementById(id);
//       if (section) section.scrollIntoView({ behavior: "smooth" });
//     }, 520);
//   };

//   return (
//     <Router>
//       <Navbar onMenuClick={handleMenuScroll} />
//       {/* {!isAdmin && <Navbar onMenuClick={handleMenuScroll} />} */}

//       <Routes>
//         <Route
//           path="/"
//           element={
//             <>
//               {/* 1. Hero */}
//               <div id="hero">
//                 <Hero onReserve={() => handleMenuScroll("booking")} />
//               </div>
//                             <div id="booking">
//                 <BookingBar />
//               </div>


//               {/* 2. Suites */}
//               <div id="suites">
//                 <Suites />
//               </div>

//               {/* 3. Hotel Facilities */}
//               <div id="hotel-facilities">
//                 <HotelFacilities />
//               </div>

//               {/* 4. Gallery */}
//               <div id="gallery">
//                 <Gallery />
//               </div>

//               {/* 5. Experiences */}
//               <div id="experiences">
//                 <Experiences />
//               </div>


              

//               {/* 8. About Us */}
//               <div id="about">
//                 <AboutUs />
//               </div>


//             </>
//           }
//         />

//         {/* Other pages */}
//         <Route path="/login" element={<Login />} />
//         <Route path="/forgot-password" element={<ForgotPassword />} />
//         <Route path="/profile" element={<ProfilePage />} />
//         <Route path="/rooms" element={<Rooms />} />
//         <Route path="/rooms/:id" element={<RoomDetails />} />
//         <Route path="*" element={<Login />} />
//         <Route path="/admin/*" element={<AdminPanel />} />
//         <Route path="/contact" element={<ContactPage />} />
//       </Routes>

//       <Footer />
//     </Router>
//   );
// }

// export default App;


import React from "react";
import { BrowserRouter as Router, Routes, Route, useLocation } from "react-router-dom";

// Layout
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";

// Home sections (in order)
import Hero from "./components/Hero";
import Suites from "./components/Suites";
import HotelFacilities from "./components/HotelFacilities";
import Gallery from "./components/Gallery";
import Experiences from "./components/Experiences";
import AboutUs from "./components/AboutUs";
import BookingBar from "./components/BookingBar";

// Pages
import ContactPage from "./pages/ContactPage";
import AdminPanel from "./pages/AdminPanel";
import Rooms from "./pages/Rooms";
import RoomDetails from "./pages/RoomDetails";
import Login from "./pages/Login";
import ForgotPassword from "./pages/ForgotPassword";
import ProfilePage from "./pages/ProfilePage";

// ── Separate component so useLocation works inside Router ──────────────────
function AppLayout() {
  const location = useLocation();

  // Pages that should NOT show the main Navbar + Footer
  const hideLayout =
    location.pathname.startsWith("/admin") ||
    location.pathname === "/login"          ||
    location.pathname === "/forgot-password";

  const handleMenuScroll = (id) => {
    setTimeout(() => {
      const section = document.getElementById(id);
      if (section) section.scrollIntoView({ behavior: "smooth" });
    }, 520);
  };

  return (
    <>
      {!hideLayout && <Navbar onMenuClick={handleMenuScroll} />}

      <Routes>

        {/* ── Home ── */}
        <Route
          path="/"
          element={
            <>
              <div id="hero">
                <Hero onReserve={() => handleMenuScroll("booking")} />
              </div>

              <div id="booking">
                <BookingBar />
              </div>

              <div id="suites">
                <Suites />
              </div>

              <div id="hotel-facilities">
                <HotelFacilities />
              </div>

              <div id="gallery">
                <Gallery />
              </div>

              <div id="experiences">
                <Experiences />
              </div>

              <div id="about">
                <AboutUs />
              </div>
            </>
          }
        />

        {/* ── Auth ── */}
        <Route path="/login"           element={<Login />}          />
        <Route path="/forgot-password" element={<ForgotPassword />} />

        {/* ── Guest Pages ── */}
        <Route path="/profile"   element={<ProfilePage />} />
        <Route path="/rooms"     element={<Rooms />}       />
        <Route path="/rooms/:id" element={<RoomDetails />} />
        <Route path="/contact"   element={<ContactPage />} />

        {/* ── Admin ── */}
        <Route path="/admin/*" element={<AdminPanel />} />

        {/* ── Fallback ── */}
        <Route path="*" element={<Login />} />

      </Routes>

      {!hideLayout && <Footer />}
    </>
  );
}

// ── Root — Router wraps AppLayout so useLocation works ────────────────────
function App() {
  return (
    <Router>
      <AppLayout />
    </Router>
  );
}

export default App;
