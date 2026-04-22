"use client";

import { motion } from "framer-motion";

export default function Footer() {
  return (
    <footer className="border-t border-border px-6 md:px-16 lg:px-24 py-10">
      <div className="flex flex-col md:flex-row items-center justify-between gap-4">
        <span className="font-display text-lg font-bold text-paper">
          F<span className="text-gold">.</span>
        </span>
        <p className="font-mono text-xs text-muted text-center">
          Designed & Built by{" "}
          <span className="text-gold">Fathir</span> — {new Date().getFullYear()}
        </p>
        <motion.button
          onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
          whileHover={{ y: -2 }}
          className="font-mono text-xs text-muted hover:text-gold transition-colors border border-border px-4 py-2 hover:border-gold"
        >
          Back to top ↑
        </motion.button>
      </div>
    </footer>
  );
}
