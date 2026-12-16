import { useEffect, useState } from "react";
import { api } from "../../api/client";
import { useAuth } from "../../context/AuthContext";
import ErrorMessage from "../common/ErrorMessage";
import BookingCard from "./BookingCard";

const byDate = (a, b) =>
  `${a.bookingDate} ${a.startTime}`.localeCompare(`${b.bookingDate} ${b.startTime}`);

export default function MyBookings({ notice, clearNotice }) {
  const { token } = useAuth();
  const [bookings, setBookings] = useState([]);
  const [tab, setTab] = useState("active");
  const [message, setMessage] = useState(notice || "");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(true);

  const load = () =>
    api("/api/bookings/my", { token })
      .then(setBookings)
      .catch((e) => setError(e.message))
      .finally(() => setLoading(false));

  useEffect(() => { load(); }, [token]);
  useEffect(() => { if (notice) setMessage(notice); }, [notice]);

  const cancel = async (id) => {
    if (!window.confirm("Cancel this booking?")) return;
    setError("");
    try {
      await api(`/api/bookings/${id}/cancel`, { method: "PATCH", token });
      // Update the card right away, then re-sync with the server.
      setBookings((list) => list.map((b) => (b.id === id ? { ...b, status: "CANCELLED" } : b)));
      setMessage("Booking cancelled. You can find it under the Cancelled tab.");
      clearNotice && clearNotice();
      load();
    } catch (e) {
      setError(e.message);
      load();
    }
  };

  const active = bookings.filter((b) => b.status !== "CANCELLED").sort(byDate);
  const cancelled = bookings.filter((b) => b.status === "CANCELLED").sort(byDate);
  const shown = tab === "active" ? active : tab === "cancelled" ? cancelled : [...bookings].sort(byDate);

  const tabs = [
    ["active", "Active", active.length],
    ["cancelled", "Cancelled", cancelled.length],
    ["all", "All", bookings.length],
  ];

  return (
    <>
      <div className="page-head">
        <h2>My bookings</h2>
        <a className="btn alt" href="#/rooms">+ New booking</a>
      </div>
      <ErrorMessage message={message} type="ok" />
      <ErrorMessage message={error} />

      <div className="tabs">
        {tabs.map(([key, label, count]) => (
          <button key={key} className={tab === key ? "on" : ""} onClick={() => setTab(key)}>
            {label} <span className="count">{count}</span>
          </button>
        ))}
      </div>

      {loading && <p className="muted">Loading…</p>}
      {!loading && shown.length === 0 && !error && (
        <div className="empty">
          <div className="empty-ico">📭</div>
          <p>{tab === "cancelled" ? "No cancelled bookings." : "No bookings here yet."}</p>
        </div>
      )}
      <div className="grid">
        {shown.map((b) => <BookingCard key={b.id} booking={b} onCancel={cancel} />)}
      </div>
    </>
  );
}
