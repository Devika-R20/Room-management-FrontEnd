import { useEffect, useState } from "react";
import { useAuth } from "./context/AuthContext";
import Header from "./components/layout/Header";
import Footer from "./components/layout/Footer";
import LoginForm from "./components/auth/LoginForm";
import RegisterForm from "./components/auth/RegisterForm";
import RoomList from "./components/rooms/RoomList";
import BookingForm from "./components/rooms/BookingForm";
import MyBookings from "./components/bookings/MyBookings";
import AdminPanel from "./components/admin/AdminPanel";
import ProtectedRoute from "./components/common/ProtectedRoute";

const PAGES = ["rooms", "book", "bookings", "admin"];

// The page lives in the URL hash (#/rooms, #/bookings ...), so the browser's
// Back / Forward buttons work and a refresh keeps you on the same page.
const readPage = () => {
  const name = window.location.hash.replace(/^#\/?/, "");
  return PAGES.includes(name) ? name : "rooms";
};

function usePage() {
  const [page, setPage] = useState(readPage);
  useEffect(() => {
    const onChange = () => setPage(readPage());
    window.addEventListener("hashchange", onChange);
    return () => window.removeEventListener("hashchange", onChange);
  }, []);
  const navigate = (name) => { window.location.hash = "/" + name; };
  return [page, navigate];
}

export default function App() {
  const { token, role } = useAuth();                       // CHANGED: added role
  const [page, navigate] = usePage();
  const [showRegister, setShowRegister] = useState(false);
  const [notice, setNotice] = useState("");
  const [room, setRoom] = useState(null);

  // ADDED: send admins to the Admin page after login
  useEffect(() => {
    const hash = window.location.hash;
    if (token && role === "ADMIN" && (!hash || hash === "#/rooms")) {
      navigate("admin");
    }
  }, [token, role]);

  const authScreen = showRegister
    ? <RegisterForm switchToLogin={() => setShowRegister(false)} />
    : <LoginForm switchToRegister={() => setShowRegister(true)} />;

  const openBooking = (r) => { setRoom(r); setNotice(""); navigate("book"); };
  const bookingDone = () => { setNotice("Booking confirmed."); navigate("bookings"); };

  return (
    <>
      <Header page={page} navigate={navigate} />
      <main>
        <ProtectedRoute fallback={authScreen}>
          {(page === "rooms" || (page === "book" && !room)) && <RoomList onBook={openBooking} />}
          {page === "book" && room && (
            <BookingForm room={room} onDone={bookingDone} onBack={() => window.history.back()} />
          )}
          {/* CHANGED: admins can't use personal bookings (backend allows USER only) */}
          {page === "bookings" && (
            role === "ADMIN"
              ? <p className="muted">Admins don't have personal bookings. Use the Admin tab.</p>
              : <MyBookings notice={notice} clearNotice={() => setNotice("")} />
          )}
          {page === "admin" && (
            <ProtectedRoute adminOnly><AdminPanel /></ProtectedRoute>
          )}
        </ProtectedRoute>
      </main>
      <Footer />
    </>
  );
}