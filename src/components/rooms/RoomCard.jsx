import { useAuth } from "../../context/AuthContext";

export default function RoomCard({ room, onBook }) {
  const { role } = useAuth();
  return (
    <div className="card room">
      <div className="room-top">
        <div className="room-ico">🚪</div>
        <span className="badge badge-blue">👥 {room.capacity}</span>
      </div>
      <h3>{room.roomName || room.name}</h3>
      <p className="muted">{room.roomNumber}</p>
      <p className="details">{room.details || "No description."}</p>
      <div className="row">
        {role === "ADMIN"
          ? <span className="muted">Admins manage rooms; log in as a user to book.</span>
          : <button className="btn" onClick={() => onBook(room)}>Book this room</button>}
      </div>
    </div>
  );
}
