// Custom hooks for API calls with loading + error state

import { useState, useEffect } from "react";
import { roomsAPI, bookingsAPI, enquiriesAPI } from "./api";

// ── Fetch all rooms ────────────────────────────────────────────────────────
export function useRooms() {
  const [rooms,   setRooms]   = useState([]);
  const [loading, setLoading] = useState(true);
  const [error,   setError]   = useState(null);

  useEffect(() => {
    roomsAPI.getAll()
      .then(setRooms)
      .catch(e => setError(e.message))
      .finally(() => setLoading(false));
  }, []);

  return { rooms, loading, error };
}

// ── Fetch my bookings ──────────────────────────────────────────────────────
export function useMyBookings() {
  const [bookings, setBookings] = useState([]);
  const [loading,  setLoading]  = useState(true);
  const [error,    setError]    = useState(null);

  useEffect(() => {
    bookingsAPI.getMine()
      .then(setBookings)
      .catch(e => setError(e.message))
      .finally(() => setLoading(false));
  }, []);

  return { bookings, loading, error };
}

// ── Fetch all bookings (admin) ─────────────────────────────────────────────
export function useAllBookings(status = "all", search = "") {
  const [bookings, setBookings] = useState([]);
  const [loading,  setLoading]  = useState(true);
  const [error,    setError]    = useState(null);

  useEffect(() => {
    setLoading(true);
    bookingsAPI.getAll(status, search)
      .then(setBookings)
      .catch(e => setError(e.message))
      .finally(() => setLoading(false));
  }, [status, search]);

  return { bookings, setBookings, loading, error };
}

// ── Fetch admin stats ──────────────────────────────────────────────────────
export function useBookingStats() {
  const [stats,   setStats]   = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    bookingsAPI.getStats()
      .then(setStats)
      .catch(() => setStats(null))
      .finally(() => setLoading(false));
  }, []);

  return { stats, loading };
}

// ── Fetch all enquiries (admin) ────────────────────────────────────────────
export function useEnquiries(status = "all") {
  const [enquiries, setEnquiries] = useState([]);
  const [loading,   setLoading]   = useState(true);
  const [error,     setError]     = useState(null);

  useEffect(() => {
    setLoading(true);
    enquiriesAPI.getAll(status)
      .then(setEnquiries)
      .catch(e => setError(e.message))
      .finally(() => setLoading(false));
  }, [status]);

  return { enquiries, setEnquiries, loading, error };
}