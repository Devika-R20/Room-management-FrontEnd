import { useEffect, useState } from "react";
import { api } from "../../api/client";
import { useAuth } from "../../context/AuthContext";
import ErrorMessage from "../common/ErrorMessage";
import BookingCard from "../bookings/BookingCard";

export default function AllBookings() {
  const { token } = useAuth();
  const [bookings, setBookings] = useState([]);
  const [error, setError] = useState("");

  useEffect(() => {
    api("/api/admin/bookings", { token }).then(setBookings).catch((e) => setError(e.message));
  }, [token]);

  return (
    <>
      <h2 className="spaced">All bookings</h2>
      <ErrorMessage message={error} />
      <div className="grid">
        {bookings.map((b) => <BookingCard key={b.id} booking={b} />)}
      </div>
    </>
  );
}
