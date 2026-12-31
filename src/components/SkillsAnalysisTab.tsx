"use client";

import { motion, type Variants } from "framer-motion";
import type { MissingSkill, SkillCategory } from "@/types/analysis";
import { Check, Plus, Sparkles, RotateCcw } from "lucide-react";

interface SkillsAnalysisTabProps {
  baseScore: number;
  skillCategories: SkillCategory[];
  missingSkills: MissingSkill[];
  selectedGapIds: string[];
  simulatedGain: number;
  unlockedJobsCount: number;
  onToggleGap: (id: string) => void;
  onSelectAllGaps: () => void;
  onResetGaps: () => void;
}

const sectionVariants: Variants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.06,
    },
  },
};

const itemVariants: Variants = {
  hidden: { opacity: 0, y: 12 },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.35,
      ease: [0.22, 1, 0.36, 1],
    },
  },
};

export function SkillsAnalysisTab({
  baseScore,
  skillCategories,
  missingSkills,
  selectedGapIds,
  simulatedGain,
  unlockedJobsCount,
  onToggleGap,
  onSelectAllGaps,
  onResetGaps,
}: SkillsAnalysisTabProps) {
  const totalSkills = skillCategories.reduce(
    (sum, group) => sum + group.skills.length,
    0
  );

  const selectedGaps = missingSkills.filter((g) =>
    selectedGapIds.includes(g.id)
  );
  const simulatedScore = Math.min(100, baseScore + simulatedGain);

  return (
    <motion.div
      variants={sectionVariants}
      initial="hidden"
      animate="visible"
      className="flex flex-col gap-6"
    >
      {/* ÜST: Kategorize Edilmiş Mevcut Beceriler */}
      <motion.section
        variants={itemVariants}
        className="surface-card overflow-hidden rounded-lg"
      >
        <div className="flex items-center justify-between border-b border-[#E4E4E7] px-6 py-4">
          <div>
            <h3 className="text-base font-semibold text-[#18181B]">
              Tespit Edilen Mevcut Beceriler
            </h3>
            <p className="mt-0.5 text-sm text-[#71717A]">
              Özgeçmiş metninden çıkarılan ve teknik katmanlara ayrılan
              yetkinlikler.
            </p>
          </div>
          <span className="rounded-md bg-[#18181B] px-3 py-1 font-mono text-xs font-medium text-[#FFFFFF]">
            {totalSkills} Beceri
          </span>
        </div>

        <div className="grid grid-cols-1 divide-y divide-[#E4E4E7] md:grid-cols-2 md:divide-x">
          {skillCategories.map((group) => (
            <div key={group.category} className="p-6">
              <div className="mb-3.5 flex items-center justify-between">
                <span className="font-mono text-xs font-medium uppercase tracking-wider text-[#71717A]">
                  {group.category}
                </span>
                <span className="font-mono text-xs text-[#A1A1AA]">
                  {group.skills.length}
                </span>
              </div>
              <div className="flex flex-wrap gap-2">
                {group.skills.map((skill) => (
                  <span
                    key={skill}
                    className="rounded-md border border-[#E4E4E7] bg-[#F4F4F5]/75 px-2.5 py-1 font-mono text-xs font-medium text-[#18181B] transition-colors hover:border-[#0F766E] hover:bg-[#ECFDF5] hover:text-[#0F766E]"
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </motion.section>

      {/* ALT: İNTERAKTİF EKSİK BECERİ ETKİ HESAPLAYICISI */}
      <motion.section variants={itemVariants} className="flex flex-col gap-4">
        {/* Koyu Antrasit Canlı Hesaplayıcı Özet Çubuğu */}
        <div className="flex flex-col justify-between gap-4 rounded-lg border border-[#27272A] bg-[#18181B] p-5 text-[#FFFFFF] shadow-md sm:flex-row sm:items-center">
          <div>
            <div className="inline-flex items-center gap-1.5 font-mono text-xs uppercase tracking-wider text-[#34D399]">
              <Sparkles className="h-3.5 w-3.5" strokeWidth={2} />
              <span>İnteraktif Beceri Etki Hesaplayıcısı</span>
            </div>
            <p className="mt-1.5 text-sm text-[#E4E4E7]">
              {selectedGaps.length > 0 ? (
                <>
                  Seçili{" "}
                  <strong className="font-mono text-[#FFFFFF]">
                    {selectedGaps.length} beceri
                  </strong>{" "}
                  ile skorun{" "}
                  <strong className="font-mono text-[#34D399]">
                    {baseScore} → {simulatedScore} (+{simulatedGain} Puan)
                  </strong>{" "}
                  olur, uygun ilan sayın{" "}
                  <strong className="font-mono text-[#FFFFFF]">
                    {unlockedJobsCount}
                  </strong>{" "}
                  artar.
                </>
              ) : (
                "Aşağıdaki eksik becerilere tıklayarak skor artışını ve uygun ilan sayısındaki değişimi görün."
              )}
            </p>
          </div>

          <div className="flex shrink-0 items-center gap-2">
            {selectedGaps.length < missingSkills.length && (
              <button
                type="button"
                onClick={onSelectAllGaps}
                className="cursor-pointer rounded-md bg-[#0F766E] px-3.5 py-2 font-mono text-xs font-medium text-[#FFFFFF] transition-colors hover:bg-[#115E59]"
              >
                Tümünü Ekle
              </button>
            )}
            {selectedGaps.length > 0 && (
              <button
                type="button"
                onClick={onResetGaps}
                className="inline-flex cursor-pointer items-center gap-1.5 rounded-md border border-[#3F3F46] bg-[#27272A] px-3 py-2 font-mono text-xs font-medium text-[#E4E4E7] transition-colors hover:border-[#71717A]"
              >
                <RotateCcw className="h-3 w-3" />
                Sıfırla
              </button>
            )}
          </div>
        </div>

        {/* 2 Kolonlu İnteraktif Eksik Beceri Kartları */}
        <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
          {missingSkills.map((item) => {
            const isSelected = selectedGapIds.includes(item.id);
            return (
              <motion.article
                key={item.id}
                whileHover={{ y: -2 }}
                transition={{ type: "spring", stiffness: 420, damping: 28 }}
                onClick={() => onToggleGap(item.id)}
                role="checkbox"
                aria-checked={isSelected}
                tabIndex={0}
                onKeyDown={(e) => {
                  if (e.key === "Enter" || e.key === " ") {
                    e.preventDefault();
                    onToggleGap(item.id);
                  }
                }}
                className={`flex cursor-pointer flex-col justify-between rounded-lg border p-6 transition-all ${
                  isSelected
                    ? "border-[#0F766E] bg-[#ECFDF5]/60 shadow-[0_6px_20px_-8px_rgba(15,118,110,0.2)]"
                    : "surface-card-interactive"
                }`}
              >
                <div>
                  <div className="flex items-start justify-between gap-3">
                    <div className="flex items-center gap-2.5">
                      <span
                        className={`flex h-5 w-5 shrink-0 items-center justify-center rounded border transition-colors ${
                          isSelected
                            ? "border-[#0F766E] bg-[#0F766E] text-[#FFFFFF]"
                            : "border-[#D4D4D8] bg-[#FAFAFA] text-[#71717A]"
                        }`}
                      >
                        {isSelected ? (
                          <Check className="h-3.5 w-3.5" strokeWidth={2.5} />
                        ) : (
                          <Plus className="h-3.5 w-3.5" strokeWidth={2.25} />
                        )}
                      </span>
                      <h4 className="font-mono text-sm font-semibold text-[#18181B]">
                        {item.name}
                      </h4>
                    </div>

                    <span
                      className={`shrink-0 rounded px-2 py-0.5 font-mono text-[10px] font-medium uppercase tracking-wide ${
                        item.priority === "Yüksek"
                          ? "bg-[#18181B] text-[#FFFFFF]"
                          : "border border-[#E4E4E7] bg-[#F4F4F5] text-[#52525B]"
                      }`}
                    >
                      {item.priority}
                    </span>
                  </div>

                  <p className="mt-3 text-sm leading-relaxed text-[#52525B]">
                    {item.reason}
                  </p>
                </div>

                {/* Hesaplayıcı Etki Satırı */}
                <div
                  className={`mt-4 rounded-md border px-3.5 py-2.5 font-mono text-xs transition-colors ${
                    isSelected
                      ? "border-[#0F766E]/30 bg-[#FFFFFF] text-[#0F766E]"
                      : "border-[#E4E4E7] bg-[#FAFAFA] text-[#52525B]"
                  }`}
                >
                  Bu beceriyi eklersen{" "}
                  <strong className="font-semibold text-[#0F766E]">
                    +{item.scoreGain} Puan
                  </strong>{" "}
                  kazanırsın, uygun ilan sayın{" "}
                  <strong className="font-semibold text-[#18181B]">
                    {item.unlockedJobs}
                  </strong>{" "}
                  artar.
                </div>
              </motion.article>
            );
          })}
        </div>
      </motion.section>
    </motion.div>
  );
}
