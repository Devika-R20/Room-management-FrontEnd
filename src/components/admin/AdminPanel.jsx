import { useEffect, useState } from "react";
import { api } from "../../api/client";
import { useAuth } from "../../context/AuthContext";
import ErrorMessage from "../common/ErrorMessage";
import { Details } from "../bookings/BookingCard";
import RoomForm from "./RoomForm";
import AllBookings from "./AllBookings";

export default function AdminPanel() {
  const { token } = useAuth();
  const [rooms, setRooms] = useState([]);
  const [error, setError] = useState("");

  const load = () =>
    api("/api/admin/rooms", { token }).then(setRooms).catch((e) => setError(e.message));

  useEffect(() => { load(); }, [token]);

  const deactivate = async (id) => {
    try {
      await api(`/api/admin/rooms/${id}`, { method: "DELETE", token });
      await load();
    } catch (e) {
      setError(e.message);
    }
  };

  return (
    <>
      <h2>Admin</h2>
      <RoomForm onCreated={load} />
      <h2 className="spaced">All rooms</h2>
      <ErrorMessage message={error} />
      <div className="grid">
        {rooms.map((r) => (
          <div className="card" key={r.id}>
            <h3>{r.roomName}</h3>
            <Details data={r} skip={["id", "roomName"]} />
            <div className="row">
              <button className="btn danger" onClick={() => deactivate(r.id)}>Deactivate</button>
            </div>
          </div>
        ))}
      </div>
      <AllBookings />
    </>
  );
}
