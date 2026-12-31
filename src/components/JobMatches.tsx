"use client";

import { useState } from "react";
import { motion, type Variants } from "framer-motion";
import type { JobMatch } from "@/types/analysis";
import { MapPin, ArrowRight, X } from "lucide-react";
import { JobDetailDrawer } from "@/components/JobDetailDrawer";

interface JobMatchesProps {
  jobs: JobMatch[];
  activeSkillFilter: string | null;
  onClearSkillFilter: () => void;
}

type RegionFilter = "Tümü" | "Türkiye" | "Global";

const listVariants: Variants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.055,
    },
  },
};

const cardVariants: Variants = {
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

export function JobMatches({
  jobs,
  activeSkillFilter,
  onClearSkillFilter,
}: JobMatchesProps) {
  const [regionFilter, setRegionFilter] = useState<RegionFilter>("Tümü");
  const [selectedJob, setSelectedJob] = useState<JobMatch | null>(null);

  const filteredJobs = jobs.filter((job) => {
    const regionOk = regionFilter === "Tümü" || job.region === regionFilter;
    const skillOk =
      !activeSkillFilter ||
      job.matchedSkills.some(
        (s) => s.toLowerCase() === activeSkillFilter.toLowerCase()
      );
    return regionOk && skillOk;
  });

  return (
    <section className="flex flex-col gap-5">
      {/* Üst Filtre Barı */}
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="flex flex-wrap items-center gap-2">
          <p className="text-sm text-[#52525B]">
            <strong className="font-mono font-semibold text-[#18181B]">
              {filteredJobs.length}
            </strong>{" "}
            örnek ilan listeleniyor. Şirketler kurgusaldır.
          </p>

          {activeSkillFilter && (
            <button
              type="button"
              onClick={onClearSkillFilter}
              className="inline-flex cursor-pointer items-center gap-1.5 rounded-md border border-[#0F766E]/30 bg-[#ECFDF5] px-2.5 py-1 font-mono text-xs font-medium text-[#0F766E] transition-colors hover:bg-[#0F766E] hover:text-[#FFFFFF]"
            >
              <span>Filtre: {activeSkillFilter}</span>
              <X className="h-3 w-3" />
            </button>
          )}
        </div>

        <div
          role="tablist"
          aria-label="Bölge filtresi"
          className="inline-flex rounded-md border border-[#E4E4E7] bg-[#FFFFFF] p-0.5 shadow-[0_2px_8px_rgba(0,0,0,0.02)]"
        >
          {(["Tümü", "Türkiye", "Global"] as const).map((tab) => {
            const isActive = regionFilter === tab;
            return (
              <button
                key={tab}
                type="button"
                role="tab"
                aria-selected={isActive}
                onClick={() => setRegionFilter(tab)}
                className={`relative cursor-pointer rounded px-3 py-1.5 font-mono text-xs font-medium transition-colors ${
                  isActive
                    ? "text-[#FFFFFF]"
                    : "text-[#71717A] hover:text-[#18181B]"
                }`}
              >
                {isActive && (
                  <motion.span
                    layoutId="region-filter-pill"
                    transition={{ type: "spring", stiffness: 420, damping: 32 }}
                    className="absolute inset-0 rounded bg-[#18181B]"
                  />
                )}
                <span className="relative z-10">{tab}</span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Zenginleştirilmiş İlan Kartları */}
      {filteredJobs.length === 0 ? (
        <div className="surface-card flex flex-col items-center justify-center rounded-lg px-6 py-12 text-center">
          <p className="text-sm font-medium text-[#18181B]">
            Seçili beceri ve bölge filtresine uyan ilan bulunamadı.
          </p>
          <button
            type="button"
            onClick={() => {
              setRegionFilter("Tümü");
              onClearSkillFilter();
            }}
            className="mt-3 cursor-pointer rounded-md bg-[#18181B] px-4 py-2 font-mono text-xs font-medium text-[#FFFFFF]"
          >
            Filtreleri Sıfırla
          </button>
        </div>
      ) : (
        <motion.div
          key={`${regionFilter}-${activeSkillFilter ?? "all"}`}
          variants={listVariants}
          initial="hidden"
          animate="visible"
          className="grid grid-cols-1 gap-4"
        >
          {filteredJobs.map((job) => {
            const topSkills = job.matchedSkills.slice(0, 3);
            const isTopMatch = job.matchPercentage >= 80;
            return (
              <motion.article
                key={job.id}
                variants={cardVariants}
                whileHover={{ y: -2 }}
                transition={{ type: "spring", stiffness: 420, damping: 28 }}
                onClick={() => setSelectedJob(job)}
                role="button"
                tabIndex={0}
                onKeyDown={(e) => {
                  if (e.key === "Enter" || e.key === " ") {
                    e.preventDefault();
                    setSelectedJob(job);
                  }
                }}
                className="surface-card-interactive group cursor-pointer rounded-lg p-6"
              >
                {/* Üst Satır: Avatar + Pozisyon + Seviye */}
                <div className="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
                  <div className="flex min-w-0 items-start gap-4">
                    {/* Şirket Baş Harfi Avatarı */}
                    <div
                      className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-lg font-mono text-sm font-semibold tracking-tight transition-colors ${
                        isTopMatch
                          ? "bg-[#18181B] text-[#FFFFFF] group-hover:bg-[#0F766E]"
                          : "border border-[#E4E4E7] bg-[#F4F4F5] text-[#18181B] group-hover:border-[#0F766E] group-hover:bg-[#ECFDF5] group-hover:text-[#0F766E]"
                      }`}
                    >
                      {job.companyInitials}
                    </div>

                    <div className="min-w-0">
                      <div className="flex flex-wrap items-center gap-2">
                        <h3 className="text-base font-semibold tracking-tight text-[#18181B] transition-colors group-hover:text-[#0F766E]">
                          {job.title}
                        </h3>
                        <span className="rounded border border-[#E4E4E7] bg-[#F4F4F5] px-2 py-0.5 font-mono text-[11px] font-medium text-[#52525B]">
                          {job.workModel}
                        </span>
                      </div>

                      <div className="mt-1.5 flex flex-wrap items-center gap-x-3 gap-y-1 text-sm text-[#71717A]">
                        <span className="font-medium text-[#18181B]">
                          {job.company}
                        </span>
                        <span className="text-[#D4D4D8]">·</span>
                        <span className="inline-flex items-center gap-1">
                          <MapPin
                            className="h-3.5 w-3.5 text-[#A1A1AA]"
                            strokeWidth={1.75}
                          />
                          {job.location}
                        </span>
                      </div>
                    </div>
                  </div>

                  {/* Seviye */}
                  <div className="flex shrink-0 flex-row items-center justify-between gap-2 sm:flex-col sm:items-end">
                    <span className="font-mono text-sm font-semibold text-[#18181B]">
                      {job.level}
                    </span>
                  </div>
                </div>

                {/* Orta Satır: Görsel Uyumluluk İlerleme Çubuğu */}
                <div className="mt-5 rounded-md border border-[#E4E4E7]/80 bg-[#FAFAFA] px-4 py-3">
                  <div className="mb-1.5 flex items-center justify-between font-mono text-xs">
                    <span className="text-[#71717A]">
                      Profil Uyumluluk Oranı
                    </span>
                    <span className="font-semibold tabular-nums text-[#0F766E]">
                      %{job.matchPercentage} Eşleşme
                    </span>
                  </div>
                  <div className="h-2 w-full overflow-hidden rounded-sm bg-[#E4E4E7]">
                    <motion.div
                      initial={{ width: 0 }}
                      animate={{ width: `${job.matchPercentage}%` }}
                      transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
                      className="h-full bg-[#0F766E]"
                    />
                  </div>
                </div>

                {/* Alt Satır: 3 Öne Çıkan Etiket + Sağa Kayan Ok */}
                <div className="mt-4 flex flex-wrap items-center justify-between gap-3 pt-1">
                  <div className="flex flex-wrap items-center gap-2">
                    {topSkills.map((skill) => (
                      <span
                        key={skill}
                        className="rounded border border-[#0F766E]/25 bg-[#ECFDF5] px-2.5 py-0.5 font-mono text-xs font-medium text-[#0F766E]"
                      >
                        {skill}
                      </span>
                    ))}
                    {job.missingSkills.length > 0 && (
                      <span className="rounded border border-dashed border-[#D4D4D8] px-2 py-0.5 font-mono text-xs text-[#71717A]">
                        +{job.missingSkills.length} eksik
                      </span>
                    )}
                  </div>

                  <span className="inline-flex items-center gap-1.5 font-mono text-xs font-semibold text-[#18181B] transition-colors group-hover:text-[#0F766E]">
                    <span>İlan Detayı</span>
                    <ArrowRight
                      className="h-3.5 w-3.5 transition-transform duration-200 group-hover:translate-x-1"
                      strokeWidth={2}
                    />
                  </span>
                </div>
              </motion.article>
            );
          })}
        </motion.div>
      )}

      {/* Sağdan Kayan İlan Detay Paneli (Slide-over Drawer) */}
      <JobDetailDrawer
        job={selectedJob}
        onClose={() => setSelectedJob(null)}
      />
    </section>
  );
}
