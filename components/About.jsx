"use client";

import { motion, useInView } from "framer-motion";
import { useRef } from "react";

const stats = [
  { value: "4th", label: "Semester" },
  { value: "10+", label: "Projects Built" },
  { value: "2", label: "Org Roles" },
  { value: "∞", label: "Cups of Coffee" },
];

export default function About() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section id="about" ref={ref} className="py-32 px-6 md:px-16 lg:px-24 relative overflow-hidden">
      <motion.div
        initial={{ opacity: 0, x: -20 }}
        animate={inView ? { opacity: 1, x: 0 } : {}}
        transition={{ duration: 0.6 }}
        className="flex items-center gap-3 mb-16"
      >
        <span className="font-mono text-xs text-gold tracking-widest uppercase">02 — About</span>
        <span className="flex-1 h-px bg-border max-w-xs" />
      </motion.div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 lg:gap-24 items-start">
        {/* Left: text */}
        <div>
          <div className="overflow-hidden mb-6">
            <motion.h2
              initial={{ y: "100%" }}
              animate={inView ? { y: 0 } : {}}
              transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
              className="font-display text-4xl md:text-4xl font-bold leading-tight"
            >
              Trust the process <br />
              <em className="text-gold not-italic">Enjoy the progress.</em>
            </motion.h2>
          </div>

          {[
            "Saya adalah mahasiswa Sistem Informasi di Universitas Lampung, dengan fokus pada pengembangan web dan desain sistem informasi.",
            "Selain berkuliah, saya aktif juga sebagai Asisten Dosen di suatu Matakuliah (adalah kepo).",
            "Jangan takut menggunakan AI, AI hanya berfungsi untuk membantu manusia tapi tidak menggantikan pintar pintar bagaimana cara menggunakannya :3",
          ].map((text, i) => (
            <motion.p
              key={i}
              initial={{ opacity: 0, y: 20 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: 0.2 + i * 0.15, duration: 0.6 }}
              className="font-body text-muted leading-relaxed mb-4 text-sm md:text-base"
            >
              {text}
            </motion.p>
          ))}

          <motion.div
            initial={{ opacity: 0 }}
            animate={inView ? { opacity: 1 } : {}}
            transition={{ delay: 0.7 }}
            className="flex flex-wrap gap-2 mt-8"
          >
            {["Next.js", "React", "Laravel", "Tailwind", "Python", "MySQL", "Figma"].map((tag) => (
              <span
                key={tag}
                className="font-mono text-xs border border-border text-muted px-3 py-1.5 hover:border-gold hover:text-gold transition-colors duration-200"
              >
                {tag}
              </span>
            ))}
          </motion.div>
        </div>

        {/* Right: stats grid */}
        <div className="grid grid-cols-2 gap-px bg-border border border-border">
          {stats.map((stat, i) => (
            <motion.div
              key={stat.label}
              initial={{ opacity: 0, scale: 0.95 }}
              animate={inView ? { opacity: 1, scale: 1 } : {}}
              transition={{ delay: 0.3 + i * 0.1, duration: 0.5 }}
              className="bg-ink p-8 group hover:bg-gold/5 transition-colors duration-300"
            >
              <div className="font-display text-5xl font-black text-gold mb-2 group-hover:scale-105 transition-transform duration-300 origin-left">
                {stat.value}
              </div>
              <div className="font-body text-xs text-muted tracking-widest uppercase">
                {stat.label}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
