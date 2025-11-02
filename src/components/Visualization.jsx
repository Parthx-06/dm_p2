import React from "react";
import { motion } from "framer-motion";

/*
Simple SVG node-graph:
- places n nodes on a circle
- renders lines for handshake pairs
- limits rendering if n > 60 (too heavy)
*/

function coords(i, n, size = 220) {
  const cx = size / 2;
  const cy = size / 2;
  const r = size / 2 - 30;
  const theta = (i / n) * Math.PI * 2 - Math.PI / 2;
  return [cx + r * Math.cos(theta), cy + r * Math.sin(theta)];
}

export default function Visualization({ session }) {
  const n = session?.students || 0;
  const total = session?.total || 0;
  const maxRender = 60;
  const renderNodes = Math.min(n, maxRender);

  if (!session) {
    return (
      <div className="card small">
        <div className="card-head"><h3>Visualization</h3></div>
        <div className="muted">No data to visualize. Save a session to see the network.</div>
      </div>
    );
  }

  return (
    <div className="card small">
      <div className="card-head">
        <h3>Visualization</h3>
        <p className="muted small">{n} students • {total} handshakes</p>
      </div>

      {n > maxRender && (
        <div className="muted small" style={{ marginBottom: 8 }}>
          Too many students to draw ({n}). Previewing first {maxRender}.
        </div>
      )}

      <svg viewBox="0 0 220 220" width="100%" height="220" className="viz">
        <g>
          {/* lines */}
          {renderNodes <= 60 &&
            Array.from({ length: renderNodes }).flatMap((_, i) =>
              Array.from({ length: renderNodes - i - 1 }).map((__, k) => {
                const j = i + k + 1;
                const [x1, y1] = coords(i, renderNodes);
                const [x2, y2] = coords(j, renderNodes);
                return (
                  <motion.line
                    key={`line-${i}-${j}`}
                    x1={x1}
                    y1={y1}
                    x2={x2}
                    y2={y2}
                    stroke="rgba(60,120,200,0.12)"
                    strokeWidth="1"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ duration: 0.8, delay: (i + j) * 0.002 }}
                  />
                );
              })
            )}

          {/* nodes */}
          {Array.from({ length: renderNodes }).map((_, i) => {
            const [x, y] = coords(i, renderNodes);
            return (
              <motion.circle
                key={`n-${i}`}
                cx={x}
                cy={y}
                r={4.5}
                fill="#2B6CB0"
                initial={{ scale: 0 }}
                animate={{ scale: 1 }}
                transition={{ type: "spring", stiffness: 200, damping: 18, delay: i * 0.02 }}
              />
            );
          })}
        </g>
      </svg>
    </div>
  );
}
