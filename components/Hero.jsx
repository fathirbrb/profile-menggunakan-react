"use client";

import { motion } from "framer-motion";
import { ArrowDown } from "lucide-react";
import { useEffect, useState } from "react";

const roles = ["Information Systems", "Junior Developer", "Vibe Coder",];

export default function Hero() {
  const [roleIdx, setRoleIdx] = useState(0);
  const [displayed, setDisplayed] = useState("");
  const [typing, setTyping] = useState(true);

  useEffect(() => {
    const target = roles[roleIdx];
    let i = typing ? displayed.length : displayed.length - 1;

    if (typing && displayed.length === target.length) {
      const t = setTimeout(() => setTyping(false), 2000);
      return () => clearTimeout(t);
    }
    if (!typing && displayed.length === 0) {
      setRoleIdx((prev) => (prev + 1) % roles.length);
      setTyping(true);
      return;
    }

    const t = setTimeout(
      () => {
        setDisplayed(typing ? target.slice(0, i + 1) : target.slice(0, i));
      },
      typing ? 60 : 35
    );
    return () => clearTimeout(t);
  }, [displayed, typing, roleIdx]);

  return (
    <section className="relative min-h-screen flex flex-col justify-center px-6 md:px-16 lg:px-24 pt-24 overflow-hidden">
      {/* Background grid */}
      <div
        className="absolute inset-0 opacity-[0.035]"
        style={{
          backgroundImage:
            "linear-gradient(#c9a84c 1px, transparent 1px), linear-gradient(90deg, #c9a84c 1px, transparent 1px)",
          backgroundSize: "60px 60px",
        }}
      />

      {/* Glow */}
      <div className="absolute top-1/3 left-1/4 w-96 h-96 rounded-full bg-gold/5 blur-[120px] pointer-events-none" />
      <div className="absolute bottom-1/4 right-1/4 w-64 h-64 rounded-full bg-gold/3 blur-[100px] pointer-events-none" />

      <div className="relative max-w-5xl">
        {/* Label */}
        <motion.div
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="flex items-center gap-3 mb-8"
        >
          <span className="w-8 h-px bg-gold" />
          <span className="font-mono text-gold text-sm tracking-widest uppercase">
            Portfolio
          </span>
        </motion.div>

        {/* Name */}
        <div className="overflow-hidden mb-4">
          <motion.h1
            initial={{ y: "100%" }}
            animate={{ y: 0 }}
            transition={{ duration: 0.9, ease: [0.16, 1, 0.3, 1], delay: 0.3 }}
            className="font-display text-6xl md:text-8xl lg:text-[10rem] font-black tracking-tight leading-none text-paper"
          >
            Fathir<span className="text-gold">.</span>
          </motion.h1>
        </div>

        {/* Typewriter role */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.8 }}
          className="flex items-center gap-2 mb-10"
        >
          <span className="font-mono text-lg md:text-2xl text-muted">~/</span>
          <span className="font-mono text-lg md:text-2xl text-gold-light">
            {displayed}
          </span>
          <span className="font-mono text-gold animate-cursor-blink text-2xl leading-none">
            |
          </span>
        </motion.div>

        {/* Description */}
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1, duration: 0.7 }}
          className="font-body text-muted text-base md:text-lg max-w-xl leading-relaxed mb-12"
        >
          Mahasiswa Sistem Informasi Universitas Lampung. Membangun antarmuka digital
          yang bermakna dan sistem yang efisien — dari UML diagram hingga kode production.
        </motion.p>

        {/* CTAs */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1.2, duration: 0.6 }}
          className="flex flex-wrap items-center gap-4"
        >
          <a
            href="#projects"
            className="group font-body text-sm font-medium bg-gold text-ink px-7 py-3.5 hover:bg-gold-light transition-all duration-300 flex items-center gap-2 tracking-wide"
          >
            Lihat Projects
            <motion.span
              animate={{ x: [0, 4, 0] }}
              transition={{ repeat: Infinity, duration: 1.8, ease: "easeInOut" }}
            >
              →
            </motion.span>
          </a>
          <a
            href="#contact"
            className="font-body text-sm font-medium border border-border text-paper px-7 py-3.5 hover:border-gold hover:text-gold transition-all duration-300 tracking-wide"
          >
            Hubungi Saya
          </a>
        </motion.div>
      </div>

      {/* Scroll indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.8 }}
        className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2"
      >
        <motion.div
          animate={{ y: [0, 8, 0] }}
          transition={{ repeat: Infinity, duration: 2, ease: "easeInOut" }}
        >
          <ArrowDown size={18} className="text-gold" />
        </motion.div>
        <span className="font-mono text-xs text-muted tracking-widest">SCROLL</span>
      </motion.div>

      {/* Side text decoration */}
      <div className="hidden lg:flex absolute right-8 top-1/2 -translate-y-1/2 flex-col items-center gap-4">
        <div className="w-px h-24 bg-gradient-to-b from-transparent via-border to-transparent" />
        <span
          className="font-mono text-xs text-muted tracking-[0.3em] uppercase"
          style={{ writingMode: "vertical-rl" }}
        >
          Based in Lampung
        </span>
        <div className="w-px h-24 bg-gradient-to-b from-transparent via-border to-transparent" />
      </div>
    </section>
  );
}
