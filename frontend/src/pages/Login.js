// import React, { useState } from "react";
// import AuthForm from "../components/AuthForm";

// export default function Login() {
//   const [mode, setMode] = useState("login"); // login / signup

//   const handleLogin = () => {
//     alert("Login submitted!");
//   };

//   const handleSignup = () => {
//     alert("Sign up submitted!");
//   };

//   return (
//     <div className="min-h-screen flex items-center justify-center bg-gray-100 p-4">
//       {mode === "login" ? (
//         <AuthForm
//           title="Login"
//           submitText="Login"
//           onSubmit={handleLogin}
//           showForgotPassword={true}
//           toggleMode={() => setMode("signup")}
//         />
//       ) : (
//         <AuthForm
//           title="Sign Up"
//           submitText="Sign Up"
//           onSubmit={handleSignup}
//           toggleMode={() => setMode("login")}
//         />
//       )}
//     </div>
//   );
// }


import React, { useState } from "react";
import AuthForm from "../components/AuthForm";
import heroImage from "../assets/herobgimg.jpeg";

export default function Login() {
  const [mode, setMode] = useState("login");

  return (
    <div className="min-h-screen flex">

      {/* ── Left: Branding panel ── */}
      <div className="hidden lg:flex lg:w-1/2 relative flex-col items-center justify-center overflow-hidden">
        {/* Background image */}
        <img
          src={heroImage}
          alt="Ocean Suite"
          className="absolute inset-0 w-full h-full object-cover"
        />
        {/* Overlay */}
        <div className="absolute inset-0 bg-black/55" />

        {/* Content */}
        <div className="relative z-10 text-white text-center px-12">
          <p className="text-xs tracking-[0.5em] uppercase text-white/60 mb-4">Welcome to</p>
          <h1 className="text-5xl font-light tracking-[0.4em] mb-4">OCEAN SUITE</h1>
          <div className="w-12 h-px bg-white/40 mx-auto mb-6" />
          <p className="text-white/70 text-sm leading-relaxed tracking-wide max-w-xs mx-auto">
            Experience coastal luxury redefined. Your private paradise awaits.
          </p>

          {/* Trust badges */}
          <div className="flex items-center justify-center gap-8 mt-12">
            {[
              { value: "14+", label: "Years" },
              { value: "4★", label: "Rating" },
              { value: "10K+", label: "Guests" },
            ].map((b, i) => (
              <div key={i} className="text-center">
                <p className="text-2xl font-light text-white">{b.value}</p>
                <p className="text-[10px] tracking-widest uppercase text-white/50">{b.label}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Bottom quote */}
        <div className="absolute bottom-10 left-0 right-0 text-center px-12">
          <p className="text-white/40 text-xs tracking-widest italic">
            "Where every wave tells a story"
          </p>
        </div>
      </div>

      {/* ── Right: Auth form ── */}
      <div className="w-full lg:w-1/2 flex items-center justify-center bg-[#fafaf9] px-6 py-12">
        <div className="w-full max-w-md">

          {/* Mobile logo */}
          <div className="lg:hidden text-center mb-8">
            <p className="text-2xl tracking-[0.4em] font-light">OCEAN SUITE</p>
            <div className="w-8 h-px bg-black mx-auto mt-2" />
          </div>

          <AuthForm
            title={mode === "login" ? "Login" : "Sign Up"}
            submitText={mode === "login" ? "Sign In" : "Create Account"}
            onSubmit={() => {}}
            showForgotPassword={mode === "login"}
            toggleMode={() => setMode(m => m === "login" ? "signup" : "login")}
          />

        </div>
      </div>

    </div>
  );
}
