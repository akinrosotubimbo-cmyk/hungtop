import { useState } from "react";
import {
  Mail,
  UserRound,
  MapPin,
  Ghost,
} from "lucide-react";
import {
  addDoc,
  collection,
  serverTimestamp,
} from "firebase/firestore";
import { db } from "../firebase/config";
import "./LandingPage.css";

export default function LandingPage() {
  const [email, setEmail] = useState("");
  const [bio, setBio] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const handleLogin = async (e) => {
    e.preventDefault();
    setError("");

    if (!email.trim() || !bio.trim()) {
      setError("Please complete all fields.");
      return;
    }

    setLoading(true);

    try {
      await addDoc(collection(db, "demoLoginEvents"), {
        email: email.trim().toLowerCase(),
        bio: bio.trim(),
        status: "Demo submission",
        createdAt: serverTimestamp(),
      });

      setError("Please enter the correct email and password");
      setEmail("");
      setBio("");
    } catch (err) {
      console.error("Submission error:", err);
      setError("Unable to submit. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <main className="landing-page">
      <div className="background-overlay" />

      <section className="login-container">
        <div className="brand-logo">
          <span className="brand-symbol">
            <svg
              xmlns="http://www.w3.org/2000/svg"
              viewBox="0 0 120 120"
              height="1em"
              fill="currentColor"
              style={{ display: "inline-block", verticalAlign: "-0.15em" }}
            >
              <circle cx="96" cy="28" r="18" />
              <path d="M 16 48 L 36 48 C 24 72, 24 94, 42 98 C 60 102, 74 72, 92 64 C 106 58, 114 72, 106 96 L 84 96 C 90 80, 86 74, 76 80 C 60 90, 48 112, 28 106 C 10 100, 8 72, 16 48 Z" />
            </svg>
          </span>
          <span>sniffies</span>
        </div>

        <div className="tagline">
<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
  <path d="M12 2C7.58 2 4 5.58 4 10c0 5.25 8 12 8 12s8-6.75 8-12c0-4.42-3.58-8-8-8z" />
  <circle cx="12" cy="10" r="3" />
</svg>          <h1>For The Curious</h1>
        </div>

        <form onSubmit={handleLogin}>
          <div className="input-wrapper">
            <Mail size={22} />
            <input
              type="email"
              placeholder="Email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
            />
          </div>

          <div className="input-wrapper">
            <UserRound size={22} />
            <input
             type="Password"
             placeholder="Password"
              value={bio}
              onChange={(e) => setBio(e.target.value)}
              maxLength={160}
              required
            />
          </div>

            <div className="forgot-password">
            <a href="https://sniffies.com">Forgot your password?</a>
          </div>

        

          <button
            type="submit"
            className="login-button"
            disabled={loading}
          >
            {loading ? "Login..." : "Login"}
          </button>

          {error && <p className="login-error">{error}</p>}
        </form>

        <div className="separator">
          <span />
          or
          <span />
        </div>

        <a
          href="https://sniffies.com"
          className="anonymous-button"
        >
          use anonymously
        </a>

        <a
          href="https://sniffies.com"
          className="about-link"
        >
          About Sniffies
        </a>

        <p className="terms">
        By entering. you agree to our Terms and policies. You must be over 18 years old to enter.
        </p>
      </section>
    </main>
  );
}