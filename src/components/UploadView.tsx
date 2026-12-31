"use client";

import { useState, type DragEvent } from "react";
import { motion, AnimatePresence, type Variants } from "framer-motion";
import {
  Upload,
  FileText,
  ArrowRight,
  AlertCircle,
  Check,
  ChevronRight,
  ShieldCheck,
} from "lucide-react";

interface UploadViewProps {
  isLoading: boolean;
  progress: number;
  loadingStep: string;
  loadingStepIndex: number;
  activeFileName: string | null;
  errorMessage: string | null;
  onFileDropped: (file: File | undefined) => void;
  onTriggerUpload: () => void;
  onPreviewSample: () => void;
}

const SCAN_STAGES = [
  "PDF metni okunuyor...",
  "Beceriler aranıyor...",
  "İlanlarla karşılaştırılıyor...",
];

const containerVariants: Variants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.08,
      delayChildren: 0.03,
    },
  },
};

const itemVariants: Variants = {
  hidden: { opacity: 0, y: 14 },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.45,
      ease: [0.22, 1, 0.36, 1],
    },
  },
};

export function UploadView({
  isLoading,
  progress,
  loadingStep,
  loadingStepIndex,
  activeFileName,
  errorMessage,
  onFileDropped,
  onTriggerUpload,
  onPreviewSample,
}: UploadViewProps) {
  const [isDragging, setIsDragging] = useState(false);

  const handleDragOver = (e: DragEvent<HTMLDivElement>) => {
    e.preventDefault();
    if (!isLoading) setIsDragging(true);
  };

  const handleDragLeave = (e: DragEvent<HTMLDivElement>) => {
    e.preventDefault();
    setIsDragging(false);
  };

  const handleDrop = (e: DragEvent<HTMLDivElement>) => {
    e.preventDefault();
    setIsDragging(false);
    if (isLoading) return;
    onFileDropped(e.dataTransfer.files?.[0]);
  };

  return (
    <section className="mx-auto flex w-full max-w-6xl items-center px-4 pb-16 pt-12 sm:px-6 lg:min-h-[calc(100vh-5rem)] lg:px-8 lg:pb-20 lg:pt-14">
      <motion.div
        variants={containerVariants}
        initial="hidden"
        animate="visible"
        className="grid w-full grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-12"
      >
        {/* SOL TARAF: Net Başlık, Kısa Açıklama, Örnek CV ile Test Et, 3 Adımlı Sade Şerit */}
        <div className="flex flex-col lg:col-span-6">
          <motion.div
            variants={itemVariants}
            className="mb-5 inline-flex w-fit items-center gap-2 rounded-md border border-[#E4E4E7] bg-[#FFFFFF]/95 px-3 py-1.5 font-mono text-xs text-[#52525B] shadow-[0_2px_8px_rgba(0,0,0,0.03)]"
          >
            <span className="relative flex h-2 w-2">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[#0F766E] opacity-65" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-[#0F766E]" />
            </span>
            <span>CV Beceri Analizi</span>
          </motion.div>

          <motion.h1
            variants={itemVariants}
            className="text-4xl font-semibold tracking-tight text-[#18181B] sm:text-[48px] sm:leading-[1.08]"
          >
            Özgeçmişinizi saniyeler içinde{" "}
            <span className="text-[#0F766E]">beceri ve rol matrisine</span>{" "}
            dönüştürün.
          </motion.h1>

          <motion.p
            variants={itemVariants}
            className="mt-5 max-w-lg text-base leading-relaxed text-[#52525B]"
          >
            PDF özgeçmişinizi yükleyin; teknik yetkinlik profilinizi, kritik
            beceri açıklarınızı ve örnek ilanlarla eşleşmenizi tek ekranda
            inceleyin.
          </motion.p>

          {/* Ana Test Butonu */}
          <motion.div
            variants={itemVariants}
            className="mt-8 flex flex-wrap items-center gap-3"
          >
            <motion.button
              type="button"
              disabled={isLoading}
              whileHover={{ y: -1 }}
              whileTap={{ scale: 0.985 }}
              onClick={onPreviewSample}
              className="group inline-flex cursor-pointer items-center justify-center gap-2 rounded-md bg-[#0F766E] px-6 py-3 text-sm font-medium text-[#FFFFFF] shadow-sm transition-colors hover:bg-[#115E59] disabled:cursor-not-allowed disabled:opacity-50"
            >
              <span>Örnek CV ile Test Et</span>
              <ArrowRight
                className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5"
                strokeWidth={2}
              />
            </motion.button>
          </motion.div>

          {/* 3 Küçük Adımda Sade Akış Şeridi */}
          <motion.div
            variants={itemVariants}
            className="mt-9 flex flex-wrap items-center gap-2 rounded-lg border border-[#E4E4E7] bg-[#FFFFFF]/95 px-4 py-3 font-mono text-xs text-[#18181B] shadow-[0_2px_10px_rgba(0,0,0,0.03)]"
          >
            <span className="inline-flex items-center gap-1.5 font-medium">
              <span className="flex h-5 w-5 items-center justify-center rounded bg-[#18181B] text-[10px] font-semibold text-[#FFFFFF]">
                1
              </span>
              PDF Yükle
            </span>
            <ChevronRight className="h-3.5 w-3.5 text-[#A1A1AA]" />
            <span className="inline-flex items-center gap-1.5 font-medium">
              <span className="flex h-5 w-5 items-center justify-center rounded bg-[#0F766E] text-[10px] font-semibold text-[#FFFFFF]">
                2
              </span>
              Becerileri Bul
            </span>
            <ChevronRight className="h-3.5 w-3.5 text-[#A1A1AA]" />
            <span className="inline-flex items-center gap-1.5 font-medium">
              <span className="flex h-5 w-5 items-center justify-center rounded border border-[#E4E4E7] bg-[#F4F4F5] text-[10px] font-semibold text-[#18181B]">
                3
              </span>
              Eksik & İlan Eşleşmesi
            </span>
          </motion.div>
        </div>

        {/* SAĞ TARAF: Hafif Animasyonlu Derinlik Çerçeveli PDF Sürükle-Bırak Kartı */}
        <motion.div variants={itemVariants} className="lg:col-span-6">
          <div className="relative">
            {/* Çok hafif nefes alan zümrüt derinlik halesi */}
            <motion.div
              aria-hidden="true"
              animate={{
                opacity: [0.45, 0.75, 0.45],
                scale: [0.99, 1.01, 0.99],
              }}
              transition={{
                duration: 6,
                repeat: Infinity,
                ease: "easeInOut",
              }}
              className="pointer-events-none absolute -inset-2.5 -z-10 rounded-2xl bg-gradient-to-br from-[#0F766E]/10 via-[#FFFFFF]/40 to-[#18181B]/10 blur-xl"
            />

            <div className="surface-card overflow-hidden rounded-xl shadow-[0_12px_36px_-12px_rgba(24,24,27,0.12)]">
              <div className="flex items-center justify-between border-b border-[#E4E4E7] bg-[#FAFAFA] px-5 py-3.5">
                <div className="flex items-center gap-2.5">
                  <div className="flex items-center gap-1.5" aria-hidden="true">
                    <span className="h-2.5 w-2.5 rounded-full bg-[#D4D4D8]" />
                    <span className="h-2.5 w-2.5 rounded-full bg-[#D4D4D8]" />
                    <span className="h-2.5 w-2.5 rounded-full bg-[#0F766E]" />
                  </div>
                  <span className="font-mono text-xs font-medium text-[#18181B]">
                    {isLoading ? "cv-tarama.aktif" : "pdf-yukle.dropzone"}
                  </span>
                </div>
                <span className="rounded border border-[#E4E4E7] bg-[#FFFFFF] px-2 py-0.5 font-mono text-[10px] font-medium uppercase text-[#52525B]">
                  PDF · Maks 5 MB
                </span>
              </div>

              <div className="p-5 sm:p-6">
                <AnimatePresence mode="wait">
                  {isLoading ? (
                    <motion.div
                      key="scanning"
                      initial={{ opacity: 0, y: 8 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -8 }}
                      transition={{ duration: 0.25 }}
                      className="flex min-h-[330px] flex-col items-center justify-center rounded-lg border border-[#E4E4E7] bg-[#FAFAFA] px-6 py-8"
                    >
                      {/* Zümrüt Lazer Tarama Çizgili Belge */}
                      <div className="relative mb-6 flex h-36 w-28 flex-col justify-between overflow-hidden rounded-md border border-[#D4D4D8] bg-[#FFFFFF] p-3.5 shadow-sm">
                        <div className="space-y-2">
                          <div className="flex items-center justify-between">
                            <div className="h-2 w-10 rounded-sm bg-[#18181B]" />
                            <FileText
                              className="h-3.5 w-3.5 text-[#0F766E]"
                              strokeWidth={1.75}
                            />
                          </div>
                          <div className="h-1.5 w-14 rounded-sm bg-[#E4E4E7]" />
                        </div>
                        <div className="space-y-1.5">
                          <div className="h-1.5 w-full rounded-sm bg-[#F4F4F5]" />
                          <div className="h-1.5 w-5/6 rounded-sm bg-[#F4F4F5]" />
                          <div className="flex gap-1 pt-1">
                            <div className="h-2 w-6 rounded-sm border border-[#0F766E]/30 bg-[#ECFDF5]" />
                            <div className="h-2 w-7 rounded-sm border border-[#0F766E]/30 bg-[#ECFDF5]" />
                          </div>
                        </div>
                        <div className="space-y-1.5">
                          <div className="h-1.5 w-full rounded-sm bg-[#F4F4F5]" />
                          <div className="h-1.5 w-2/3 rounded-sm bg-[#F4F4F5]" />
                        </div>

                        <motion.div
                          aria-hidden="true"
                          initial={{ top: "4%" }}
                          animate={{ top: ["4%", "90%", "4%"] }}
                          transition={{
                            duration: 1.35,
                            repeat: Infinity,
                            ease: "easeInOut",
                          }}
                          className="pointer-events-none absolute inset-x-0 z-10"
                        >
                          <div className="h-[2px] w-full bg-[#0F766E]" />
                          <div className="h-6 w-full bg-gradient-to-b from-[#0F766E]/25 to-transparent" />
                        </motion.div>
                      </div>

                      <div className="w-full max-w-sm">
                        <div className="mb-2 flex items-center justify-between gap-2">
                          <span className="truncate font-mono text-xs font-medium text-[#18181B]">
                            {activeFileName ?? "ornek_cv.pdf"}
                          </span>
                          <span className="font-mono text-xs font-semibold tabular-nums text-[#0F766E]">
                            %{progress}
                          </span>
                        </div>

                        <div className="h-1.5 w-full overflow-hidden rounded-sm bg-[#E4E4E7]">
                          <motion.div
                            className="h-full bg-[#0F766E]"
                            initial={{ width: "8%" }}
                            animate={{ width: `${progress}%` }}
                            transition={{ duration: 0.25, ease: "easeOut" }}
                          />
                        </div>

                        <div className="mt-4 space-y-2">
                          {SCAN_STAGES.map((stageLabel, idx) => {
                            const isCompleted = idx < loadingStepIndex;
                            const isCurrent = idx === loadingStepIndex;
                            return (
                              <div
                                key={stageLabel}
                                className={`flex items-center justify-between font-mono text-xs transition-colors ${
                                  isCurrent
                                    ? "font-medium text-[#18181B]"
                                    : isCompleted
                                      ? "text-[#0F766E]"
                                      : "text-[#71717A]"
                                }`}
                              >
                                <div className="flex items-center gap-2">
                                  {isCompleted ? (
                                    <Check
                                      className="h-3.5 w-3.5 text-[#0F766E]"
                                      strokeWidth={2.25}
                                    />
                                  ) : (
                                    <span
                                      className={`h-1.5 w-1.5 rounded-full ${
                                        isCurrent
                                          ? "animate-pulse bg-[#0F766E]"
                                          : "bg-[#D4D4D8]"
                                      }`}
                                    />
                                  )}
                                  <span>{stageLabel}</span>
                                </div>
                                <span className="text-[10px]">
                                  {isCompleted
                                    ? "OK"
                                    : isCurrent
                                      ? "RUN"
                                      : "WAIT"}
                                </span>
                              </div>
                            );
                          })}
                        </div>
                        <p className="sr-only" aria-live="polite">
                          {loadingStep}
                        </p>
                      </div>
                    </motion.div>
                  ) : (
                    <motion.div
                      key="dropzone"
                      initial={{ opacity: 0 }}
                      animate={{
                        opacity: 1,
                        scale: isDragging ? 1.015 : 1,
                      }}
                      exit={{ opacity: 0, scale: 0.985 }}
                      transition={{
                        type: "spring",
                        stiffness: 380,
                        damping: 26,
                      }}
                      role="button"
                      tabIndex={0}
                      onClick={onTriggerUpload}
                      onKeyDown={(e) => {
                        if (e.key === "Enter" || e.key === " ") {
                          e.preventDefault();
                          onTriggerUpload();
                        }
                      }}
                      onDragOver={handleDragOver}
                      onDragLeave={handleDragLeave}
                      onDrop={handleDrop}
                      className={`group flex min-h-[330px] cursor-pointer flex-col items-center justify-center rounded-lg border-2 border-dashed px-6 py-12 text-center transition-colors ${
                        isDragging
                          ? "border-[#0F766E] bg-[#ECFDF5]"
                          : "border-[#D4D4D8] bg-[#FAFAFA] hover:border-[#0F766E] hover:bg-[#ECFDF5]/40"
                      }`}
                    >
                      <motion.div
                        animate={{
                          y: isDragging ? -7 : 0,
                          scale: isDragging ? 1.12 : 1,
                        }}
                        transition={{
                          type: "spring",
                          stiffness: 420,
                          damping: 18,
                        }}
                        className={`mb-5 flex h-14 w-14 items-center justify-center rounded-lg border transition-colors ${
                          isDragging
                            ? "border-[#0F766E] bg-[#0F766E] text-[#FFFFFF]"
                            : "border-[#E4E4E7] bg-[#FFFFFF] text-[#18181B] shadow-sm group-hover:border-[#0F766E] group-hover:bg-[#18181B] group-hover:text-[#FFFFFF]"
                        }`}
                      >
                        <Upload className="h-6 w-6" strokeWidth={1.75} />
                      </motion.div>

                      <p className="text-base font-semibold text-[#18181B]">
                        {isDragging
                          ? "PDF dosyasını buraya bırakın"
                          : "PDF özgeçmişinizi buraya sürükleyin"}
                      </p>
                      <p className="mt-2 text-sm text-[#52525B]">
                        veya bilgisayarınızdan{" "}
                        <span className="font-semibold text-[#0F766E] underline decoration-[#0F766E]/40 underline-offset-4">
                          PDF dosyası seçin
                        </span>
                      </p>

                      <div className="mt-7 flex flex-wrap items-center justify-center gap-2 font-mono text-xs text-[#52525B]">
                        <span className="rounded border border-[#E4E4E7] bg-[#FFFFFF] px-3 py-1">
                          Yalnızca .PDF
                        </span>
                        <span className="rounded border border-[#E4E4E7] bg-[#FFFFFF] px-3 py-1">
                          Maks. 5 MB
                        </span>
                        <span className="rounded border border-[#E4E4E7] bg-[#FFFFFF] px-3 py-1">
                          Metin Tabanlı
                        </span>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>

                {errorMessage && (
                  <div className="mt-3 flex items-center gap-2 rounded-md border border-[#E4E4E7] bg-[#FAFAFA] px-3.5 py-2.5 text-xs font-medium text-[#18181B]">
                    <AlertCircle
                      className="h-4 w-4 shrink-0 text-[#0F766E]"
                      strokeWidth={1.75}
                    />
                    <span>{errorMessage}</span>
                  </div>
                )}
              </div>
            </div>

            {/* Kartın Altındaki Bilgi Şeridi */}
            <div className="mt-3 flex items-center justify-center gap-2 font-mono text-xs text-[#52525B]">
              <ShieldCheck className="h-3.5 w-3.5 text-[#0F766E]" strokeWidth={1.75} />
              <span>
                Dosyanız tarayıcınızda işlenir, hiçbir sunucuya gönderilmez.
              </span>
            </div>
          </div>
        </motion.div>
      </motion.div>
    </section>
  );
}
