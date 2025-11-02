import React, { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { Download, PlusCircle, Trash2, Copy } from "lucide-react";

/*
Props:
  onSave(sessionObj) - saves session to history
  loadedSession - optional session to load values from
*/

function calcHandshakes(n) {
  return Math.floor((n * (n - 1)) / 2);
}

export default function HandshakeCalculator({ onSave, loadedSession, setSession }) {
  const [students, setStudents] = useState(15);
  const [sessionName, setSessionName] = useState("");
  const [namesMode, setNamesMode] = useState(false);
  const [names, setNames] = useState([]);

  useEffect(() => {
    if (loadedSession) {
      setStudents(loadedSession.students || 15);
      setSessionName(loadedSession.name || "");
      setNames(loadedSession.names || []);
    }
  }, [loadedSession]);

  const total = calcHandshakes(Number(students || 0));

  const save = () => {
    const sess = {
      name: sessionName || `Session ${new Date().toLocaleString()}`,
      students: Number(students) || 0,
      total,
      names,
      createdAt: new Date().toISOString(),
    };
    onSave(sess);
  };

  const exportCSV = () => {
    const rows = [
      ["Session Name", sessionName || "Unnamed"],
      ["Students", students],
      ["Total Handshakes", total],
      [],
    ];
    if (names.length) {
      rows.push(["Names"]);
      names.forEach((n) => rows.push([n]));
    }
    const csv = rows.map((r) => r.join(",")).join("\n");
    const blob = new Blob([csv], { type: "text/csv" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `${(sessionName || "handshake-session").replace(/\s+/g, "_")}.csv`;
    a.click();
    URL.revokeObjectURL(url);
  };

  const copySummary = async () => {
    const txt = `Session: ${sessionName || "Unnamed"}\nStudents: ${students}\nTotal handshakes: ${total}`;
    try {
      await navigator.clipboard.writeText(txt);
      alert("Copied summary to clipboard!");
    } catch (e) {
      alert("Clipboard copy failed.");
    }
  };

  const randomNames = () => {
    const n = Math.min(100, Math.max(1, Number(students) || 1));
    const sample = Array.from({ length: n }, (_, i) => `Student ${i + 1}`);
    setNames(sample);
  };

  const pairList = () => {
    // only if small n
    const n = Number(students) || 0;
    if (n > 20) return ["Too many pairs to list (n>20)"];
    const out = [];
    for (let i = 1; i <= n; i++) {
      for (let j = i + 1; j <= n; j++) {
        out.push(`S${i} ↔ S${j}`);
      }
    }
    return out;
  };

  return (
    <motion.div
      className="card"
      initial={{ opacity: 0, y: 8 }}
      animate={{ opacity: 1, y: 0 }}
    >
      <div className="card-head">
        <h2>Handshake Calculator</h2>
        <p className="muted">Handshaking lemma: n × (n − 1) / 2</p>
      </div>

      <div className="field">
        <label>Session name</label>
        <input
          value={sessionName}
          onChange={(e) => setSessionName(e.target.value)}
          placeholder="My class session"
        />
      </div>

      <div className="field two">
        <div>
          <label>Number of students</label>
          <input
            type="number"
            min="0"
            value={students}
            onChange={(e) => setStudents(e.target.value)}
          />
        </div>

        <div>
          <label>Options</label>
          <div className="options">
            <button onClick={() => setNamesMode((s) => !s)} className="btn-ghost">
              {namesMode ? "Hide Names" : "Add Names"}
            </button>
            <button onClick={randomNames} className="btn-ghost">
              Generate names
            </button>
          </div>
        </div>
      </div>

      {namesMode && (
        <div className="field">
          <label>Student names (one per line)</label>
          <textarea
            rows="4"
            value={names.join("\n")}
            onChange={(e) => setNames(e.target.value.split("\n").map((s) => s.trim()).filter(Boolean))}
          />
        </div>
      )}

      <div className="result-strip">
        <div>
          <div className="muted small">Total handshakes</div>
          <div className="big">{total}</div>
        </div>

        <div className="action-row">
          <button className="btn" onClick={save}><PlusCircle size={16} /> Save session</button>
          <button className="btn" onClick={exportCSV}><Download size={16} /> Export CSV</button>
          <button className="btn-ghost" onClick={copySummary}><Copy size={14} /> Copy</button>
        </div>
      </div>

      <div className="pairs">
        <label>Pair listing (small n)</label>
        <div className="pair-list">
          {pairList().map((p, i) => (
            <div key={i} className="pair">{p}</div>
          ))}
        </div>
      </div>
    </motion.div>
  );
}
