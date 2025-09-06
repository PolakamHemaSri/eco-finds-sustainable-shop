import React, { useState } from "react";
import { auth } from "./firebase";
import { createUserWithEmailAndPassword } from "firebase/auth";
import { Link, useNavigate } from "react-router-dom";

const mapAuthCodeToMessage = (code) => {
  switch (code) {
    case "auth/email-already-in-use":
      return "That email is already in use.";
    case "auth/invalid-email":
      return "Please enter a valid email address.";
    case "auth/weak-password":
      return "Password should be at least 6 characters.";
    default:
      return "Could not sign you up. Please try again.";
  }
};

export default function Signup() {
  const [email, setEmail] = useState("");
  const [pw, setPw] = useState("");
  const [pw2, setPw2] = useState("");
  const [showPw, setShowPw] = useState(false);
  const [error, setError] = useState("");
  const [busy, setBusy] = useState(false);
  const navigate = useNavigate();

  const onSubmit = async (e) => {
    e.preventDefault();
    setError("");
    if (pw !== pw2) {
      setError("Passwords do not match.");
      return;
    }
    setBusy(true);
    try {
      await createUserWithEmailAndPassword(auth, email.trim(), pw);
      navigate("/dashboard", { replace: true });
    } catch (err) {
      setError(mapAuthCodeToMessage(err.code));
    } finally {
      setBusy(false);
    }
  };

  return (
    <div style={styles.wrap}>
      <form onSubmit={onSubmit} style={styles.card}>
        <h2 style={styles.title}>Create account</h2>

        {error && <div style={styles.error}>{error}</div>}

        <label style={styles.label}>Email</label>
        <input
          type="email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          placeholder="you@example.com"
          style={styles.input}
          required
        />

        <label style={styles.label}>Password</label>
        <div style={styles.pwRow}>
          <input
            type={showPw ? "text" : "password"}
            value={pw}
            onChange={(e) => setPw(e.target.value)}
            placeholder="••••••••"
            style={{ ...styles.input, marginBottom: 0 }}
            required
            minLength={6}
          />
          <button
            type="button"
            onClick={() => setShowPw((s) => !s)}
            style={styles.smallBtn}
          >
            {showPw ? "Hide" : "Show"}
          </button>
        </div>

        <label style={styles.label}>Confirm password</label>
        <input
          type={showPw ? "text" : "password"}
          value={pw2}
          onChange={(e) => setPw2(e.target.value)}
          placeholder="••••••••"
          style={styles.input}
          required
          minLength={6}
        />

        <button disabled={busy} type="submit" style={styles.primaryBtn}>
          {busy ? "Creating..." : "Sign up"}
        </button>

        <p style={styles.muted}>
          Already have an account? <Link to="/login">Log in</Link>
        </p>
      </form>
    </div>
  );
}

const styles = {
  wrap: { minHeight: "100vh", display: "grid", placeItems: "center", background: "#f6f7f9" },
  card: { width: 360, background: "#fff", padding: 24, borderRadius: 12, boxShadow: "0 8px 30px rgba(0,0,0,.08)" },
  title: { margin: "0 0 16px" },
  label: { fontSize: 12, color: "#444", marginTop: 12, marginBottom: 6, display: "block" },
  input: { width: "100%", padding: "10px 12px", border: "1px solid #dcdfe5", borderRadius: 8, outline: "none" },
  pwRow: { display: "flex", gap: 8, alignItems: "center", marginBottom: 12 },
  smallBtn: { padding: "8px 10px", borderRadius: 8, border: "1px solid #dcdfe5", background: "#fff", cursor: "pointer" },
  primaryBtn: { marginTop: 16, width: "100%", padding: "10px 12px", border: "none", borderRadius: 8, background: "#16a34a", color: "#fff", cursor: "pointer" },
  error: { background: "#fee2e2", color: "#991b1b", padding: 10, borderRadius: 8, marginBottom: 8, fontSize: 14 },
  muted: { color: "#666", fontSize: 14, marginTop: 12 }
};
