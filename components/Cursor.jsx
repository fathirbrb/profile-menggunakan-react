"use client";

import { useEffect, useState } from "react";
import { motion } from "framer-motion";

export default function Cursor() {
  const [pos, setPos] = useState({ x: 0, y: 0 });
  const [dot, setDot] = useState({ x: 0, y: 0 });
  const [isHover, setIsHover] = useState(false);

  useEffect(() => {
    const onMove = (e) => {
      setPos({ x: e.clientX, y: e.clientY });
    };
    window.addEventListener("mousemove", onMove);

    const interval = setInterval(() => {
      setDot((prev) => ({
        x: prev.x + (pos.x - prev.x) * 0.15,
        y: prev.y + (pos.y - prev.y) * 0.15,
      }));
    }, 16);

    const addHover = () => {
      document.querySelectorAll("a, button, [data-hover]").forEach((el) => {
        el.addEventListener("mouseenter", () => setIsHover(true));
        el.addEventListener("mouseleave", () => setIsHover(false));
      });
    };
    addHover();

    return () => {
      window.removeEventListener("mousemove", onMove);
      clearInterval(interval);
    };
  }, [pos]);

  return (
    <>
      {/* Outer ring */}
      <motion.div
        className="fixed top-0 left-0 z-[99999] pointer-events-none"
        style={{ x: dot.x - 20, y: dot.y - 20 }}
      >
        <motion.div
          animate={{
            width: isHover ? 52 : 40,
            height: isHover ? 52 : 40,
            opacity: isHover ? 0.6 : 0.35,
          }}
          transition={{ duration: 0.2 }}
          className="rounded-full border border-gold"
          style={{ marginLeft: isHover ? -6 : 0, marginTop: isHover ? -6 : 0 }}
        />
      </motion.div>

      {/* Inner dot */}
      <div
        className="fixed z-[99999] pointer-events-none w-1.5 h-1.5 rounded-full bg-gold"
        style={{ left: pos.x - 3, top: pos.y - 3 }}
      />
    </>
  );
}
