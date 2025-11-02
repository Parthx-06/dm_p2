import React from "react";
import { motion } from "framer-motion";

/*
session props:
  { id, name, students, total, names, createdAt }
*/

export default function AnalysisPanel({ session }) {
  if (!session) {
    return (
      <div className="card">
        <div className="card-head">
          <h3>Analysis</h3>
          <p className="muted">Save a session to see analysis</p>
        </div>
        <div className="muted">No session selected.</div>
      </div>
    );
  }

  const { students = 0, total = 0 } = session;
  const avgHandshakesPerStudent = students ? (total * 2) / students : 0; // trivial check
  const maxPairs = students ? students - 1 : 0;
  const saturation = students ? ((total / (students * (students - 1) / 2)) * 100) : 0;

  return (
    <motion.div className="card" initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
      <div className="card-head">
        <h3>Analysis — {session.name}</h3>
        <p className="muted small">{new Date(session.createdAt).toLocaleString()}</p>
      </div>

      <div className="analysis-grid">
        <div className="stat">
          <div className="muted">Students</div>
          <div className="big">{students}</div>
        </div>

        <div className="stat">
          <div className="muted">Handshakes</div>
          <div className="big">{total}</div>
        </div>

        <div className="stat">
          <div className="muted">Avg handshake / student</div>
          <div className="big">{avgHandshakesPerStudent.toFixed(2)}</div>
        </div>

        <div className="stat">
          <div className="muted">Maximum possible per student</div>
          <div className="big">{maxPairs}</div>
        </div>
      </div>

      <div className="muted small" style={{ marginTop: 12 }}>
        Graph saturation: {saturation.toFixed(1)}%
      </div>
    </motion.div>
  );
}
