import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { Moon, Sun, Users } from "lucide-react";

export default function HandshakeDashboard() {
  const [students, setStudents] = useState(15);
  const [handshakes, setHandshakes] = useState(0);
  const [darkMode, setDarkMode] = useState(false);

  useEffect(() => {
    setHandshakes((students * (students - 1)) / 2);
  }, [students]);

  const containerVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.8 } },
  };

  return (
    <div
      className={`min-h-screen ${
        darkMode ? "bg-slate-900 text-white" : "bg-gradient-to-br from-white to-blue-50 text-slate-800"
      } transition-all duration-500`}
    >
      {/* HEADER */}
      <motion.header
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        className="flex justify-between items-center p-6"
      >
        <h1 className="text-3xl font-bold bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
          🤝 Handshake Dashboard
        </h1>
        <button
          onClick={() => setDarkMode(!darkMode)}
          className="p-3 rounded-full bg-slate-200 dark:bg-slate-800 hover:scale-105 transition"
        >
          {darkMode ? <Sun size={22} /> : <Moon size={22} />}
        </button>
      </motion.header>

      {/* MAIN */}
      <main className="max-w-5xl mx-auto p-6 grid md:grid-cols-2 gap-10">
        {/* Input Card */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate="visible"
          className="backdrop-blur-md bg-white/60 dark:bg-slate-800/60 rounded-2xl shadow-xl p-8"
        >
          <label htmlFor="students" className="block text-lg font-semibold mb-3">
            Number of Students
          </label>
          <input
            id="students"
            type="number"
            value={students}
            min={2}
            onChange={(e) => setStudents(Number(e.target.value))}
            className="w-full p-3 rounded-xl border border-slate-300 dark:border-slate-600 bg-transparent text-lg outline-none focus:ring-2 focus:ring-blue-500"
          />

          <div className="mt-5 space-y-2">
            <p className="text-sm text-slate-600 dark:text-slate-400">
              Formula: <code>n × (n − 1) / 2</code>
            </p>
            <p className="text-sm text-slate-600 dark:text-slate-400">
              For n = {students}, total handshakes = {students} × {students - 1} / 2
            </p>
          </div>
        </motion.div>

        {/* Result Card */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate="visible"
          className="backdrop-blur-md bg-white/60 dark:bg-slate-800/60 rounded-2xl shadow-xl p-8 text-center"
        >
          <Users className="mx-auto mb-4 text-blue-600 dark:text-blue-400 w-12 h-12" />
          <h2 className="text-2xl font-semibold mb-2">Total Handshakes</h2>
          <motion.p
            key={handshakes}
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            transition={{ type: "spring", stiffness: 100 }}
            className="text-5xl font-bold text-blue-600 dark:text-blue-400"
          >
            {handshakes}
          </motion.p>

          <div className="mt-6">
            <button
              onClick={() => setStudents(15)}
              className="px-6 py-3 bg-gradient-to-r from-blue-600 to-purple-600 rounded-xl text-white font-semibold hover:opacity-90 transition"
            >
              Reset
            </button>
          </div>
        </motion.div>
      </main>

      {/* FOOTER */}
      <footer className="text-center text-sm text-slate-500 dark:text-slate-400 py-6">
        Built with 💙 by Parth Bhalerao | Inspired by Apple Design | 2025
      </footer>
    </div>
  );
}
