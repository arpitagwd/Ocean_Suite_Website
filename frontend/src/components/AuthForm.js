// import React, { useState } from "react";
// import { FaGoogle, FaEye, FaEyeSlash, FaApple } from "react-icons/fa";
// import { useNavigate } from "react-router-dom";
// import { useAuth } from "../context/AuthContext";

// export default function AuthForm({
//   title,
//   submitText,
//   onSubmit,
//   showForgotPassword = false,
//   toggleMode,
// }) {
//   const navigate = useNavigate();
//   const { login } = useAuth();

//   const [email,           setEmail]           = useState("");
//   const [password,        setPassword]        = useState("");
//   const [confirmPassword, setConfirmPassword] = useState("");
//   const [firstName,       setFirstName]       = useState("");
//   const [lastName,        setLastName]        = useState("");
//   const [showPass,        setShowPass]        = useState(false);
//   const [showConfirm,     setShowConfirm]     = useState(false);
//   const [rememberMe,      setRememberMe]      = useState(false);
//   const [error,           setError]           = useState("");
//   const [loading,         setLoading]         = useState(false);
//   const [success,         setSuccess]         = useState("");

//   const isSignup = title === "Sign Up";

//   // Password strength
//   function getStrength(pw) {
//     let score = 0;
//     if (pw.length >= 8)          score++;
//     if (/[A-Z]/.test(pw))        score++;
//     if (/[0-9]/.test(pw))        score++;
//     if (/[^A-Za-z0-9]/.test(pw)) score++;
//     return score;
//   }
//   const strength = getStrength(password);
//   const strengthLabel = ["", "Weak", "Fair", "Good", "Strong"];
//   const strengthColor = ["", "bg-red-400", "bg-yellow-400", "bg-blue-400", "bg-green-500"];

//   function validate() {
//     if (!email || !password) return "Please fill in all fields.";
//     if (!/\S+@\S+\.\S+/.test(email)) return "Please enter a valid email.";
//     if (password.length < 6) return "Password must be at least 6 characters.";
//     if (isSignup) {
//       if (!firstName || !lastName) return "Please enter your full name.";
//       if (password !== confirmPassword) return "Passwords do not match.";
//       if (strength < 2) return "Please choose a stronger password.";
//     }
//     return "";
//   }

//   async function handleSubmit(e) {
//     e.preventDefault();
//     setError("");
//     const err = validate();
//     if (err) { setError(err); return; }

//     setLoading(true);
//     // Simulate API call
//     await new Promise(r => setTimeout(r, 1200));
//     setLoading(false);

//     // Mock login — replace with real API
//     login({ email, name: isSignup ? `${firstName} ${lastName}` : email.split("@")[0] });
//     setSuccess(isSignup ? "Account created! Redirecting..." : "Welcome back! Redirecting...");
//     setTimeout(() => navigate("/"), 1200);
//   }

//   return (
//     <div className="w-full space-y-6">

//       {/* Header */}
//       <div className="text-center mb-2">
//         <p className="text-xs tracking-[0.4em] uppercase text-gray-400 mb-1">Ocean Suite · Goa</p>
//         <h2 className="text-3xl font-light tracking-wide text-gray-900">{title}</h2>
//         <p className="text-sm text-gray-400 mt-1">
//           {isSignup ? "Create your account to start your journey" : "Welcome back to Ocean Suite"}
//         </p>
//       </div>

//       {/* Social login */}
//       <div className="grid grid-cols-1 gap-3">
//         <button
//           type="button"
//           onClick={() => alert("Google login")}
//           className="flex items-center justify-center gap-2 border border-gray-200 py-2.5 rounded-xl text-sm hover:bg-gray-50 hover:border-gray-400 transition"
//         >
//           <FaGoogle className="text-red-500" size={14} />
//           <span className="text-gray-700 text-xs tracking-wide">Google</span>
//         </button>
       
//       </div>

//       {/* Divider */}
//       <div className="flex items-center gap-3">
//         <div className="flex-1 h-px bg-gray-200" />
//         <span className="text-xs text-gray-400 tracking-widest uppercase">or</span>
//         <div className="flex-1 h-px bg-gray-200" />
//       </div>

//       {/* Error / Success */}
//       {error && (
//         <div className="bg-red-50 border border-red-200 text-red-600 text-xs px-4 py-3 rounded-xl tracking-wide">
//           ⚠ {error}
//         </div>
//       )}
//       {success && (
//         <div className="bg-green-50 border border-green-200 text-green-600 text-xs px-4 py-3 rounded-xl tracking-wide">
//           ✓ {success}
//         </div>
//       )}

//       {/* Form */}
//       <form onSubmit={handleSubmit} className="space-y-4">

//         {/* Name row — signup only */}
//         {isSignup && (
//           <div className="grid grid-cols-2 gap-3">
//             <div className="flex flex-col">
//               <label className="text-[10px] tracking-[0.25em] uppercase text-gray-400 mb-1.5">First Name</label>
//               <input
//                 type="text"
//                 value={firstName}
//                 onChange={e => setFirstName(e.target.value)}
//                 className="border border-gray-200 px-4 py-2.5 rounded-xl text-sm outline-none focus:border-black transition placeholder:text-gray-300"
//               />
//             </div>
//             <div className="flex flex-col">
//               <label className="text-[10px] tracking-[0.25em] uppercase text-gray-400 mb-1.5">Last Name</label>
//               <input
//                 type="text"
//                 value={lastName}
//                 onChange={e => setLastName(e.target.value)}
//                 className="border border-gray-200 px-4 py-2.5 rounded-xl text-sm outline-none focus:border-black transition placeholder:text-gray-300"
//               />
//             </div>
//           </div>
//         )}

//         {/* Email */}
//         <div className="flex flex-col">
//           <label className="text-[10px] tracking-[0.25em] uppercase text-gray-400 mb-1.5">Email Address</label>
//           <input
//             type="email"
//             value={email}
//             onChange={e => setEmail(e.target.value)}
//             placeholder="you@example.com"
//             required
//             className="border border-gray-200 px-4 py-2.5 rounded-xl text-sm outline-none focus:border-black transition placeholder:text-gray-300"
//           />
//         </div>

//         {/* Password */}
//         <div className="flex flex-col">
//           <label className="text-[10px] tracking-[0.25em] uppercase text-gray-400 mb-1.5">Password</label>
//           <div className="relative">
//             <input
//               type={showPass ? "text" : "password"}
//               value={password}
//               onChange={e => setPassword(e.target.value)}
//               placeholder="Min. 6 characters"
//               required
//               className="w-full border border-gray-200 px-4 py-2.5 rounded-xl text-sm outline-none focus:border-black transition placeholder:text-gray-300 pr-10"
//             />
//             <button
//               type="button"
//               onClick={() => setShowPass(s => !s)}
//               className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 hover:text-black transition"
//             >
//               {showPass ? <FaEyeSlash size={14} /> : <FaEye size={14} />}
//             </button>
//           </div>

//           {/* Password strength — signup only */}
//           {isSignup && password.length > 0 && (
//             <div className="mt-2">
//               <div className="flex gap-1 mb-1">
//                 {[1,2,3,4].map(i => (
//                   <div key={i} className={`h-1 flex-1 rounded-full transition-all duration-300 ${i <= strength ? strengthColor[strength] : "bg-gray-200"}`} />
//                 ))}
//               </div>
//               <p className="text-[10px] text-gray-400 tracking-wide">{strengthLabel[strength]} password</p>
//             </div>
//           )}
//         </div>

//         {/* Confirm Password — signup only */}
//         {isSignup && (
//           <div className="flex flex-col">
//             <label className="text-[10px] tracking-[0.25em] uppercase text-gray-400 mb-1.5">Confirm Password</label>
//             <div className="relative">
//               <input
//                 type={showConfirm ? "text" : "password"}
//                 value={confirmPassword}
//                 onChange={e => setConfirmPassword(e.target.value)}
//                 placeholder="Re-enter password"
//                 required
//                 className={`w-full border px-4 py-2.5 rounded-xl text-sm outline-none transition placeholder:text-gray-300 pr-10 ${
//                   confirmPassword && confirmPassword !== password
//                     ? "border-red-300 focus:border-red-400"
//                     : "border-gray-200 focus:border-black"
//                 }`}
//               />
//               <button
//                 type="button"
//                 onClick={() => setShowConfirm(s => !s)}
//                 className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 hover:text-black transition"
//               >
//                 {showConfirm ? <FaEyeSlash size={14} /> : <FaEye size={14} />}
//               </button>
//             </div>
//             {confirmPassword && confirmPassword !== password && (
//               <p className="text-[10px] text-red-400 mt-1 tracking-wide">Passwords do not match</p>
//             )}
//           </div>
//         )}

//         {/* Remember me + Forgot password row */}
//         {!isSignup && (
//           <div className="flex items-center justify-between">
//             <label className="flex items-center gap-2 cursor-pointer">
//               <input
//                 type="checkbox"
//                 checked={rememberMe}
//                 onChange={e => setRememberMe(e.target.checked)}
//                 className="accent-black w-3.5 h-3.5"
//               />
//               <span className="text-xs text-gray-500 tracking-wide">Remember me</span>
//             </label>
//             {showForgotPassword && (
//               <span
//                 onClick={() => navigate("/forgot-password")}
//                 className="text-xs text-black underline underline-offset-2 cursor-pointer hover:opacity-60 transition tracking-wide"
//               >
//                 Forgot password?
//               </span>
//             )}
//           </div>
//         )}

//         {/* Terms — signup only */}
//         {isSignup && (
//           <p className="text-[10px] text-gray-400 leading-relaxed tracking-wide">
//             By creating an account, you agree to our{" "}
//             <span className="underline cursor-pointer hover:text-black transition">Terms of Service</span>
//             {" "}and{" "}
//             <span className="underline cursor-pointer hover:text-black transition">Privacy Policy</span>.
//           </p>
//         )}

//         {/* Submit */}
//         <button
//           type="submit"
//           disabled={loading}
//           className="w-full bg-black text-white py-3 rounded-xl text-xs tracking-[0.25em] uppercase hover:bg-gray-900 transition duration-300 disabled:bg-gray-300 flex items-center justify-center gap-2"
//         >
//           {loading ? (
//             <>
//               <span className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
//               {isSignup ? "Creating Account..." : "Signing In..."}
//             </>
//           ) : submitText}
//         </button>
//       </form>

//       {/* Toggle */}
//       <p className="text-center text-xs text-gray-400 tracking-wide">
//         {isSignup ? "Already have an account? " : "Don't have an account? "}
//         <span
//           onClick={toggleMode}
//           className="text-black underline underline-offset-2 cursor-pointer hover:opacity-60 transition"
//         >
//           {isSignup ? "Sign In" : "Create Account"}
//         </span>
//       </p>
//     </div>
//   );
// }



import React, { useState } from "react";
import { FaGoogle, FaEye, FaEyeSlash, FaApple } from "react-icons/fa";
import { useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

export default function AuthForm({ title, submitText, showForgotPassword = false, toggleMode }) {
  const navigate    = useNavigate();
  const { login, register } = useAuth();

  const [email,           setEmail]           = useState("");
  const [password,        setPassword]        = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [firstName,       setFirstName]       = useState("");
  const [lastName,        setLastName]        = useState("");
  const [showPass,        setShowPass]        = useState(false);
  const [showConfirm,     setShowConfirm]     = useState(false);
  const [rememberMe,      setRememberMe]      = useState(false);
  const [error,           setError]           = useState("");
  const [loading,         setLoading]         = useState(false);
  const [success,         setSuccess]         = useState("");

  const isSignup = title === "Sign Up";

  function getStrength(pw) {
    let score = 0;
    if (pw.length >= 8)          score++;
    if (/[A-Z]/.test(pw))        score++;
    if (/[0-9]/.test(pw))        score++;
    if (/[^A-Za-z0-9]/.test(pw)) score++;
    return score;
  }
  const strength      = getStrength(password);
  const strengthLabel = ["", "Weak", "Fair", "Good", "Strong"];
  const strengthColor = ["", "bg-red-400", "bg-yellow-400", "bg-blue-400", "bg-green-500"];

  function validate() {
    if (!email || !password)              return "Please fill in all fields.";
    if (!/\S+@\S+\.\S+/.test(email))     return "Please enter a valid email.";
    if (password.length < 6)             return "Password must be at least 6 characters.";
    if (isSignup) {
      if (!firstName || !lastName)       return "Please enter your full name.";
      if (password !== confirmPassword)  return "Passwords do not match.";
      if (strength < 2)                  return "Please choose a stronger password.";
    }
    return "";
  }

  async function handleSubmit(e) {
    e.preventDefault();
    setError(""); setSuccess("");
    const err = validate();
    if (err) { setError(err); return; }

    setLoading(true);
    try {
      if (isSignup) {
        await register(firstName, lastName, email, password);
        setSuccess("Account created! Redirecting...");
      } else {
        await login(email, password);
        setSuccess("Welcome back! Redirecting...");
      }
      setTimeout(() => navigate("/"), 1000);
    } catch (err) {
      setError(err.message || "Something went wrong. Please try again.");
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="w-full space-y-6">
      <div className="text-center mb-2">
        <p className="text-xs tracking-[0.4em] uppercase text-gray-400 mb-1">Ocean Suite · Goa</p>
        <h2 className="text-3xl font-light tracking-wide text-gray-900">{title}</h2>
        <p className="text-sm text-gray-400 mt-1">
          {isSignup ? "Create your account to start your journey" : "Welcome back to Ocean Suite"}
        </p>
      </div>

      {/* Social login */}
      <div className="grid grid-cols-2 gap-3">
        <button type="button" onClick={() => alert("Google login — connect Firebase")}
          className="flex items-center justify-center gap-2 border border-gray-200 py-2.5 rounded-xl text-sm hover:bg-gray-50 hover:border-gray-400 transition">
          <FaGoogle className="text-red-500" size={14} />
          <span className="text-gray-700 text-xs tracking-wide">Google</span>
        </button>
        <button type="button" onClick={() => alert("Apple login — connect Firebase")}
          className="flex items-center justify-center gap-2 border border-gray-200 py-2.5 rounded-xl text-sm hover:bg-gray-50 hover:border-gray-400 transition">
          <FaApple size={15} />
          <span className="text-gray-700 text-xs tracking-wide">Apple</span>
        </button>
      </div>

      <div className="flex items-center gap-3">
        <div className="flex-1 h-px bg-gray-200" />
        <span className="text-xs text-gray-400 tracking-widest uppercase">or</span>
        <div className="flex-1 h-px bg-gray-200" />
      </div>

      {error   && <div className="bg-red-50 border border-red-200 text-red-600 text-xs px-4 py-3 rounded-xl tracking-wide">⚠ {error}</div>}
      {success && <div className="bg-green-50 border border-green-200 text-green-600 text-xs px-4 py-3 rounded-xl tracking-wide">✓ {success}</div>}

      <form onSubmit={handleSubmit} className="space-y-4">
        {isSignup && (
          <div className="grid grid-cols-2 gap-3">
            <div className="flex flex-col">
              <label className="text-[10px] tracking-[0.25em] uppercase text-gray-400 mb-1.5">First Name</label>
              <input type="text" value={firstName} onChange={e => setFirstName(e.target.value)}
                placeholder="John"
                className="border border-gray-200 px-4 py-2.5 rounded-xl text-sm outline-none focus:border-black transition placeholder:text-gray-300" />
            </div>
            <div className="flex flex-col">
              <label className="text-[10px] tracking-[0.25em] uppercase text-gray-400 mb-1.5">Last Name</label>
              <input type="text" value={lastName} onChange={e => setLastName(e.target.value)}
                placeholder="Doe"
                className="border border-gray-200 px-4 py-2.5 rounded-xl text-sm outline-none focus:border-black transition placeholder:text-gray-300" />
            </div>
          </div>
        )}

        <div className="flex flex-col">
          <label className="text-[10px] tracking-[0.25em] uppercase text-gray-400 mb-1.5">Email Address</label>
          <input type="email" value={email} onChange={e => setEmail(e.target.value)}
            placeholder="you@example.com" required
            className="border border-gray-200 px-4 py-2.5 rounded-xl text-sm outline-none focus:border-black transition placeholder:text-gray-300" />
        </div>

        <div className="flex flex-col">
          <label className="text-[10px] tracking-[0.25em] uppercase text-gray-400 mb-1.5">Password</label>
          <div className="relative">
            <input type={showPass ? "text" : "password"} value={password}
              onChange={e => setPassword(e.target.value)}
              placeholder="Min. 6 characters" required
              className="w-full border border-gray-200 px-4 py-2.5 rounded-xl text-sm outline-none focus:border-black transition placeholder:text-gray-300 pr-10" />
            <button type="button" onClick={() => setShowPass(s => !s)}
              className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 hover:text-black transition">
              {showPass ? <FaEyeSlash size={14} /> : <FaEye size={14} />}
            </button>
          </div>
          {isSignup && password.length > 0 && (
            <div className="mt-2">
              <div className="flex gap-1 mb-1">
                {[1,2,3,4].map(i => (
                  <div key={i} className={`h-1 flex-1 rounded-full transition-all duration-300 ${i <= strength ? strengthColor[strength] : "bg-gray-200"}`} />
                ))}
              </div>
              <p className="text-[10px] text-gray-400 tracking-wide">{strengthLabel[strength]} password</p>
            </div>
          )}
        </div>

        {isSignup && (
          <div className="flex flex-col">
            <label className="text-[10px] tracking-[0.25em] uppercase text-gray-400 mb-1.5">Confirm Password</label>
            <div className="relative">
              <input type={showConfirm ? "text" : "password"} value={confirmPassword}
                onChange={e => setConfirmPassword(e.target.value)}
                placeholder="Re-enter password" required
                className={`w-full border px-4 py-2.5 rounded-xl text-sm outline-none transition placeholder:text-gray-300 pr-10 ${
                  confirmPassword && confirmPassword !== password ? "border-red-300" : "border-gray-200 focus:border-black"
                }`} />
              <button type="button" onClick={() => setShowConfirm(s => !s)}
                className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 hover:text-black transition">
                {showConfirm ? <FaEyeSlash size={14} /> : <FaEye size={14} />}
              </button>
            </div>
            {confirmPassword && confirmPassword !== password && (
              <p className="text-[10px] text-red-400 mt-1 tracking-wide">Passwords do not match</p>
            )}
          </div>
        )}

        {!isSignup && (
          <div className="flex items-center justify-between">
            <label className="flex items-center gap-2 cursor-pointer">
              <input type="checkbox" checked={rememberMe} onChange={e => setRememberMe(e.target.checked)} className="accent-black w-3.5 h-3.5" />
              <span className="text-xs text-gray-500 tracking-wide">Remember me</span>
            </label>
            {showForgotPassword && (
              <span onClick={() => navigate("/forgot-password")}
                className="text-xs text-black underline underline-offset-2 cursor-pointer hover:opacity-60 transition tracking-wide">
                Forgot password?
              </span>
            )}
          </div>
        )}

        {isSignup && (
          <p className="text-[10px] text-gray-400 leading-relaxed tracking-wide">
            By creating an account you agree to our{" "}
            <span className="underline cursor-pointer hover:text-black transition">Terms of Service</span>
            {" "}and{" "}
            <span className="underline cursor-pointer hover:text-black transition">Privacy Policy</span>.
          </p>
        )}

        <button type="submit" disabled={loading}
          className="w-full bg-black text-white py-3 rounded-xl text-xs tracking-[0.25em] uppercase hover:bg-gray-900 transition duration-300 disabled:bg-gray-300 flex items-center justify-center gap-2">
          {loading ? (
            <>
              <span className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
              {isSignup ? "Creating Account..." : "Signing In..."}
            </>
          ) : submitText}
        </button>
      </form>

      <p className="text-center text-xs text-gray-400 tracking-wide">
        {isSignup ? "Already have an account? " : "Don't have an account? "}
        <span onClick={toggleMode} className="text-black underline underline-offset-2 cursor-pointer hover:opacity-60 transition">
          {isSignup ? "Sign In" : "Create Account"}
        </span>
      </p>
    </div>
  );
}
