"use client";

import { motion, type Variants } from "framer-motion";
import type { CareerAction } from "@/types/analysis";
import { Clock, TrendingUp, Target } from "lucide-react";

interface CareerActionsProps {
  actions: CareerAction[];
  baseScore: number;
  targetScore: number;
}

const timelineVariants: Variants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.1,
    },
  },
};

const stepVariants: Variants = {
  hidden: { opacity: 0, y: 14 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.4, ease: [0.22, 1, 0.36, 1] },
  },
};

export function CareerActions({
  actions,
  baseScore,
  targetScore,
}: CareerActionsProps) {
  return (
    <section className="flex flex-col gap-5">
      <div className="surface-card flex flex-wrap items-center justify-between gap-3 rounded-lg p-5">
        <div>
          <h3 className="text-base font-semibold text-[#18181B]">
            Gelişim Yol Haritası
          </h3>
          <p className="mt-0.5 text-sm text-[#71717A]">
            {actions.length > 0
              ? `Bu ${actions.length} beceriyi eklersen skorun ${baseScore} puandan ${targetScore} puana çıkar.`
              : "En yakın ilanlar için eksik beceri bulunamadı."}
          </p>
        </div>
        <span className="rounded-md bg-[#18181B] px-3 py-1.5 font-mono text-xs font-semibold text-[#34D399]">
          Hedef Etki: +{targetScore - baseScore} Puan
        </span>
      </div>

      {/* Dikey Zaman Çizelgesi (Timeline) */}
      <motion.div
        variants={timelineVariants}
        initial="hidden"
        animate="visible"
        className="relative flex flex-col gap-5 pl-11"
      >
        <div
          aria-hidden="true"
          className="absolute bottom-8 left-[15px] top-6 w-0.5 bg-[#E4E4E7]"
        />

        {actions.map((action, index) => (
          <motion.article
            key={action.id}
            variants={stepVariants}
            whileHover={{ y: -2 }}
            transition={{ type: "spring", stiffness: 420, damping: 28 }}
            className="surface-card-interactive relative rounded-lg p-6"
          >
            {/* Koyu Antrasit Zaman Çizelgesi Düğümü */}
            <div className="absolute -left-11 top-6 flex h-8 w-8 items-center justify-center rounded-md bg-[#18181B] font-mono text-xs font-semibold text-[#FFFFFF] shadow-sm">
              {action.id}
            </div>

            <div className="flex flex-wrap items-center justify-between gap-3">
              <span className="font-mono text-xs font-medium uppercase tracking-wider text-[#71717A]">
                Adım {index + 1} · {action.timeframe}
              </span>
              <span className="inline-flex items-center gap-1 rounded-md border border-[#0F766E]/25 bg-[#ECFDF5] px-2.5 py-0.5 font-mono text-xs font-semibold text-[#0F766E]">
                <TrendingUp className="h-3.5 w-3.5" strokeWidth={2} />
                {action.expectedImpact}
              </span>
            </div>

            <h4 className="mt-3 text-base font-semibold tracking-tight text-[#18181B]">
              {action.title}
            </h4>

            <p className="mt-2 text-sm leading-relaxed text-[#52525B]">
              {action.description}
            </p>

            <div className="mt-4 flex flex-wrap items-center gap-4 border-t border-[#E4E4E7] pt-3.5 font-mono text-xs text-[#71717A]">
              <span className="inline-flex items-center gap-1.5">
                <Target
                  className="h-3.5 w-3.5 text-[#0F766E]"
                  strokeWidth={1.75}
                />
                Hedef:{" "}
                <strong className="font-medium text-[#18181B]">
                  {action.targetSkill}
                </strong>
              </span>
              <span className="inline-flex items-center gap-1.5">
                <Clock
                  className="h-3.5 w-3.5 text-[#A1A1AA]"
                  strokeWidth={1.75}
                />
                Süre: {action.timeframe}
              </span>
            </div>
          </motion.article>
        ))}
      </motion.div>
    </section>
  );
}
