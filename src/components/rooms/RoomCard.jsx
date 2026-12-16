export default function RoomCard({ room, onBook }) {
  return (
    <div className="card">
      <h3>{room.roomName || room.name}</h3>
      <p className="muted">{room.roomNumber} · capacity {room.capacity}</p>
      <p>{room.details}</p>
      <div className="row">
        <button className="btn" onClick={() => onBook(room)}>Book</button>
      </div>
    </div>
  );
}
