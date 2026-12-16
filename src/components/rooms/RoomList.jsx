import { useEffect, useState } from "react";
import { api } from "../../api/client";
import { useAuth } from "../../context/AuthContext";
import ErrorMessage from "../common/ErrorMessage";
import RoomCard from "./RoomCard";
import BookingForm from "./BookingForm";

export default function RoomList({ onBooked }) {
  const { token } = useAuth();
  const [rooms, setRooms] = useState([]);
  const [minCapacity, setMinCapacity] = useState("");
  const [selected, setSelected] = useState(null);
  const [error, setError] = useState("");

  useEffect(() => {
    api("/api/rooms", { token }).then(setRooms).catch((e) => setError(e.message));
  }, [token]);

  if (selected) {
    return <BookingForm room={selected} onDone={onBooked} onCancel={() => setSelected(null)} />;
  }

  const visible = rooms.filter((r) => r.capacity >= Number(minCapacity || 0));

  return (
    <>
      <h2>Available rooms</h2>
      <ErrorMessage message={error} />
      <div className="filter">
        <label>Minimum capacity</label>
        <input type="number" min="0" value={minCapacity} onChange={(e) => setMinCapacity(e.target.value)} />
      </div>
      {visible.length === 0 && !error && <p className="muted">No rooms found.</p>}
      <div className="grid">
        {visible.map((room) => (
          <RoomCard key={room.id} room={room} onBook={setSelected} />
        ))}
      </div>
    </>
  );
}
