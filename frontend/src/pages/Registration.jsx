
import { useState } from "react";

function Registration({ onRegister, onLogin }) {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [error, setError] = useState("");

  function handleSubmit(e) {
    e.preventDefault();

    if (!name.trim() || !email.trim() || !password || !confirmPassword) {
      setError("Please fill in all fields.");
      return;
    }

    if (password.length < 6) {
      setError("Password must contain at least 6 characters.");
      return;
    }

    if (password !== confirmPassword) {
      setError("Passwords do not match.");
      return;
    }

    const user = { name: name.trim(), email };
    localStorage.setItem("registeredUser", JSON.stringify(user));
    onRegister(user);
  }

  return (
    <div className="auth-page">
      <form className="auth-card" onSubmit={handleSubmit}>
        <h1>Create account</h1>
        <p>Join the conversation.</p>

        <label>Full name</label>
        <input required value={name} onChange={(e) => setName(e.target.value)} placeholder="Your name" />

        <label>Email</label>
        <input required type="email" value={email} onChange={(e) => setEmail(e.target.value)} placeholder="Your email" />

        <label>Password</label>
        <input required type="password" value={password} onChange={(e) => setPassword(e.target.value)} placeholder="At least 6 characters" />

        <label>Confirm password</label>
        <input required type="password" value={confirmPassword} onChange={(e) => setConfirmPassword(e.target.value)} placeholder="Enter password again" />
        {error && <p className="form-error">{error}</p>}

        <button type="submit">Create account</button>

        <p className="auth-switch">
          Already registered? <span onClick={onLogin}>Login</span>
        </p>
      </form>
    </div>
  );
}

export default Registration;
