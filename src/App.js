import React, { useState, useEffect } from "react";
import HandshakeCalculator from "./components/HandshakeCalculator";
import HistoryPanel from "./components/HistoryPanel";
import AnalysisPanel from "./components/AnalysisPanel";
import Visualization from "./components/Visualization";
import { motion, AnimatePresence } from "framer-motion";
import { Sun, Moon } from "lucide-react";



export default function App() {
  const [dark, setDark] = useState(false);
  const [session, setSession] = useState(null);
  const [history, setHistory] = useState([]);

  useEffect(() => {
    const saved = JSON.parse(localStorage.getItem("hs_history") || "[]");
    setHistory(saved);
  }, []);

  useEffect(() => {
    localStorage.setItem("hs_history", JSON.stringify(history));
  }, [history]);

  const saveSession = (sess) => {
    const next = [{ id: Date.now(), ...sess }, ...history].slice(0, 50); // cap 50
    setHistory(next);
    setSession(next[0]);
  };

  const loadSession = (id) => {
    const found = history.find((h) => h.id === id);
    if (found) setSession(found);
  };

  const deleteSession = (id) => {
    setHistory(history.filter((h) => h.id !== id));
    if (session?.id === id) setSession(null);
  };

  return (
    <div className={dark ? "app dark" : "app"}>
      <motion.header
        initial={{ y: -30, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        className="topbar"
      >
        <div className="title">
          <h1>🤝 Handshake Dashboard</h1>
          <p className="muted">Interactive analytics & session history</p>
        </div>

        <div className="top-actions">
          <button
            className="icon-btn"
            onClick={() => setDark((s) => !s)}
            aria-label="Toggle theme"
          >
            {dark ? <Sun size={18} /> : <Moon size={18} />}
          </button>
        </div>
      </motion.header>

      <main className="container">
        <section className="left-col">
          <HandshakeCalculator
            onSave={saveSession}
            loadedSession={session}
            setSession={setSession}
          />

          <AnimatePresence mode="wait">
            <motion.div
              key={session ? session.id : "no-session"}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -6 }}
            >
              <AnalysisPanel session={session} />
            </motion.div>
          </AnimatePresence>
        </section>

        <aside className="right-col">
          <Visualization session={session} />

          <HistoryPanel
            history={history}
            onLoad={loadSession}
            onDelete={deleteSession}
          />
        </aside>
      </main>

      <footer className="footer muted">
        Built with ❤️ — features: sessions, CSV export, SVG visualization, analysis.
      </footer>
    </div>
  );
}
