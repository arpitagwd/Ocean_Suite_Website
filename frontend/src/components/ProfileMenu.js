import React, { useState } from "react";
import { FiUser } from "react-icons/fi";

function ProfileMenu() {
  const [open, setOpen] = useState(false);

  return (
    <div className="relative">
      <FiUser
        size={22}
        className="cursor-pointer"
        onClick={() => setOpen(!open)}
      />

      {open && (
        <div className="absolute right-0 mt-3 w-40 bg-white shadow-lg rounded-md">
          <a href="/login" className="block px-4 py-2 hover:bg-gray-100">
            Login
          </a>

          <a href="/profile" className="block px-4 py-2 hover:bg-gray-100">
            Profile
          </a>

        </div>
      )}
    </div>
  );
}

export default ProfileMenu;