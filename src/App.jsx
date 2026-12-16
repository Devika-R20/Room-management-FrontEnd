import { useState } from "react";
import { useAuth } from "./context/AuthContext";
import Header from "./components/layout/Header";
import Footer from "./components/layout/Footer";
import LoginForm from "./components/auth/LoginForm";
import RegisterForm from "./components/auth/RegisterForm";
import RoomList from "./components/rooms/RoomList";
import MyBookings from "./components/bookings/MyBookings";
import AdminPanel from "./components/admin/AdminPanel";
import ProtectedRoute from "./components/common/ProtectedRoute";

export default function App() {
  const { token } = useAuth();
  const [page, setPage] = useState("rooms");
  const [showRegister, setShowRegister] = useState(false);
  const [notice, setNotice] = useState("");

  const authScreen = showRegister
    ? <RegisterForm switchToLogin={() => setShowRegister(false)} />
    : <LoginForm switchToRegister={() => setShowRegister(true)} />;

  return (
    <>
      <Header page={page} setPage={setPage} />
      <main>
        <ProtectedRoute fallback={authScreen}>
          {page === "rooms" && (
            <RoomList onBooked={() => { setNotice("Booking created."); setPage("bookings"); }} />
          )}
          {page === "bookings" && <MyBookings notice={notice} />}
          {page === "admin" && (
            <ProtectedRoute adminOnly><AdminPanel /></ProtectedRoute>
          )}
        </ProtectedRoute>
      </main>
      <Footer />
    </>
  );
}
