import { useEffect, useState } from "react";
import { api } from "../../api/client";
import { useAuth } from "../../context/AuthContext";
import ErrorMessage from "../common/ErrorMessage";
import BookingCard from "./BookingCard";

export default function MyBookings({ notice }) {
  const { token } = useAuth();
  const [bookings, setBookings] = useState([]);
  const [error, setError] = useState("");

  const load = () =>
    api("/api/bookings/my", { token }).then(setBookings).catch((e) => setError(e.message));

  useEffect(() => { load(); }, [token]);

  const cancel = async (id) => {
    try {
      await api(`/api/bookings/${id}/cancel`, { method: "PATCH", token });
      await load();
    } catch (e) {
      setError(e.message);
    }
  };

  return (
    <>
      <h2>My bookings</h2>
      <ErrorMessage message={notice} type="ok" />
      <ErrorMessage message={error} />
      {bookings.length === 0 && !error && <p className="muted">No bookings yet.</p>}
      <div className="grid">
        {bookings.map((b) => (
          <BookingCard key={b.id} booking={b} onCancel={cancel} />
        ))}
      </div>
    </>
  );
}
