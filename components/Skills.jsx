"use client";

import { motion, useInView } from "framer-motion";
import { useRef } from "react";

const skillGroups = [
  {
    title: "Frontend",
    skills: [
      { name: "React / Next.js", level: 40 },
      { name: "HTML & CSS", level: 70 },
      { name: "Tailwind CSS", level: 50 },
      { name: "JavaScript", level: 50 },
    ],
  },
  {
    title: "Backend & Database",
    skills: [
      { name: "Laravel / PHP", level: 50 },
      { name: "MySQL", level: 70 },
      { name: "Python", level: 60 },
      { name: "REST API", level: 70 },
    ],
  },
  {
    title: "Design & System",
    skills: [
      { name: "Figma", level: 67 },
      { name: "UML Modeling", level: 76 },
      { name: "Git & GitHub", level: 67 },
      { name: "CLI", level: 65 },
    ],
  },
];

function SkillBar({ name, level, inView, delay }) {
  return (
    <div className="mb-5">
      <div className="flex justify-between items-center mb-2">
        <span className="font-body text-sm text-paper">{name}</span>
        <span className="font-mono text-xs text-gold">{level}%</span>
      </div>
      <div className="h-px bg-border relative overflow-hidden">
        <motion.div
          initial={{ scaleX: 0 }}
          animate={inView ? { scaleX: level / 100 } : {}}
          transition={{ duration: 1, delay, ease: [0.16, 1, 0.3, 1] }}
          className="absolute inset-0 bg-gold origin-left"
        />
      </div>
    </div>
  );
}

export default function Skills() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });

  return (
    <section id="skills" ref={ref} className="py-32 px-6 md:px-16 lg:px-24 bg-[#0e0e10]">
      <motion.div
        initial={{ opacity: 0, x: -20 }}
        animate={inView ? { opacity: 1, x: 0 } : {}}
        transition={{ duration: 0.6 }}
        className="flex items-center gap-3 mb-6"
      >
        <span className="font-mono text-xs text-gold tracking-widest uppercase">04 — Skills</span>
        <span className="flex-1 h-px bg-border max-w-xs" />
      </motion.div>

      <div className="overflow-hidden mb-16">
        <motion.h2
          initial={{ y: "100%" }}
          animate={inView ? { y: 0 } : {}}
          transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1], delay: 0.1 }}
          className="font-display text-4xl md:text-5xl font-bold"
        >
          Stack & <em className="text-gold not-italic">Expertise.</em>
        </motion.h2>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-12 md:gap-8 lg:gap-16">
        {skillGroups.map((group, gi) => (
          <motion.div
            key={group.title}
            initial={{ opacity: 0, y: 30 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ delay: 0.2 + gi * 0.1, duration: 0.6 }}
          >
            <h3 className="font-mono text-xs text-muted tracking-widest uppercase mb-8 pb-3 border-b border-border">
              {group.title}
            </h3>
            {group.skills.map((skill, si) => (
              <SkillBar
                key={skill.name}
                name={skill.name}
                level={skill.level}
                inView={inView}
                delay={0.3 + gi * 0.05 + si * 0.08}
              />
            ))}
          </motion.div>
        ))}
      </div>
    </section>
  );
}
