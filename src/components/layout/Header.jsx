import { useAuth } from "../../context/AuthContext";

export default function Header({ page, navigate }) {
  const { token, role, email, logout } = useAuth();
  const isAdmin = role === "ADMIN";
  const active = page === "book" ? "rooms" : page;

  // Admins: Admin + Rooms (no "My bookings", the backend only allows USER there).
  // Users: Rooms + My bookings.
  const tabs = isAdmin
    ? [["admin", "Admin"], ["rooms", "Rooms"]]
    : [["rooms", "Rooms"], ["bookings", "My bookings"]];

  const handleLogout = () => { logout(); window.location.hash = "/rooms"; };

  return (
    <header>
      <a className="brand" onClick={() => navigate(isAdmin ? "admin" : "rooms")}>
        <span className="logo">🏢</span> Room Booking
      </a>
      {token && (
        <>
          <nav>
            {tabs.map(([key, label]) => (
              <button key={key} className={active === key ? "on" : ""} onClick={() => navigate(key)}>
                {label}
              </button>
            ))}
          </nav>
          <div className="user">
            {email && <span className="user-name">{email}</span>}
            {role && <span className="pill">{role}</span>}
            <button className="logout" onClick={handleLogout}>Log out</button>
          </div>
        </>
      )}
    </header>
  );
}