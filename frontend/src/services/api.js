// src/services/api.js
// Central place for all backend API calls

const BASE_URL = "http://localhost:5000/api";

// ── Helper — get token from localStorage ──────────────────────────────────
function getToken() {
  try {
    const user = JSON.parse(localStorage.getItem("oceansuite_user"));
    return user?.token || null;
  } catch {
    return null;
  }
}

// ── Helper — build headers ─────────────────────────────────────────────────
function headers(auth = false) {
  const h = { "Content-Type": "application/json" };
  if (auth) {
    const token = getToken();
    if (token) h["Authorization"] = `Bearer ${token}`;
  }
  return h;
}

// ── Helper — handle response ───────────────────────────────────────────────
async function handleResponse(res) {
  const data = await res.json();
  if (!res.ok) throw new Error(data.message || "Something went wrong");
  return data;
}

// ══════════════════════════════════════════════════════════════════════════
// AUTH
// ══════════════════════════════════════════════════════════════════════════

export const authAPI = {

  register: async (firstName, lastName, email, password) => {
    const res = await fetch(`${BASE_URL}/auth/register`, {
      method:  "POST",
      headers: headers(),
      body:    JSON.stringify({ firstName, lastName, email, password }),
    });
    return handleResponse(res);
  },

  login: async (email, password) => {
    const res = await fetch(`${BASE_URL}/auth/login`, {
      method:  "POST",
      headers: headers(),
      body:    JSON.stringify({ email, password }),
    });
    return handleResponse(res);
  },

  getMe: async () => {
    const res = await fetch(`${BASE_URL}/auth/me`, {
      headers: headers(true),
    });
    return handleResponse(res);
  },

  updateProfile: async (data) => {
    const res = await fetch(`${BASE_URL}/auth/update`, {
      method:  "PUT",
      headers: headers(true),
      body:    JSON.stringify(data),
    });
    return handleResponse(res);
  },

  changePassword: async (currentPassword, newPassword) => {
    const res = await fetch(`${BASE_URL}/auth/change-password`, {
      method:  "PUT",
      headers: headers(true),
      body:    JSON.stringify({ currentPassword, newPassword }),
    });
    return handleResponse(res);
  },
};

// ══════════════════════════════════════════════════════════════════════════
// ROOMS
// ══════════════════════════════════════════════════════════════════════════

export const roomsAPI = {

  getAll: async () => {
    const res = await fetch(`${BASE_URL}/rooms`, { headers: headers() });
    return handleResponse(res);
  },

  getOne: async (id) => {
    const res = await fetch(`${BASE_URL}/rooms/${id}`, { headers: headers() });
    return handleResponse(res);
  },

  create: async (data) => {
    const res = await fetch(`${BASE_URL}/rooms`, {
      method:  "POST",
      headers: headers(true),
      body:    JSON.stringify(data),
    });
    return handleResponse(res);
  },

  update: async (id, data) => {
    const res = await fetch(`${BASE_URL}/rooms/${id}`, {
      method:  "PUT",
      headers: headers(true),
      body:    JSON.stringify(data),
    });
    return handleResponse(res);
  },

  delete: async (id) => {
    const res = await fetch(`${BASE_URL}/rooms/${id}`, {
      method:  "DELETE",
      headers: headers(true),
    });
    return handleResponse(res);
  },
};

// ══════════════════════════════════════════════════════════════════════════
// BOOKINGS
// ══════════════════════════════════════════════════════════════════════════

export const bookingsAPI = {

  create: async (data) => {
    const res = await fetch(`${BASE_URL}/bookings`, {
      method:  "POST",
      headers: headers(true),
      body:    JSON.stringify(data),
    });
    return handleResponse(res);
  },

  getMine: async () => {
    const res = await fetch(`${BASE_URL}/bookings/mine`, {
      headers: headers(true),
    });
    return handleResponse(res);
  },

  getAll: async (status = "all", search = "") => {
    const res = await fetch(
      `${BASE_URL}/bookings?status=${status}&search=${search}`,
      { headers: headers(true) }
    );
    return handleResponse(res);
  },

  getStats: async () => {
    const res = await fetch(`${BASE_URL}/bookings/stats`, {
      headers: headers(true),
    });
    return handleResponse(res);
  },

  updateStatus: async (id, status) => {
    const res = await fetch(`${BASE_URL}/bookings/${id}`, {
      method:  "PUT",
      headers: headers(true),
      body:    JSON.stringify({ status }),
    });
    return handleResponse(res);
  },

  cancel: async (id) => {
    const res = await fetch(`${BASE_URL}/bookings/${id}`, {
      method:  "DELETE",
      headers: headers(true),
    });
    return handleResponse(res);
  },
};

// ══════════════════════════════════════════════════════════════════════════
// ENQUIRIES
// ══════════════════════════════════════════════════════════════════════════

export const enquiriesAPI = {

  submit: async (data) => {
    const res = await fetch(`${BASE_URL}/enquiries`, {
      method:  "POST",
      headers: headers(),
      body:    JSON.stringify(data),
    });
    return handleResponse(res);
  },

  getAll: async (status = "all") => {
    const res = await fetch(`${BASE_URL}/enquiries?status=${status}`, {
      headers: headers(true),
    });
    return handleResponse(res);
  },

  markRead: async (id) => {
    const res = await fetch(`${BASE_URL}/enquiries/${id}`, {
      method:  "PUT",
      headers: headers(true),
    });
    return handleResponse(res);
  },

  delete: async (id) => {
    const res = await fetch(`${BASE_URL}/enquiries/${id}`, {
      method:  "DELETE",
      headers: headers(true),
    });
    return handleResponse(res);
  },
};