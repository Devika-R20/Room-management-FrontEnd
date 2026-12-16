import { useState } from "react";
import { api } from "../../api/client";
import { useAuth } from "../../context/AuthContext";
import ErrorMessage from "../common/ErrorMessage";

const empty = { roomName: "", roomNumber: "", capacity: "", details: "" };

export default function RoomForm({ onCreated }) {
  const { token } = useAuth();
  const [form, setForm] = useState(empty);
  const [error, setError] = useState("");
  const set = (key) => (e) => setForm({ ...form, [key]: e.target.value });

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await api("/api/admin/rooms", {
        method: "POST",
        token,
        body: { ...form, capacity: Number(form.capacity) },
      });
      setForm(empty);
      setError("");
      onCreated();
    } catch (err) {
      setError(err.message);
    }
  };

  return (
    <form className="card" onSubmit={handleSubmit}>
      <h3>Create a room</h3>
      <ErrorMessage message={error} />
      <label>Room name</label>
      <input required value={form.roomName} onChange={set("roomName")} />
      <label>Room number</label>
      <input required value={form.roomNumber} onChange={set("roomNumber")} />
      <label>Capacity</label>
      <input type="number" min="1" required value={form.capacity} onChange={set("capacity")} />
      <label>Details</label>
      <textarea rows="2" value={form.details} onChange={set("details")} />
      <div className="row"><button className="btn">Create room</button></div>
    </form>
  );
}
