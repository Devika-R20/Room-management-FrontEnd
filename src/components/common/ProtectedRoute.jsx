import { useAuth } from "../../context/AuthContext";

// Shows children only for logged-in users (and admins, if adminOnly is set).
export default function ProtectedRoute({ adminOnly = false, fallback = null, children }) {
  const { token, role } = useAuth();
  if (!token) return fallback;
  if (adminOnly && role !== "ADMIN") return <p className="muted">Admins only.</p>;
  return children;
}
