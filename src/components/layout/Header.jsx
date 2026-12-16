import { useAuth } from "../../context/AuthContext";

export default function Header({ page, setPage }) {
  const { token, role, logout } = useAuth();
  const tabs = [
    ["rooms", "Rooms"],
    ["bookings", "My bookings"],
    ...(role === "ADMIN" ? [["admin", "Admin"]] : []),
  ];

  return (
    <header>
      <h1>Room Booking</h1>
      {token && (
        <nav>
          {tabs.map(([key, label]) => (
            <button key={key} className={page === key ? "on" : ""} onClick={() => setPage(key)}>
              {label}
            </button>
          ))}
          <button onClick={logout}>Log out</button>
        </nav>
      )}
    </header>
  );
}
