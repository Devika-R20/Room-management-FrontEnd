import { useState } from "react";
import { useAuth } from "../../context/AuthContext";
import ErrorMessage from "../common/ErrorMessage";

export default function RegisterForm({ switchToLogin }) {
  const { register } = useAuth();
  const [form, setForm] = useState({ name: "", email: "", password: "" });
  const [error, setError] = useState("");

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await register(form.name, form.email, form.password);
    } catch (err) {
      setError(err.message);
    }
  };

  return (
    <form className="card auth" onSubmit={handleSubmit}>
      <h2>Create account</h2>
      <p className="muted">Register to start booking rooms.</p>
      <ErrorMessage message={error} />
      <label>Name</label>
      <input required value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} />
      <label>Email</label>
      <input type="email" required value={form.email}
        onChange={(e) => setForm({ ...form, email: e.target.value })} />
      <label>Password</label>
      <input type="password" required value={form.password}
        onChange={(e) => setForm({ ...form, password: e.target.value })} />
      <div className="row"><button className="btn">Register</button></div>
      <p className="muted">Already registered? <a className="link" onClick={switchToLogin}>Sign in</a></p>
    </form>
  );
}
