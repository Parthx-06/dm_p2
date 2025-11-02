import React from "react";
import { motion } from "framer-motion";
import { Trash2, UploadCloud, Clock } from "lucide-react";

export default function HistoryPanel({ history = [], onLoad, onDelete }) {
  return (
    <motion.div
      className="card small"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
    >
      <div className="card-head">
        <h3>History</h3>
        <p className="muted">Saved sessions (local)</p>
      </div>

      <div className="history-list">
        {history.length === 0 && <div className="muted">No saved sessions yet.</div>}

        {history.map((h) => (
          <motion.div
            layout
            key={h.id}
            className="history-item"
            whileHover={{ scale: 1.01 }}
          >
            <div>
              <div className="history-name">{h.name}</div>
              <div className="muted small">
                {h.students} students • {h.total} handshakes • {new Date(h.createdAt).toLocaleString()}
              </div>
            </div>

            <div className="history-actions">
              <button className="btn-ghost" onClick={() => onLoad(h.id)} title="Load session">
                <UploadCloud size={16} />
              </button>
              <button className="btn-ghost danger" onClick={() => onDelete(h.id)} title="Delete">
                <Trash2 size={16} />
              </button>
            </div>
          </motion.div>
        ))}
      </div>
    </motion.div>
  );
}
