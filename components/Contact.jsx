"use client";

import { motion, useInView } from "framer-motion";
import { useRef, useState } from "react";
import { Mail, Github, Linkedin, Send } from "lucide-react";

const socials = [
  { label: "Email", value: "xxthir@email.com", icon: Mail, href: "mailto:xxthir@email.com" },
  { label: "GitHub", value: "github.com/fathirbrb", icon: Github, href: "https://github.com/fathirbrb" },
];

export default function Contact() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });
  const [sent, setSent] = useState(false);
  const [form, setForm] = useState({ name: "", email: "", message: "" });

  const handleSubmit = (e) => {
    e.preventDefault();
    // Integrate with your email service (e.g., EmailJS, Resend, Formspree)
    setSent(true);
    setTimeout(() => setSent(false), 3000);
  };

  return (
    <section id="contact" ref={ref} className="py-32 px-6 md:px-16 lg:px-24 relative overflow-hidden">
      {/* Glow */}
      <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-[600px] h-[300px] bg-gold/5 blur-[100px] rounded-full pointer-events-none" />

      <motion.div
        initial={{ opacity: 0, x: -20 }}
        animate={inView ? { opacity: 1, x: 0 } : {}}
        transition={{ duration: 0.6 }}
        className="flex items-center gap-3 mb-6"
      >
        <span className="font-mono text-xs text-gold tracking-widest uppercase">05 — Contact</span>
        <span className="flex-1 h-px bg-border max-w-xs" />
      </motion.div>

      <div className="overflow-hidden mb-6">
        <motion.h2
          initial={{ y: "100%" }}
          animate={inView ? { y: 0 } : {}}
          transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1], delay: 0.1 }}
          className="font-display text-4xl md:text-6xl font-bold leading-tight"
        >
          Let's <em className="text-gold not-italic">Connect.</em>
        </motion.h2>
      </div>

      <motion.p
        initial={{ opacity: 0 }}
        animate={inView ? { opacity: 1 } : {}}
        transition={{ delay: 0.4 }}
        className="font-body text-muted text-sm md:text-base max-w-lg mb-16 leading-relaxed"
      >
        Jujur masih Junior Developer terbuka untuk discuss aja :D
      </motion.p>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
        {/* Socials */}
        <div className="flex flex-col gap-6">
          {socials.map((s, i) => (
            <motion.a
              key={s.label}
              href={s.href}
              target="_blank"
              rel="noopener noreferrer"
              initial={{ opacity: 0, x: -20 }}
              animate={inView ? { opacity: 1, x: 0 } : {}}
              transition={{ delay: 0.3 + i * 0.1 }}
              className="group flex items-center gap-4 border border-border p-5 hover:border-gold/50 hover:bg-gold/5 transition-all duration-300"
            >
              <div className="w-10 h-10 border border-border flex items-center justify-center group-hover:border-gold group-hover:text-gold text-muted transition-all duration-300">
                <s.icon size={16} />
              </div>
              <div>
                <div className="font-mono text-[10px] text-muted tracking-widest uppercase mb-0.5">{s.label}</div>
                <div className="font-body text-sm text-paper group-hover:text-gold transition-colors">{s.value}</div>
              </div>
              <span className="ml-auto text-muted group-hover:text-gold group-hover:translate-x-1 transition-all duration-300">→</span>
            </motion.a>
          ))}
        </div>

        {/* Form
        <motion.form
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ delay: 0.4, duration: 0.7 }}
          onSubmit={handleSubmit}
          className="flex flex-col gap-4"
        >
          {[
            { key: "name", label: "Nama", type: "text", placeholder: "John Doe" },
            { key: "email", label: "Email", type: "email", placeholder: "john@example.com" },
          ].map((field) => (
            <div key={field.key}>
              <label className="font-mono text-[10px] text-muted tracking-widest uppercase block mb-2">
                {field.label}
              </label>
              <input
                type={field.type}
                placeholder={field.placeholder}
                value={form[field.key]}
                onChange={(e) => setForm({ ...form, [field.key]: e.target.value })}
                required
                className="w-full bg-transparent border border-border px-4 py-3 font-body text-sm text-paper placeholder-muted focus:outline-none focus:border-gold transition-colors duration-300"
              />
            </div>
          ))}
          <div>
            <label className="font-mono text-[10px] text-muted tracking-widest uppercase block mb-2">Pesan</label>
            <textarea
              placeholder="Halo Fathir, saya ingin..."
              rows={4}
              value={form.message}
              onChange={(e) => setForm({ ...form, message: e.target.value })}
              required
              className="w-full bg-transparent border border-border px-4 py-3 font-body text-sm text-paper placeholder-muted focus:outline-none focus:border-gold transition-colors duration-300 resize-none"
            />
          </div>
          <motion.button
            type="submit"
            whileTap={{ scale: 0.97 }}
            className="flex items-center justify-center gap-2 bg-gold text-ink font-body font-medium text-sm py-3.5 hover:bg-gold-light transition-colors duration-300 tracking-wide"
          >
            {sent ? (
              "Pesan Terkirim ✓"
            ) : (
              <>
                Kirim Pesan
                <Send size={14} />
              </>
            )}
          </motion.button>
        </motion.form> */}
      </div>
    </section>
  );
}
