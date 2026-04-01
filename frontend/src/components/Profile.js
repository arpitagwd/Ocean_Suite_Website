// Profile.jsx
import React, { useState } from "react";

export default function Profile() {
  const [name, setName] = useState("John Doe");
  const [email, setEmail] = useState("john@example.com");

  const handleSave = () => alert("Profile updated!");

  return (
    <div className="bg-white p-6 rounded shadow max-w-md mx-auto">
      <h2 className="text-xl font-bold mb-4">My Profile</h2>
      <input value={name} onChange={e => setName(e.target.value)} className="border p-2 mb-2 w-full" />
      <input value={email} onChange={e => setEmail(e.target.value)} className="border p-2 mb-4 w-full" />
      <button onClick={handleSave} className="bg-blue-600 text-white py-2 px-4 rounded">Save</button>
    </div>
  );
}