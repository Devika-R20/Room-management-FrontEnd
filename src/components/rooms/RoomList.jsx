import { useEffect, useState } from "react";
import { api } from "../../api/client";
import { useAuth } from "../../context/AuthContext";
import ErrorMessage from "../common/ErrorMessage";
import RoomCard from "./RoomCard";

export default function RoomList({ onBook }) {
  const { token } = useAuth();
  const [rooms, setRooms] = useState([]);
  const [minCapacity, setMinCapacity] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    api("/api/rooms", { token })
      .then(setRooms)
      .catch((e) => setError(e.message))
      .finally(() => setLoading(false));
  }, [token]);

  const visible = rooms.filter((r) => r.capacity >= Number(minCapacity || 0));

  return (
    <>
      <div className="page-head">
        <h2>Available rooms</h2>
        <div className="filter">
          <label>Minimum capacity</label>
          <input type="number" min="0" placeholder="Any" value={minCapacity}
            onChange={(e) => setMinCapacity(e.target.value)} />
        </div>
      </div>
      <ErrorMessage message={error} />
      {loading && <p className="muted">Loading rooms… (the server may take a few seconds to wake up)</p>}
      {!loading && visible.length === 0 && !error && (
        <div className="empty"><div className="empty-ico">🔍</div><p>No rooms found.</p></div>
      )}
      <div className="grid">
        {visible.map((room) => <RoomCard key={room.id} room={room} onBook={onBook} />)}
      </div>
    </>
  );
}
