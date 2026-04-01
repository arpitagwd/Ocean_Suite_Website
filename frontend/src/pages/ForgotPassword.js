// import React, { useState } from "react";

// export default function ForgotPassword() {
//   const [email, setEmail] = useState("");

//   const handleReset = () => {
//     alert(`Password reset link sent to ${email}`);
//   };

//   return (
//     <div className="min-h-screen flex items-center justify-center bg-gray-100 p-4">
//       <div className="max-w-md w-full bg-white shadow-lg rounded-xl p-8 space-y-6">
//         <h2 className="text-2xl font-bold text-center">Forgot Password</h2>
//         <div className="flex flex-col">
//           <label className="text-xs font-semibold mb-1">Email</label>
//           <input
//             type="email"
//             value={email}
//             onChange={(e) => setEmail(e.target.value)}
//             placeholder="Enter your email"
//             className="border p-2 rounded focus:ring-2 focus:ring-blue-500"
//           />
//         </div>
//         <button
//           onClick={handleReset}
//           className="w-full bg-blue-600 text-white py-2 rounded font-semibold hover:bg-blue-700 transition"
//         >
//           Send Reset Link
//         </button>
//       </div>
//     </div>
//   );
// }


import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import heroImage from "../assets/herobgimg.jpeg";

export default function ForgotPassword() {
  const navigate = useNavigate();
  const [email,   setEmail]   = useState("");
  const [sent,    setSent]    = useState(false);
  const [loading, setLoading] = useState(false);
  const [error,   setError]   = useState("");

  async function handleReset(e) {
    e.preventDefault();
    setError("");
    if (!email || !/\S+@\S+\.\S+/.test(email)) {
      setError("Please enter a valid email address.");
      return;
    }
    setLoading(true);
    await new Promise(r => setTimeout(r, 1200)); // simulate API
    setLoading(false);
    setSent(true);
  }

  return (
    <div className="min-h-screen flex">

      {/* Left branding panel */}
      <div className="hidden lg:flex lg:w-1/2 relative flex-col items-center justify-center overflow-hidden">
        <img src={heroImage} alt="Ocean Suite" className="absolute inset-0 w-full h-full object-cover" />
        <div className="absolute inset-0 bg-black/55" />
        <div className="relative z-10 text-white text-center px-12">
          <p className="text-xs tracking-[0.5em] uppercase text-white/60 mb-4">Welcome to</p>
          <h1 className="text-5xl font-light tracking-[0.4em] mb-4">OCEAN SUITE</h1>
          <div className="w-12 h-px bg-white/40 mx-auto mb-6" />
          <p className="text-white/70 text-sm leading-relaxed tracking-wide max-w-xs mx-auto">
            Experience coastal luxury redefined. Your private paradise awaits.
          </p>
        </div>
      </div>

      {/* Right form panel */}
      <div className="w-full lg:w-1/2 flex items-center justify-center bg-[#fafaf9] px-6 py-12">
        <div className="w-full max-w-md">

          {/* Mobile logo */}
          <div className="lg:hidden text-center mb-8">
            <p className="text-2xl tracking-[0.4em] font-light">OCEAN SUITE</p>
            <div className="w-8 h-px bg-black mx-auto mt-2" />
          </div>

          {!sent ? (
            <div className="space-y-6">
              {/* Header */}
              <div className="text-center">
                <p className="text-xs tracking-[0.4em] uppercase text-gray-400 mb-1">Account Recovery</p>
                <h2 className="text-3xl font-light tracking-wide text-gray-900">Forgot Password</h2>
                <p className="text-sm text-gray-400 mt-2 leading-relaxed">
                  Enter your email address and we'll send you a link to reset your password.
                </p>
              </div>

              {/* Error */}
              {error && (
                <div className="bg-red-50 border border-red-200 text-red-600 text-xs px-4 py-3 rounded-xl tracking-wide">
                  ⚠ {error}
                </div>
              )}

              <form onSubmit={handleReset} className="space-y-4">
                <div className="flex flex-col">
                  <label className="text-[10px] tracking-[0.25em] uppercase text-gray-400 mb-1.5">Email Address</label>
                  <input
                    type="email"
                    value={email}
                    onChange={e => setEmail(e.target.value)}
                    placeholder="you@example.com"
                    required
                    className="border border-gray-200 px-4 py-2.5 rounded-xl text-sm outline-none focus:border-black transition placeholder:text-gray-300"
                  />
                </div>

                <button
                  type="submit"
                  disabled={loading}
                  className="w-full bg-black text-white py-3 rounded-xl text-xs tracking-[0.25em] uppercase hover:bg-gray-900 transition disabled:bg-gray-300 flex items-center justify-center gap-2"
                >
                  {loading ? (
                    <>
                      <span className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                      Sending...
                    </>
                  ) : "Send Reset Link"}
                </button>
              </form>

              <p className="text-center text-xs text-gray-400 tracking-wide">
                Remembered it?{" "}
                <span
                  onClick={() => navigate("/login")}
                  className="text-black underline underline-offset-2 cursor-pointer hover:opacity-60 transition"
                >
                  Back to Sign In
                </span>
              </p>
            </div>

          ) : (
            /* Success state */
            <div className="text-center space-y-6">
              <div className="w-16 h-16 rounded-full bg-green-50 border border-green-200 flex items-center justify-center mx-auto text-2xl">
                ✉️
              </div>
              <div>
                <p className="text-xs tracking-[0.4em] uppercase text-gray-400 mb-1">Check Your Inbox</p>
                <h2 className="text-3xl font-light tracking-wide text-gray-900 mb-3">Email Sent</h2>
                <p className="text-sm text-gray-400 leading-relaxed">
                  We've sent a password reset link to <span className="font-semibold text-black">{email}</span>.
                  Please check your inbox and follow the instructions.
                </p>
              </div>

              <div className="bg-[#f5f5f5] rounded-xl p-4 text-xs text-gray-500 leading-relaxed tracking-wide text-left space-y-1">
                <p>• The link will expire in <strong>30 minutes</strong></p>
                <p>• Check your spam/junk folder if not received</p>
                <p>• Make sure you used the correct email address</p>
              </div>

              <button
                onClick={() => { setSent(false); setEmail(""); }}
                className="text-xs text-gray-400 underline underline-offset-2 hover:text-black transition tracking-wide"
              >
                Try a different email
              </button>

              <button
                onClick={() => navigate("/login")}
                className="w-full bg-black text-white py-3 rounded-xl text-xs tracking-[0.25em] uppercase hover:bg-gray-900 transition"
              >
                Back to Sign In
              </button>
            </div>
          )}

        </div>
      </div>
    </div>
  );
}
