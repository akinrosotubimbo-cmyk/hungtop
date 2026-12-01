
import { useEffect, useState } from "react";
import {
  signInWithEmailAndPassword,
  signOut,
  onAuthStateChanged
} from "firebase/auth";

import {
  collection,
  onSnapshot,
  query,
  orderBy
} from "firebase/firestore";

import {
  LockKeyhole,
  LogOut,
  Search,
  Activity,
  Users,
  ShieldCheck
} from "lucide-react";

import { auth, db } from "../firebase/config";
import "./AdminPage.css";

export default function AdminPage() {
  const [user, setUser] = useState(null);
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [events, setEvents] = useState([]);
  const [search, setSearch] = useState("");

  useEffect(() => {
    return onAuthStateChanged(auth, setUser);
  }, []);

  useEffect(() => {
    if (!user) {
      setEvents([]);
      return;
    }

    const eventsQuery = query(
      collection(db, "demoLoginEvents"),
      orderBy("createdAt", "desc")
    );

    return onSnapshot(
      eventsQuery,
      (snapshot) => {
        setEvents(
          snapshot.docs.map((doc) => ({
            id: doc.id,
            ...doc.data()
          }))
        );
        setError("");
      },
      (err) => {
        console.error(err);
        setError("Unable to load activity records.");
      }
    );
  }, [user]);

  const handleLogin = async (e) => {
    e.preventDefault();
    setError("");

    try {
      await signInWithEmailAndPassword(auth, email, password);
    } catch {
      setError("Invalid administrator credentials.");
    }
  };

  const handleLogout = async () => {
    await signOut(auth);
  };

  const filteredEvents = events.filter((event) => {
    const searchTerm = search.toLowerCase();

    return (
      (event.email || "").toLowerCase().includes(searchTerm) ||
      (event.bio || "").toLowerCase().includes(searchTerm)
    );
  });

  if (!user) {
    return (
      <main className="admin-login">
        <form className="admin-login-card" onSubmit={handleLogin}>
          <LockKeyhole size={38} />

          <h1>Administrator</h1>
          <p>Sign in to access your private dashboard.</p>

          <input
            type="email"
            placeholder="Administrator email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
          />

          <input
            type="password"
            placeholder="Administrator password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            required
          />

          {error && <p className="admin-error">{error}</p>}

          <button type="submit">Sign in</button>
        </form>
      </main>
    );
  }

  return (
    <main className="admin-dashboard">
      <header className="admin-header">
        <div>
          <h1>Admin Dashboard</h1>
          <p>Demonstration activity monitoring</p>
        </div>

        <button onClick={handleLogout} className="logout-button">
          <LogOut size={18} />
          Logout
        </button>
      </header>

      <section className="admin-stats">
        <article className="admin-stat">
          <Activity />
          <span>Total submissions</span>
          <strong>{events.length}</strong>
        </article>

        <article className="admin-stat">
          <Users />
          <span>Unique test emails</span>
          <strong>
            {new Set(events.map((event) => event.email)).size}
          </strong>
        </article>

        <article className="admin-stat">
          <ShieldCheck />
          <span>Submissions with bio</span>
          <strong>
            {events.filter((event) => event.bio?.trim()).length}
          </strong>
        </article>
      </section>

      <section className="admin-activity">
        <div className="activity-heading">
          <div>
            <h2>Recent activity</h2>
            <p>Live demonstration submissions</p>
          </div>

          <div className="admin-search">
            <Search size={18} />
            <input
              placeholder="Search email or bio..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />
          </div>
        </div>

        {error && <p className="admin-error">{error}</p>}

        <div className="admin-table-wrapper">
          <table>
            <thead>
              <tr>
                <th>Email</th>
                <th>Bio</th>
                <th>Event</th>
                <th>Date</th>
              </tr>
            </thead>

            <tbody>
              {filteredEvents.map((event) => (
                <tr key={event.id}>
                  <td>{event.email || "N/A"}</td>
                  <td>{event.bio || "No bio provided"}</td>
                  <td>{event.status || "Recorded"}</td>
                  <td>
                    {event.createdAt?.toDate
                      ? event.createdAt.toDate().toLocaleString()
                      : "Pending"}
                  </td>
                </tr>
              ))}

              {filteredEvents.length === 0 && (
                <tr>
                  <td colSpan="4">No activity records found.</td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </section>
    </main>
  );
}
