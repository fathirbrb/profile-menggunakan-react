"use client";

import { motion, useInView } from "framer-motion";
import { useRef, useState } from "react";
import { ExternalLink, Github } from "lucide-react";

const projects = [
  {
    id: "01",
    title: "Nextintern",
    category: "Web Platform",
    desc: "(Tahap Pengembangan) Platform magang digital mahasiswa dengan fitur Smart Matching, Mutual Review, Verified Certificate, dan Automated Notifications.",
    tags: ["Next.js", "Tailwind CSS", "MySQL"],
    color: "#c9a84c",
    href: "#",
    github: "#",
  },
  // {
  //   id: "02",
  //   title: "Si Panda",
  //   category: "Document Management",
  //   desc: "Sistem manajemen dokumen organisasi berbasis Laravel dengan manajemen arsip digital, role-based access, dan riwayat dokumen.",
  //   tags: ["Laravel", "PHP", "MySQL", "Vite"],
  //   color: "#7c6fcd",
  //   href: "#",
  //   github: "#",
  // },
  {
    id: "03",
    title: "LifeSport",
    category: "Mobile App",
    desc: "Platform pemesanan lapangan olahraga digital dengan sistem booking real-time, notifikasi otomatis, dan dashboard admin.",
    tags: ["React", "Node.js"],
    color: "#4caf82",
    href: "#",
    github: "#",
  },
  // {
  //   id: "04",
  //   title: "Sorting Visualizer",
  //   category: "Educational Tool",
  //   desc: "Visualisasi interaktif algoritma sorting (Quick Sort, Merge Sort, Selection Sort) untuk materi kuliah Struktur Data.",
  //   tags: ["JavaScript", "Canvas API", "Google Colab"],
  //   color: "#e87b4c",
  //   href: "#",
  //   github: "#",
  // },
];

function ProjectCard({ project, index, inView }) {
  const [hovered, setHovered] = useState(false);

  return (
    <motion.div
      initial={{ opacity: 0, y: 40 }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{ delay: 0.1 * index, duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      className="group relative border border-border hover:border-gold/40 transition-all duration-500 overflow-hidden"
    >
      {/* Color accent bar */}
      <motion.div
        animate={{ scaleX: hovered ? 1 : 0 }}
        transition={{ duration: 0.4 }}
        className="absolute top-0 left-0 right-0 h-px origin-left"
        style={{ backgroundColor: project.color }}
      />

      {/* Glow bg */}
      <motion.div
        animate={{ opacity: hovered ? 0.04 : 0 }}
        transition={{ duration: 0.4 }}
        className="absolute inset-0 pointer-events-none"
        style={{ background: `radial-gradient(circle at 30% 30%, ${project.color}, transparent 70%)` }}
      />

      <div className="relative p-8">
        <div className="flex items-start justify-between mb-6">
          <span className="font-mono text-xs text-muted">{project.id}</span>
          <span
            className="font-mono text-[10px] tracking-widest uppercase px-2 py-1 border"
            style={{ borderColor: project.color + "40", color: project.color }}
          >
            {project.category}
          </span>
        </div>

        <h3 className="font-display text-2xl md:text-3xl font-bold text-paper mb-3 group-hover:text-gold transition-colors duration-300">
          {project.title}
        </h3>
        <p className="font-body text-sm text-muted leading-relaxed mb-6">
          {project.desc}
        </p>

        <div className="flex flex-wrap gap-2 mb-8">
          {project.tags.map((tag) => (
            <span key={tag} className="font-mono text-[10px] text-muted border border-border px-2 py-1">
              {tag}
            </span>
          ))}
        </div>

        {/* <div className="flex items-center gap-4">
          <a
            href={project.href}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-1.5 font-body text-xs text-gold hover:text-gold-light transition-colors"
          >
            <ExternalLink size={12} />
            Live Demo
          </a>
          <a
            href={project.github}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-1.5 font-body text-xs text-muted hover:text-paper transition-colors"
          >
            <Github size={12} />
            Source
          </a>
        </div> */}
      </div>
    </motion.div>
  );
}

export default function Projects() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });

  return (
    <section id="projects" ref={ref} className="py-32 px-6 md:px-16 lg:px-24">
      <motion.div
        initial={{ opacity: 0, x: -20 }}
        animate={inView ? { opacity: 1, x: 0 } : {}}
        transition={{ duration: 0.6 }}
        className="flex items-center gap-3 mb-6"
      >
        <span className="font-mono text-xs text-gold tracking-widest uppercase">03 — Projects</span>
        <span className="flex-1 h-px bg-border max-w-xs" />
      </motion.div>

      <div className="overflow-hidden mb-16">
        <motion.h2
          initial={{ y: "100%" }}
          animate={inView ? { y: 0 } : {}}
          transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1], delay: 0.1 }}
          className="font-display text-4xl md:text-5xl font-bold"
        >
          Selected <em className="text-gold not-italic">Work.</em>
        </motion.h2>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-px bg-border border border-border">
        {projects.map((project, i) => (
          <ProjectCard key={project.id} project={project} index={i} inView={inView} />
        ))}
      </div>
    </section>
  );
}
