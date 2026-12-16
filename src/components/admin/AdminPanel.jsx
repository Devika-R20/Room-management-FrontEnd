import { useEffect, useState } from "react";
import { api } from "../../api/client";
import { useAuth } from "../../context/AuthContext";
import ErrorMessage from "../common/ErrorMessage";
import RoomForm from "./RoomForm";
import AllBookings from "./AllBookings";

export default function AdminPanel() {
  const { token } = useAuth();
  const [tab, setTab] = useState("rooms");
  const [rooms, setRooms] = useState([]);
  const [error, setError] = useState("");

  const load = () =>
    api("/api/admin/rooms", { token }).then(setRooms).catch((e) => setError(e.message));

  useEffect(() => { load(); }, [token]);

  const deactivate = async (id) => {
    if (!window.confirm("Deactivate this room? Users will no longer see it.")) return;
    try {
      await api(`/api/admin/rooms/${id}`, { method: "DELETE", token });
      await load();
    } catch (e) {
      setError(e.message);
    }
  };

  return (
    <>
      <div className="page-head"><h2>Admin</h2></div>
      <div className="tabs">
        <button className={tab === "rooms" ? "on" : ""} onClick={() => setTab("rooms")}>
          Rooms <span className="count">{rooms.length}</span>
        </button>
        <button className={tab === "bookings" ? "on" : ""} onClick={() => setTab("bookings")}>
          All bookings
        </button>
      </div>

      {tab === "rooms" && (
        <>
          <RoomForm onCreated={load} />
          <h3 className="spaced">All rooms</h3>
          <ErrorMessage message={error} />
          <div className="grid">
            {rooms.map((r) => (
              <div className={`card room ${r.active ? "" : "is-cancelled"}`} key={r.id}>
                <div className="room-top">
                  <div className="room-ico">🚪</div>
                  <span className={`badge ${r.active ? "badge-green" : "badge-red"}`}>
                    {r.active ? "Active" : "Inactive"}
                  </span>
                </div>
                <h3>{r.roomName}</h3>
                <p className="muted">{r.roomNumber} · capacity {r.capacity}</p>
                <p className="details">{r.details || "No description."}</p>
                {r.active && (
                  <div className="row">
                    <button className="btn danger" onClick={() => deactivate(r.id)}>Deactivate</button>
                  </div>
                )}
              </div>
            ))}
          </div>
        </>
      )}

      {tab === "bookings" && <AllBookings />}
    </>
  );
}
