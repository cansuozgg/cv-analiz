"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import type { JobMatch } from "@/types/analysis";
import {
  X,
  Building2,
  MapPin,
  Check,
  Minus,
  Copy,
  CheckCircle2,
  Briefcase,
} from "lucide-react";

interface JobDetailDrawerProps {
  job: JobMatch | null;
  onClose: () => void;
}

export function JobDetailDrawer({ job, onClose }: JobDetailDrawerProps) {
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    if (!job) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [job, onClose]);

  const handleCopySummary = () => {
    if (!job) return;
    const text = `${job.title} — ${job.company} (%${job.matchPercentage} Eşleşme)\nSeviye: ${job.level}\nEşleşen: ${job.matchedSkills.join(", ")}\nEksik: ${job.missingSkills.join(", ")}`;
    navigator.clipboard?.writeText(text);
    setCopied(true);
    window.setTimeout(() => setCopied(false), 1800);
  };

  return (
    <AnimatePresence>
      {job && (
        <div
          className="fixed inset-0 z-50 flex justify-end"
          role="dialog"
          aria-modal="true"
          aria-label={`${job.title} ilan detayları`}
        >
          {/* Arka Plan Overlay */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            onClick={onClose}
            className="fixed inset-0 bg-[#18181B]/25 backdrop-blur-[2px]"
          />

          {/* Sağdan Kayan Drawer Paneli */}
          <motion.div
            initial={{ x: "100%" }}
            animate={{ x: 0 }}
            exit={{ x: "100%" }}
            transition={{ type: "spring", stiffness: 360, damping: 34 }}
            className="relative z-10 flex h-full w-full max-w-lg flex-col border-l border-[#E4E4E7] bg-[#FFFFFF]"
          >
            {/* Üst Başlık */}
            <div className="flex items-center justify-between border-b border-[#E4E4E7] px-6 py-4">
              <div className="flex items-center gap-2 font-mono text-xs text-[#71717A]">
                <Briefcase className="h-3.5 w-3.5 text-[#0F766E]" strokeWidth={1.75} />
                <span>İLAN DETAYI</span>
                <span className="text-[#D4D4D8]">/</span>
                <span className="uppercase">{job.region}</span>
              </div>
              <button
                type="button"
                onClick={onClose}
                aria-label="Paneli kapat"
                className="flex h-8 w-8 cursor-pointer items-center justify-center rounded-md border border-[#E4E4E7] bg-[#FFFFFF] text-[#71717A] transition-colors hover:border-[#18181B] hover:text-[#18181B]"
              >
                <X className="h-4 w-4" strokeWidth={1.75} />
              </button>
            </div>

            {/* Kaydırılabilir İçerik */}
            <div className="flex-1 space-y-6 overflow-y-auto p-6">
              {/* Pozisyon & Şirket Özeti */}
              <div>
                <div className="flex items-start justify-between gap-3">
                  <div>
                    <h3 className="text-xl font-semibold tracking-tight text-[#18181B]">
                      {job.title}
                    </h3>
                    <div className="mt-2 flex flex-wrap items-center gap-x-4 gap-y-1.5 text-sm text-[#71717A]">
                      <span className="inline-flex items-center gap-1.5 font-medium text-[#18181B]">
                        <Building2
                          className="h-4 w-4 text-[#A1A1AA]"
                          strokeWidth={1.75}
                        />
                        {job.company}
                      </span>
                      <span className="inline-flex items-center gap-1.5">
                        <MapPin
                          className="h-4 w-4 text-[#A1A1AA]"
                          strokeWidth={1.75}
                        />
                        {job.location} · {job.workModel}
                      </span>
                    </div>
                  </div>
                </div>

                <div className="mt-4 inline-flex items-center rounded-md border border-[#E4E4E7] bg-[#FAFAFA] px-3 py-1.5 font-mono text-sm font-medium text-[#18181B]">
                  {job.level}
                </div>
              </div>

              {/* Eşleşme Skoru Çubuğu */}
              <div className="rounded-lg border border-[#E4E4E7] bg-[#FAFAFA] p-4">
                <div className="flex items-baseline justify-between">
                  <span className="text-sm font-medium text-[#18181B]">
                    Profil Eşleşme Oranı
                  </span>
                  <span className="font-mono text-lg font-semibold tabular-nums text-[#0F766E]">
                    %{job.matchPercentage}
                  </span>
                </div>
                <div className="mt-2.5 h-2 w-full overflow-hidden rounded-sm bg-[#E4E4E7]">
                  <motion.div
                    initial={{ width: 0 }}
                    animate={{ width: `${job.matchPercentage}%` }}
                    transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
                    className="h-full bg-[#0F766E]"
                  />
                </div>
                <p className="mt-2.5 text-xs leading-relaxed text-[#71717A]">
                  Aranan{" "}
                  <span className="font-mono font-medium text-[#18181B]">
                    {job.matchedSkills.length + job.missingSkills.length}
                  </span>{" "}
                  teknik gereksinimden{" "}
                  <span className="font-mono font-medium text-[#0F766E]">
                    {job.matchedSkills.length}
                  </span>{" "}
                  tanesi özgeçmişinizle doğrudan eşleşiyor.
                </p>
              </div>

              {/* Tüm Eşleşen Beceriler */}
              <div>
                <div className="mb-3 flex items-center justify-between">
                  <span className="inline-flex items-center gap-1.5 font-mono text-xs font-medium uppercase tracking-wider text-[#0F766E]">
                    <Check className="h-3.5 w-3.5" strokeWidth={2.25} />
                    Adayda Mevcut Beceriler
                  </span>
                  <span className="font-mono text-xs text-[#71717A]">
                    {job.matchedSkills.length}
                  </span>
                </div>
                <div className="flex flex-wrap gap-2">
                  {job.matchedSkills.map((skill) => (
                    <span
                      key={skill}
                      className="rounded-md border border-[#0F766E]/30 bg-[#0F766E]/[0.08] px-2.5 py-1 font-mono text-xs font-medium text-[#0F766E]"
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              </div>

              {/* Tüm Eksik Beceriler */}
              <div>
                <div className="mb-3 flex items-center justify-between">
                  <span className="inline-flex items-center gap-1.5 font-mono text-xs font-medium uppercase tracking-wider text-[#71717A]">
                    <Minus className="h-3.5 w-3.5" strokeWidth={2.25} />
                    Eksik / Geliştirilmesi Gerekenler
                  </span>
                  <span className="font-mono text-xs text-[#71717A]">
                    {job.missingSkills.length}
                  </span>
                </div>
                <div className="flex flex-wrap gap-2">
                  {job.missingSkills.map((skill) => (
                    <span
                      key={skill}
                      className="rounded-md border border-dashed border-[#D4D4D8] bg-[#FAFAFA] px-2.5 py-1 font-mono text-xs text-[#71717A]"
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              </div>

              {/* Başvuru Özeti */}
              <div className="rounded-lg border border-[#E4E4E7] bg-[#FFFFFF] p-4">
                <h4 className="font-mono text-xs font-semibold uppercase tracking-wider text-[#18181B]">
                  Başvuru Özeti
                </h4>
                <ul className="mt-3 space-y-2.5 text-sm leading-relaxed text-[#52525B]">
                  <li className="flex items-start gap-2.5">
                    <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-[#0F766E]" />
                    <span>
                      <strong className="font-medium text-[#18181B]">
                        Güçlü Yön:
                      </strong>{" "}
                      {job.matchedSkills.slice(0, 3).join(", ")} becerileriniz bu
                      ilanda aranıyor.
                    </span>
                  </li>
                  {job.missingSkills.length > 0 && (
                  <li className="flex items-start gap-2.5">
                    <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-[#A1A1AA]" />
                    <span>
                      <strong className="font-medium text-[#18181B]">
                        Ön Yazı Odağı:
                      </strong>{" "}
                      Başvuruda özellikle{" "}
                      <span className="font-mono text-xs text-[#18181B]">
                        {job.missingSkills[0]}
                      </span>{" "}
                      konusundaki öğrenme planınızı veya yan proje deneyiminizi
                      kısaca vurgulayın.
                    </span>
                  </li>
                  )}
                </ul>
              </div>
            </div>

            {/* Alt Aksiyon Barı */}
            <div className="flex items-center justify-between gap-3 border-t border-[#E4E4E7] bg-[#FAFAFA]/80 px-6 py-4">
              <button
                type="button"
                onClick={handleCopySummary}
                className="inline-flex cursor-pointer items-center gap-2 rounded-md border border-[#E4E4E7] bg-[#FFFFFF] px-4 py-2 text-xs font-medium text-[#18181B] transition-colors hover:border-[#18181B]"
              >
                {copied ? (
                  <>
                    <CheckCircle2
                      className="h-3.5 w-3.5 text-[#0F766E]"
                      strokeWidth={2}
                    />
                    <span>Özet Kopyalandı</span>
                  </>
                ) : (
                  <>
                    <Copy className="h-3.5 w-3.5 text-[#71717A]" strokeWidth={1.75} />
                    <span>Özeti Kopyala</span>
                  </>
                )}
              </button>

              <button
                type="button"
                onClick={onClose}
                className="inline-flex cursor-pointer items-center justify-center rounded-md bg-[#0F766E] px-5 py-2 text-xs font-medium text-[#FFFFFF] transition-colors hover:bg-[#0D655E]"
              >
                Listeye Dön
              </button>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
