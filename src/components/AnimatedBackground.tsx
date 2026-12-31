"use client";

import { motion } from "framer-motion";

export function AnimatedBackground() {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-0 overflow-hidden bg-[#FAFAFA]"
    >
      {/* Küre 1: Zümrüt & Turkuaz — Sol üstten sağ ortaya, oradan sol alta geniş üçgen (8s) */}
      <motion.div
        initial={{ x: "-10vw", y: "-10vh", scale: 1 }}
        animate={{
          x: ["-10vw", "45vw", "10vw", "-10vw"],
          y: ["-10vh", "25vh", "60vh", "-10vh"],
          scale: [1, 1.25, 0.9, 1],
        }}
        transition={{
          duration: 8,
          repeat: Infinity,
          repeatType: "mirror",
          ease: "easeInOut",
        }}
        className="absolute left-0 top-0 h-[420px] w-[420px] rounded-full bg-gradient-to-tr from-emerald-400/45 to-teal-300/40 blur-[75px]"
      />

      {/* Küre 2: Gökyüzü & İndigo — Sağ üstten sol ortaya ve sağ alta süzülme (9.5s) */}
      <motion.div
        initial={{ x: "70vw", y: "5vh", scale: 1.1 }}
        animate={{
          x: ["70vw", "15vw", "65vw", "70vw"],
          y: ["5vh", "45vh", "75vh", "5vh"],
          scale: [1.1, 0.85, 1.2, 1.1],
        }}
        transition={{
          duration: 9.5,
          repeat: Infinity,
          repeatType: "mirror",
          ease: "easeInOut",
        }}
        className="absolute left-0 top-0 h-[420px] w-[420px] rounded-full bg-gradient-to-bl from-sky-400/40 to-indigo-300/35 blur-[75px]"
      />

      {/* Küre 3: Turkuaz & Sıcak Kehribar — Alt merkezden yukarı dalga hareketi (7.5s) */}
      <motion.div
        initial={{ x: "20vw", y: "70vh", rotate: 0 }}
        animate={{
          x: ["20vw", "60vw", "5vw", "20vw"],
          y: ["70vh", "20vh", "40vh", "70vh"],
          rotate: [0, 180, 360],
        }}
        transition={{
          duration: 7.5,
          repeat: Infinity,
          repeatType: "mirror",
          ease: "easeInOut",
        }}
        className="absolute left-0 top-0 h-[420px] w-[420px] rounded-full bg-gradient-to-tr from-teal-300/45 via-amber-200/40 to-emerald-300/35 blur-[75px]"
      />

      {/* İnce Şeffaf Mimari Izgara Dokusu (32px x 32px) */}
      <div className="absolute inset-0 bg-[linear-gradient(to_right,#8080800a_1px,transparent_1px),linear-gradient(to_bottom,#8080800a_1px,transparent_1px)] bg-[size:32px_32px]" />
    </div>
  );
}
