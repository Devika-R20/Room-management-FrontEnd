import { useState } from "react";
import { useAuth } from "../../context/AuthContext";
import ErrorMessage from "../common/ErrorMessage";

export default function LoginForm({ switchToRegister }) {
  const { login } = useAuth();
  const [form, setForm] = useState({ email: "", password: "" });
  const [error, setError] = useState("");

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await login(form.email, form.password);
    } catch (err) {
      setError(err.message);
    }
  };

  return (
    <form className="card auth" onSubmit={handleSubmit}>
      <h2>Welcome back</h2>
      <p className="muted">Sign in to book a room.</p>
      <ErrorMessage message={error} />
      <label>Email</label>
      <input type="email" required value={form.email}
        onChange={(e) => setForm({ ...form, email: e.target.value })} />
      <label>Password</label>
      <input type="password" required value={form.password}
        onChange={(e) => setForm({ ...form, password: e.target.value })} />
      <div className="row"><button className="btn">Sign in</button></div>
      <p className="muted">New here? <a className="link" onClick={switchToRegister}>Create an account</a></p>
    </form>
  );
}
