import { useState } from "react";
import { api } from "../../api/client";
import { FIELDS } from "../../api/fields";
import { useAuth } from "../../context/AuthContext";
import ErrorMessage from "../common/ErrorMessage";

export default function BookingForm({ room, onDone, onBack }) {
  const { token } = useAuth();
  const [date, setDate] = useState("");
  const [start, setStart] = useState("");
  const [end, setEnd] = useState("");
  const [error, setError] = useState("");

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await api("/api/bookings", {
        method: "POST",
        token,
        body: {
          [FIELDS.bookingRoom]: room.id,
          [FIELDS.bookingDate]: date,   // yyyy-MM-dd
          [FIELDS.bookingStart]: start, // HH:mm
          [FIELDS.bookingEnd]: end,     // HH:mm
        },
      });
      onDone();
    } catch (err) {
      setError(err.message);
    }
  };

  return (
    <form className="card auth" onSubmit={handleSubmit}>
      <h2>Book {room.roomName || room.name}</h2>
      <p className="muted">{room.roomNumber} · capacity {room.capacity}</p>
      <ErrorMessage message={error} />
      <label>Date</label>
      <input type="date" required min={new Date().toLocaleDateString("en-CA")} value={date} onChange={(e) => setDate(e.target.value)} />
      <label>Start time</label>
      <input type="time" required value={start} onChange={(e) => setStart(e.target.value)} />
      <label>End time</label>
      <input type="time" required value={end} onChange={(e) => setEnd(e.target.value)} />
      <div className="row">
        <button className="btn">Confirm</button>
        <button type="button" className="btn alt" onClick={onBack}>Back</button>
      </div>
    </form>
  );
}
