"use client";

import { useEffect, useState } from "react";
import { motion, animate } from "framer-motion";
import type { CandidateProfile } from "@/types/analysis";
import { MapPin, Briefcase, Mail, TrendingUp } from "lucide-react";

interface AnalysisHeroBannerProps {
  candidate: CandidateProfile;
  totalSkills: number;
  totalMissingSkills: number;
  suitableJobs: number;
  simulatedGain: number;
  unlockedJobsCount: number;
}

export function AnalysisHeroBanner({
  candidate,
  totalSkills,
  totalMissingSkills,
  suitableJobs,
  simulatedGain,
  unlockedJobsCount,
}: AnalysisHeroBannerProps) {
  const effectiveScore = Math.min(100, candidate.overallScore + simulatedGain);
  const [displayScore, setDisplayScore] = useState(0);

  useEffect(() => {
    const controls = animate(displayScore, effectiveScore, {
      duration: 0.9,
      ease: [0.22, 1, 0.36, 1],
      onUpdate: (latest) => setDisplayScore(Math.round(latest)),
    });
    return () => controls.stop();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [effectiveScore]);

  const radius = 48;
  const circumference = 2 * Math.PI * radius;
  const targetOffset = circumference - (effectiveScore / 100) * circumference;

  const potentialDelta = candidate.potentialScore - candidate.overallScore;

  return (
    <motion.section
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.42, ease: [0.22, 1, 0.36, 1] }}
      className="relative overflow-hidden rounded-xl border border-[#27272A] bg-[#18181B] p-6 text-[#FFFFFF] shadow-lg sm:p-7"
    >
      {/* Çok hafif zümrüt sağ üst ışık derinliği */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-24 -top-24 h-64 w-64 rounded-full bg-[#0F766E]/25 blur-3xl"
      />

      <div className="relative z-10 grid grid-cols-1 items-center gap-6 lg:grid-cols-12">
        {/* SOL: Aday Kimlik ve Özet */}
        <div className="lg:col-span-5">
          <div className="mb-3 flex flex-wrap items-center gap-2">
            <span className="inline-flex items-center gap-1.5 rounded border border-[#14B8A6]/40 bg-[#0F766E]/30 px-2.5 py-0.5 font-mono text-[11px] font-medium text-[#5EEAD4]">
              <span className="h-1.5 w-1.5 rounded-full bg-[#5EEAD4]" />
              CV Analiz Raporu
            </span>
            <span className="font-mono text-[11px] text-[#A1A1AA]">
              {candidate.fileName}
            </span>
          </div>

          <h1 className="text-2xl font-semibold tracking-tight text-[#FFFFFF] sm:text-[28px]">
            {candidate.fullName}
          </h1>
          <p className="mt-1 text-sm font-medium text-[#E4E4E7]">
            {candidate.title}
          </p>

          <div className="mt-3.5 flex flex-wrap items-center gap-x-4 gap-y-1.5 font-mono text-xs text-[#D4D4D8]">
            <span className="inline-flex items-center gap-1.5">
              <Briefcase className="h-3.5 w-3.5 text-[#A1A1AA]" strokeWidth={1.75} />
              {candidate.experience}
            </span>
            <span className="inline-flex items-center gap-1.5">
              <MapPin className="h-3.5 w-3.5 text-[#A1A1AA]" strokeWidth={1.75} />
              {candidate.location}
            </span>
            <span className="inline-flex items-center gap-1.5">
              <Mail className="h-3.5 w-3.5 text-[#A1A1AA]" strokeWidth={1.75} />
              {candidate.email}
            </span>
          </div>

          <p className="mt-3.5 line-clamp-2 text-xs leading-relaxed text-[#D4D4D8]">
            {candidate.summary}
          </p>
        </div>

        {/* ORTA: Animasyonlu Dairesel Uyumluluk Skoru */}
        <div className="flex items-center gap-5 border-y border-[#27272A] py-5 lg:col-span-3 lg:justify-center lg:border-x lg:border-y-0 lg:px-6 lg:py-2">
          <div className="relative flex h-28 w-28 shrink-0 items-center justify-center">
            <svg
              className="h-28 w-28 -rotate-90"
              viewBox="0 0 112 112"
              aria-hidden="true"
            >
              <circle
                cx="56"
                cy="56"
                r={radius}
                fill="none"
                stroke="#27272A"
                strokeWidth="7"
              />
              <motion.circle
                cx="56"
                cy="56"
                r={radius}
                fill="none"
                stroke="#14B8A6"
                strokeWidth="7"
                strokeLinecap="round"
                strokeDasharray={circumference}
                initial={{ strokeDashoffset: circumference }}
                animate={{ strokeDashoffset: targetOffset }}
                transition={{ duration: 0.95, ease: [0.22, 1, 0.36, 1] }}
              />
            </svg>
            <div className="absolute flex flex-col items-center">
              <span className="font-mono text-2xl font-semibold leading-none tabular-nums text-[#FFFFFF]">
                {displayScore}
              </span>
              <span className="mt-1 font-mono text-[11px] text-[#A1A1AA]">
                / 100
              </span>
            </div>
          </div>

          <div className="flex flex-col">
            <span className="font-mono text-[11px] uppercase tracking-wider text-[#A1A1AA]">
              {simulatedGain > 0 ? "Simüle Skor" : "Mevcut Skor"}
            </span>
            <span className="mt-1 text-sm font-semibold text-[#FFFFFF]">
              {simulatedGain > 0
                ? `+${simulatedGain} Puan Simüle`
                : candidate.overallScore >= 75
                  ? "Güçlü Uyum"
                  : candidate.overallScore >= 50
                    ? "Orta Uyum"
                    : "Geliştirilebilir"}
            </span>
            <span className="mt-1 font-mono text-[11px] text-[#5EEAD4]">
              {unlockedJobsCount > 0
                ? `+${unlockedJobsCount} uygun ilan`
                : `${suitableJobs} uygun ilan`}
            </span>
          </div>
        </div>

        {/* SAĞ: Potansiyel Skor Karşılaştırma Çubuğu */}
        <div className="flex flex-col justify-between gap-4 lg:col-span-4">
          <div>
            <div className="flex items-start justify-between gap-3">
              <div>
                <div className="inline-flex items-center gap-1.5 font-mono text-[11px] uppercase tracking-wider text-[#5EEAD4]">
                  <TrendingUp className="h-3.5 w-3.5" strokeWidth={2} />
                  <span>Gelişim Potansiyeli</span>
                </div>
                <p className="mt-1 text-sm font-medium text-[#F4F4F5]">
                  Eksik becerileri tamamlarsan potansiyel skorun:
                </p>
              </div>
              <div className="shrink-0 text-right font-mono tabular-nums">
                <span className="text-2xl font-semibold text-[#5EEAD4]">
                  {candidate.potentialScore}
                </span>
                <span className="text-xs text-[#A1A1AA]">/100</span>
              </div>
            </div>

            {/* İki Segmentli Karşılaştırma Çubuğu */}
            <div className="mt-3.5">
              <div className="relative flex h-2.5 w-full overflow-hidden rounded-sm bg-[#27272A]">
                <motion.div
                  initial={{ width: 0 }}
                  animate={{ width: `${candidate.overallScore}%` }}
                  transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
                  className="h-full bg-[#0F766E]"
                />
                <motion.div
                  initial={{ width: 0 }}
                  animate={{ width: `${potentialDelta}%` }}
                  transition={{
                    duration: 0.85,
                    delay: 0.3,
                    ease: [0.22, 1, 0.36, 1],
                  }}
                  className="h-full border-l border-[#18181B] bg-[#5EEAD4]"
                />
              </div>

              <div className="mt-2 flex items-center justify-between font-mono text-[11px]">
                <span className="text-[#D4D4D8]">
                  Mevcut:{" "}
                  <strong className="text-[#FFFFFF]">
                    {candidate.overallScore}
                  </strong>
                </span>
                <span className="text-[#5EEAD4]">
                  +{potentialDelta} Puan Potansiyel
                </span>
              </div>
            </div>
          </div>

          {/* 3 Mini Özet Metrik */}
          <div className="grid grid-cols-3 divide-x divide-[#3F3F46] rounded-md border border-[#3F3F46] bg-[#27272A] text-center">
            <div className="px-2 py-2.5">
              <div className="font-mono text-sm font-semibold tabular-nums text-[#FFFFFF]">
                {totalSkills}
              </div>
              <div className="text-[11px] text-[#D4D4D8]">Mevcut Beceri</div>
            </div>
            <div className="px-2 py-2.5">
              <div className="font-mono text-sm font-semibold tabular-nums text-[#FFFFFF]">
                {totalMissingSkills}
              </div>
              <div className="text-[11px] text-[#D4D4D8]">Eksik Beceri</div>
            </div>
            <div className="px-2 py-2.5">
              <div className="font-mono text-sm font-semibold tabular-nums text-[#5EEAD4]">
                {suitableJobs + unlockedJobsCount}
              </div>
              <div className="text-[11px] text-[#D4D4D8]">Uygun İlan</div>
            </div>
          </div>
        </div>
      </div>
    </motion.section>
  );
}
