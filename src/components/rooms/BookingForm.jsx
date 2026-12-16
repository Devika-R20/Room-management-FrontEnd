import { useState } from "react";
import { api } from "../../api/client";
import { FIELDS } from "../../api/fields";
import { useAuth } from "../../context/AuthContext";
import ErrorMessage from "../common/ErrorMessage";

export default function BookingForm({ room, onDone, onCancel }) {
  const { token } = useAuth();
  const [start, setStart] = useState("");
  const [end, setEnd] = useState("");
  const [error, setError] = useState("");

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await api("/api/bookings", {
        method: "POST",
        token,
        body: { [FIELDS.bookingRoom]: room.id, [FIELDS.bookingStart]: start, [FIELDS.bookingEnd]: end },
      });
      onDone();
    } catch (err) {
      setError(err.message);
    }
  };

  return (
    <form className="card auth" onSubmit={handleSubmit}>
      <h2>Book {room.roomName || room.name}</h2>
      <ErrorMessage message={error} />
      <label>Start</label>
      <input type="datetime-local" required value={start} onChange={(e) => setStart(e.target.value)} />
      <label>End</label>
      <input type="datetime-local" required value={end} onChange={(e) => setEnd(e.target.value)} />
      <div className="row">
        <button className="btn">Confirm</button>
        <button type="button" className="btn alt" onClick={onCancel}>Back</button>
      </div>
    </form>
  );
}
