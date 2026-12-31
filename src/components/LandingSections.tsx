"use client";

import { motion } from "framer-motion";
import {
  Upload,
  Eye,
  FileText,
  TrendingUp,
  Globe2,
  ShieldCheck,
  Check,
} from "lucide-react";

interface LandingSectionsProps {
  isLoading: boolean;
  onTriggerUpload: () => void;
  onPreviewSample: () => void;
}

const viewportConfig = { once: true, amount: 0.2 };

export function LandingSections({
  isLoading,
  onTriggerUpload,
  onPreviewSample,
}: LandingSectionsProps) {
  return (
    <div className="mx-auto flex w-full max-w-6xl flex-col gap-20 px-4 pb-12 pt-4 sm:px-6 lg:gap-24 lg:px-8">
      {/* BÖLÜM 1: SİSTEM NASIL ÇALIŞIR? (3 Adımlı Görsel Süreç — Yönlendirme Yok) */}
      <motion.section
        initial={{ opacity: 0, y: 24 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={viewportConfig}
        transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
        className="flex flex-col gap-8"
      >
        <div className="max-w-2xl">
          <span className="font-mono text-xs font-semibold uppercase tracking-wider text-[#0F766E]">
            01 · Çalışma Mantığı
          </span>
          <h2 className="mt-2 text-2xl font-semibold tracking-tight text-[#18181B] sm:text-3xl">
            Sistem nasıl çalışır?
          </h2>
          <p className="mt-2.5 text-sm leading-relaxed text-[#52525B] sm:text-base">
            Özgeçmişiniz üç adımda incelenir. Bütün hesaplar açık kurallara dayanır.
          </p>
        </div>

        <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
          {/* ADIM 01: Akıllı PDF Ayrıştırma */}
          <motion.article
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={viewportConfig}
            transition={{ duration: 0.45, delay: 0.05 }}
            className="surface-card flex flex-col overflow-hidden rounded-xl"
          >
            {/* Sürekli Hareket Eden Mini İllüstrasyon: Taranan Belge Satırları */}
            <div className="relative flex h-44 items-center justify-center border-b border-[#E4E4E7] bg-[#FAFAFA] px-6">
              <div className="relative flex h-32 w-44 flex-col justify-between overflow-hidden rounded-lg border border-[#D4D4D8] bg-[#FFFFFF] p-3.5 shadow-sm">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-1.5">
                    <FileText
                      className="h-3.5 w-3.5 text-[#0F766E]"
                      strokeWidth={1.75}
                    />
                    <span className="font-mono text-[10px] font-semibold text-[#18181B]">
                      resume.pdf
                    </span>
                  </div>
                  <span className="font-mono text-[9px] text-[#0F766E]">
                    UTF-8
                  </span>
                </div>

                <div className="space-y-1.5">
                  <div className="h-1.5 w-full rounded-sm bg-[#E4E4E7]" />
                  <div className="h-1.5 w-4/5 rounded-sm bg-[#F4F4F5]" />
                  <div className="h-1.5 w-11/12 rounded-sm bg-[#E4E4E7]" />
                </div>

                <div className="flex items-center gap-1.5">
                  {["React", "TS", "Node"].map((tag, i) => (
                    <motion.span
                      key={tag}
                      animate={{ opacity: [0.45, 1, 0.45] }}
                      transition={{
                        duration: 2.4,
                        delay: i * 0.45,
                        repeat: Infinity,
                        ease: "easeInOut",
                      }}
                      className="rounded border border-[#0F766E]/30 bg-[#ECFDF5] px-1.5 py-0.5 font-mono text-[9px] font-semibold text-[#0F766E]"
                    >
                      {tag}
                    </motion.span>
                  ))}
                </div>

                {/* Sürekli Kayan Tarama Çizgisi */}
                <motion.div
                  aria-hidden="true"
                  animate={{ top: ["8%", "88%", "8%"] }}
                  transition={{
                    duration: 2.8,
                    repeat: Infinity,
                    ease: "easeInOut",
                  }}
                  className="pointer-events-none absolute inset-x-0"
                >
                  <div className="h-[2px] w-full bg-[#0F766E]" />
                  <div className="h-5 w-full bg-gradient-to-b from-[#0F766E]/20 to-transparent" />
                </motion.div>
              </div>
            </div>

            <div className="p-6">
              <span className="font-mono text-xs font-semibold text-[#0F766E]">
                01
              </span>
              <h3 className="mt-1.5 text-base font-semibold text-[#18181B]">
                PDF Metnini Okuma
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-[#52525B]">
                PDF tarayıcınızda açılır; ad, konum, deneyim tarihleri ve teknik
                beceriler metinden çıkarılır.
              </p>
            </div>
          </motion.article>

          {/* ADIM 02: Yetkinlik & Eksik Haritalama */}
          <motion.article
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={viewportConfig}
            transition={{ duration: 0.45, delay: 0.14 }}
            className="surface-card flex flex-col overflow-hidden rounded-xl"
          >
            {/* Sürekli Hareket Eden Mini İllüstrasyon: Dolan Beceri Halkaları */}
            <div className="flex h-44 items-center justify-center gap-5 border-b border-[#E4E4E7] bg-[#FAFAFA] px-6">
              <div className="relative flex h-24 w-24 shrink-0 items-center justify-center">
                <svg
                  className="h-24 w-24 -rotate-90"
                  viewBox="0 0 96 96"
                  aria-hidden="true"
                >
                  <circle
                    cx="48"
                    cy="48"
                    r="38"
                    fill="none"
                    stroke="#E4E4E7"
                    strokeWidth="6"
                  />
                  <motion.circle
                    cx="48"
                    cy="48"
                    r="38"
                    fill="none"
                    stroke="#0F766E"
                    strokeWidth="6"
                    strokeLinecap="round"
                    strokeDasharray={238.76}
                    animate={{
                      strokeDashoffset: [238.76 * 0.45, 238.76 * 0.16, 238.76 * 0.45],
                    }}
                    transition={{
                      duration: 3.6,
                      repeat: Infinity,
                      ease: "easeInOut",
                    }}
                  />
                  <circle
                    cx="48"
                    cy="48"
                    r="26"
                    fill="none"
                    stroke="#E4E4E7"
                    strokeWidth="4"
                  />
                  <motion.circle
                    cx="48"
                    cy="48"
                    r="26"
                    fill="none"
                    stroke="#18181B"
                    strokeWidth="4"
                    strokeLinecap="round"
                    strokeDasharray={163.36}
                    animate={{
                      strokeDashoffset: [163.36 * 0.25, 163.36 * 0.52, 163.36 * 0.25],
                    }}
                    transition={{
                      duration: 3.6,
                      repeat: Infinity,
                      ease: "easeInOut",
                    }}
                  />
                </svg>
                <span className="absolute font-mono text-xs font-semibold text-[#18181B]">
                  78/94
                </span>
              </div>

              <div className="flex w-28 flex-col gap-2.5">
                {[
                  { label: "Frontend", w: ["65%", "92%", "65%"], color: "bg-[#0F766E]" },
                  { label: "Backend", w: ["52%", "78%", "52%"], color: "bg-[#18181B]" },
                  { label: "E2E Test", w: ["28%", "64%", "28%"], color: "bg-[#71717A]" },
                ].map((bar, i) => (
                  <div key={bar.label}>
                    <div className="mb-1 flex justify-between font-mono text-[9px] text-[#52525B]">
                      <span>{bar.label}</span>
                    </div>
                    <div className="h-1.5 w-full overflow-hidden rounded-sm bg-[#E4E4E7]">
                      <motion.div
                        className={`h-full ${bar.color}`}
                        animate={{ width: bar.w }}
                        transition={{
                          duration: 3.2,
                          delay: i * 0.3,
                          repeat: Infinity,
                          ease: "easeInOut",
                        }}
                      />
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="p-6">
              <span className="font-mono text-xs font-semibold text-[#0F766E]">
                02
              </span>
              <h3 className="mt-1.5 text-base font-semibold text-[#18181B]">
                Yetkinlik & Eksik Haritalama
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-[#52525B]">
                Becerileriniz 4 alanda gruplanır ve size en yakın ilanlarda eksik
                kalan beceriler listelenir.
              </p>
            </div>
          </motion.article>

          {/* ADIM 03: İlan Eşleştirme */}
          <motion.article
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={viewportConfig}
            transition={{ duration: 0.45, delay: 0.22 }}
            className="surface-card flex flex-col overflow-hidden rounded-xl"
          >
            {/* Sürekli Hareket Eden Mini İllüstrasyon: Eşleşen Şirket Kartları */}
            <div className="flex h-44 flex-col items-center justify-center gap-2.5 border-b border-[#E4E4E7] bg-[#FAFAFA] px-5">
              <motion.div
                animate={{ y: [0, -3, 0] }}
                transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
                className="flex w-full max-w-[240px] items-center justify-between rounded-md border border-[#0F766E]/35 bg-[#FFFFFF] px-3 py-2.5 shadow-sm"
              >
                <div className="flex items-center gap-2.5">
                  <span className="flex h-7 w-7 items-center justify-center rounded bg-[#18181B] font-mono text-[10px] font-semibold text-[#FFFFFF]">
                    MÇ
                  </span>
                  <div>
                    <div className="text-[11px] font-semibold text-[#18181B]">
                      Mavi Çınar Yazılım
                    </div>
                    <div className="font-mono text-[9px] text-[#71717A]">
                      Junior · Hibrit
                    </div>
                  </div>
                </div>
                <span className="rounded bg-[#ECFDF5] px-1.5 py-0.5 font-mono text-[10px] font-semibold text-[#0F766E]">
                  %86
                </span>
              </motion.div>

              <motion.div
                animate={{ y: [0, 3, 0] }}
                transition={{
                  duration: 3,
                  delay: 0.5,
                  repeat: Infinity,
                  ease: "easeInOut",
                }}
                className="flex w-full max-w-[240px] items-center justify-between rounded-md border border-[#E4E4E7] bg-[#FFFFFF] px-3 py-2.5"
              >
                <div className="flex items-center gap-2.5">
                  <span className="flex h-7 w-7 items-center justify-center rounded border border-[#E4E4E7] bg-[#F4F4F5] font-mono text-[10px] font-semibold text-[#18181B]">
                    HL
                  </span>
                  <div>
                    <div className="text-[11px] font-semibold text-[#18181B]">
                      Harbor Loop
                    </div>
                    <div className="font-mono text-[9px] text-[#71717A]">
                      Mid · Uzaktan
                    </div>
                  </div>
                </div>
                <span className="rounded bg-[#ECFDF5] px-1.5 py-0.5 font-mono text-[10px] font-semibold text-[#0F766E]">
                  %75
                </span>
              </motion.div>
            </div>

            <div className="p-6">
              <span className="font-mono text-xs font-semibold text-[#0F766E]">
                03
              </span>
              <h3 className="mt-1.5 text-base font-semibold text-[#18181B]">
                İlan Eşleştirme
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-[#52525B]">
                Becerileriniz örnek ilanların zorunlu ve tercih edilen
                gereksinimleriyle karşılaştırılıp yüzde olarak puanlanır.
              </p>
            </div>
          </motion.article>
        </div>
      </motion.section>

      {/* BÖLÜM 2: ÖNE ÇIKAN YETENEKLER (Asimetrik Bento Grid — Yönlendirme Yok) */}
      <motion.section
        initial={{ opacity: 0, y: 24 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={viewportConfig}
        transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
        className="flex flex-col gap-8"
      >
        <div className="max-w-2xl">
          <span className="font-mono text-xs font-semibold uppercase tracking-wider text-[#0F766E]">
            02 · Öne Çıkan Yetenekler
          </span>
          <h2 className="mt-2 text-2xl font-semibold tracking-tight text-[#18181B] sm:text-3xl">
            Puanın nereden geldiğini görebildiğiniz bir analiz
          </h2>
        </div>

        <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
          {/* VİTRİN 1: Uyumluluk Skoru (7 Kolon) */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={viewportConfig}
            transition={{ duration: 0.45 }}
            className="surface-card flex flex-col justify-between rounded-xl p-6 sm:p-7 lg:col-span-7"
          >
            <div>
              <div className="mb-4 inline-flex items-center gap-2 rounded-md border border-[#E4E4E7] bg-[#FAFAFA] px-2.5 py-1 font-mono text-[11px] font-medium text-[#18181B]">
                <ShieldCheck
                  className="h-3.5 w-3.5 text-[#0F766E]"
                  strokeWidth={2}
                />
                <span>Uyumluluk Skoru</span>
              </div>

              <h3 className="text-xl font-semibold tracking-tight text-[#18181B]">
                100 üzerinden şeffaf teknik puanlama mantığı
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-[#52525B]">
                Zorunlu beceriler 2, tercih edilenler 1 puan ağırlık taşır. Genel
                skor, en iyi eşleşen 3 ilanın ortalamasıdır.
              </p>
            </div>

            <div className="mt-6 rounded-lg border border-[#E4E4E7] bg-[#FAFAFA] p-5">
              <div className="mb-4 flex items-baseline justify-between">
                <span className="font-mono text-xs uppercase tracking-wider text-[#52525B]">
                  Örnek Hesaplama
                </span>
                <span className="font-mono text-xl font-semibold text-[#0F766E]">
                  80
                  <span className="text-xs font-normal text-[#71717A]">
                    /100
                  </span>
                </span>
              </div>

              <div className="space-y-3">
                {[
                  {
                    label: "Junior Java Backend Geliştirici",
                    weight: "1. ilan",
                    score: 90,
                  },
                  {
                    label: "Junior Python Geliştirici",
                    weight: "2. ilan",
                    score: 80,
                  },
                  {
                    label: "Full-Stack Engineer",
                    weight: "3. ilan",
                    score: 70,
                  },
                ].map((row) => (
                  <div key={row.label}>
                    <div className="mb-1 flex items-center justify-between text-xs">
                      <span className="font-medium text-[#18181B]">
                        {row.label}
                      </span>
                      <span className="font-mono text-[11px] text-[#52525B]">
                        {row.weight} ·{" "}
                        <strong className="text-[#0F766E]">%{row.score}</strong>
                      </span>
                    </div>
                    <div className="h-2 w-full overflow-hidden rounded-sm bg-[#E4E4E7]">
                      <motion.div
                        initial={{ width: 0 }}
                        whileInView={{ width: `${row.score}%` }}
                        viewport={viewportConfig}
                        transition={{ duration: 0.85, ease: [0.22, 1, 0.36, 1] }}
                        className="h-full bg-[#0F766E]"
                      />
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </motion.div>

          {/* VİTRİN 2: Kişiselleştirilmiş Eksik Beceri Analizi (5 Kolon) */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={viewportConfig}
            transition={{ duration: 0.45, delay: 0.1 }}
            className="surface-card flex flex-col justify-between rounded-xl p-6 sm:p-7 lg:col-span-5"
          >
            <div>
              <div className="mb-4 inline-flex items-center gap-2 rounded-md border border-[#E4E4E7] bg-[#FAFAFA] px-2.5 py-1 font-mono text-[11px] font-medium text-[#18181B]">
                <TrendingUp
                  className="h-3.5 w-3.5 text-[#0F766E]"
                  strokeWidth={2}
                />
                <span>Eksik Beceri Etki Analizi</span>
              </div>

              <h3 className="text-xl font-semibold tracking-tight text-[#18181B]">
                Hangi beceri puanını kaç artırır?
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-[#52525B]">
                Her eksik beceri eklenmiş gibi yeniden hesaplanır; skorunuza ve uygun
                ilan sayısına etkisi gösterilir.
              </p>
            </div>

            <div className="mt-6 space-y-2.5">
              {[
                { skill: "Docker", gain: "+6 Puan", jobs: "2 yeni uygun ilan", high: true },
                { skill: "Birim Test", gain: "+5 Puan", jobs: "1 yeni uygun ilan", high: true },
                { skill: "CI/CD", gain: "+3 Puan", jobs: "1 yeni uygun ilan", high: false },
                { skill: "Redis", gain: "+2 Puan", jobs: "Tercih sebebi", high: false },
              ].map((item) => (
                <div
                  key={item.skill}
                  className="flex items-center justify-between rounded-lg border border-[#E4E4E7] bg-[#FAFAFA] px-3.5 py-2.5"
                >
                  <div>
                    <div className="font-mono text-xs font-semibold text-[#18181B]">
                      {item.skill}
                    </div>
                    <div className="mt-0.5 text-[11px] text-[#71717A]">
                      {item.jobs}
                    </div>
                  </div>
                  <span
                    className={`rounded px-2 py-0.5 font-mono text-xs font-semibold ${
                      item.high
                        ? "bg-[#ECFDF5] text-[#0F766E] border border-[#0F766E]/25"
                        : "bg-[#FFFFFF] text-[#18181B] border border-[#E4E4E7]"
                    }`}
                  >
                    {item.gain}
                  </span>
                </div>
              ))}
            </div>
          </motion.div>

          {/* VİTRİN 3: Türkiye & Global Pazar Karşılaştırması (12 Kolon Geniş Vitrin) */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={viewportConfig}
            transition={{ duration: 0.45, delay: 0.14 }}
            className="surface-card grid grid-cols-1 items-center gap-8 rounded-xl p-6 sm:p-8 lg:col-span-12 lg:grid-cols-12"
          >
            <div className="lg:col-span-5">
              <div className="mb-4 inline-flex items-center gap-2 rounded-md border border-[#E4E4E7] bg-[#FAFAFA] px-2.5 py-1 font-mono text-[11px] font-medium text-[#18181B]">
                <Globe2
                  className="h-3.5 w-3.5 text-[#0F766E]"
                  strokeWidth={2}
                />
                <span>Türkiye & Global İlanlar</span>
              </div>

              <h3 className="text-xl font-semibold tracking-tight text-[#18181B] sm:text-2xl">
                Yerel ve uzaktan (remote) ilanlarla şeffaf beceri eşleştirme
              </h3>
              <p className="mt-3 text-sm leading-relaxed text-[#52525B]">
                Türkiye ve yurt dışı için hazırlanmış örnek ilanları bölgeye ve
                beceriye göre filtreleyin. İlanlardaki şirketler kurgusaldır.
              </p>

              <div className="mt-5 flex flex-wrap gap-3 font-mono text-xs text-[#18181B]">
                <span className="inline-flex items-center gap-1.5">
                  <Check className="h-3.5 w-3.5 text-[#0F766E]" strokeWidth={2.25} />
                  Bölge ve beceri filtresi
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <Check className="h-3.5 w-3.5 text-[#0F766E]" strokeWidth={2.25} />
                  Mevcut vs. Eksik etiket ayrımı
                </span>
              </div>
            </div>

            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:col-span-7">
              {/* Yerel Örnek Kart */}
              <div className="rounded-lg border border-[#E4E4E7] bg-[#FAFAFA] p-5">
                <div className="flex items-center justify-between">
                  <span className="rounded bg-[#18181B] px-2 py-0.5 font-mono text-[10px] font-semibold uppercase text-[#FFFFFF]">
                    Türkiye · Hibrit
                  </span>
                  <span className="font-mono text-xs font-semibold text-[#0F766E]">
                    %86 Eşleşme
                  </span>
                </div>
                <div className="mt-3.5 text-sm font-semibold text-[#18181B]">
                  Junior Frontend Geliştirici
                </div>
                <div className="mt-0.5 text-xs text-[#52525B]">
                  Poyraz Dijital · İzmir
                </div>
                <div className="mt-3 font-mono text-sm font-semibold text-[#18181B]">
                  Junior
                </div>
                <div className="mt-3.5 flex flex-wrap gap-1.5">
                  {["JavaScript", "React", "Git"].map((t) => (
                    <span
                      key={t}
                      className="rounded border border-[#0F766E]/25 bg-[#ECFDF5] px-2 py-0.5 font-mono text-[10px] font-medium text-[#0F766E]"
                    >
                      {t}
                    </span>
                  ))}
                  <span className="rounded border border-dashed border-[#D4D4D8] bg-[#FFFFFF] px-2 py-0.5 font-mono text-[10px] text-[#71717A]">
                    Next.js
                  </span>
                </div>
              </div>

              {/* Global Örnek Kart */}
              <div className="rounded-lg border border-[#E4E4E7] bg-[#FAFAFA] p-5">
                <div className="flex items-center justify-between">
                  <span className="rounded border border-[#0F766E]/30 bg-[#ECFDF5] px-2 py-0.5 font-mono text-[10px] font-semibold uppercase text-[#0F766E]">
                    Global · EMEA Uzaktan
                  </span>
                  <span className="font-mono text-xs font-semibold text-[#0F766E]">
                    %75 Eşleşme
                  </span>
                </div>
                <div className="mt-3.5 text-sm font-semibold text-[#18181B]">
                  Full-Stack Engineer
                </div>
                <div className="mt-0.5 text-xs text-[#52525B]">
                  Harbor Loop · Berlin / Uzaktan
                </div>
                <div className="mt-3 font-mono text-sm font-semibold text-[#18181B]">
                  Mid
                </div>
                <div className="mt-3.5 flex flex-wrap gap-1.5">
                  {["TypeScript", "React", "Node.js"].map((t) => (
                    <span
                      key={t}
                      className="rounded border border-[#0F766E]/25 bg-[#ECFDF5] px-2 py-0.5 font-mono text-[10px] font-medium text-[#0F766E]"
                    >
                      {t}
                    </span>
                  ))}
                  <span className="rounded border border-dashed border-[#D4D4D8] bg-[#FFFFFF] px-2 py-0.5 font-mono text-[10px] text-[#71717A]">
                    Docker
                  </span>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </motion.section>

      {/* BÖLÜM 3: KOYU ANTRASİT ALT ÇAĞRI ŞERİDİ (#18181B) */}
      <motion.section
        initial={{ opacity: 0, y: 24 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={viewportConfig}
        transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
        className="relative overflow-hidden rounded-xl border border-[#27272A] bg-[#18181B] px-6 py-10 text-[#FFFFFF] shadow-lg sm:px-10 sm:py-12"
      >
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -right-24 -top-24 h-64 w-64 rounded-full bg-[#0F766E]/25 blur-3xl"
        />

        <div className="relative z-10 flex flex-col items-start justify-between gap-8 lg:flex-row lg:items-center">
          <div className="max-w-2xl">
            <span className="font-mono text-xs font-medium uppercase tracking-wider text-[#5EEAD4]">
              CVLens · Anlık Analiz
            </span>
            <h2 className="mt-2.5 text-2xl font-semibold tracking-tight text-[#FFFFFF] sm:text-3xl">
              Kariyerindeki eksikleri şansa bırakma, özgeçmişini hemen analiz et
            </h2>
            <p className="mt-2.5 text-sm leading-relaxed text-[#D4D4D8]">
              PDF özgeçmişini yükle veya hazır örnek profille beceri matrisini,
              eksik yetkinlik simülatörünü ve ilan eşleşmelerini anında test et.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <motion.button
              type="button"
              disabled={isLoading}
              whileHover={{ y: -1 }}
              whileTap={{ scale: 0.985 }}
              onClick={onTriggerUpload}
              className="inline-flex cursor-pointer items-center gap-2 rounded-md bg-[#0F766E] px-5 py-3 text-sm font-medium text-[#FFFFFF] transition-colors hover:bg-[#115E59] disabled:opacity-50"
            >
              <Upload className="h-4 w-4" strokeWidth={2} />
              <span>PDF Yükle</span>
            </motion.button>

            <motion.button
              type="button"
              disabled={isLoading}
              whileHover={{ y: -1 }}
              whileTap={{ scale: 0.985 }}
              onClick={onPreviewSample}
              className="inline-flex cursor-pointer items-center gap-2 rounded-md border border-[#3F3F46] bg-[#27272A] px-5 py-3 text-sm font-medium text-[#FFFFFF] transition-colors hover:border-[#71717A] hover:bg-[#3F3F46]/70 disabled:opacity-50"
            >
              <Eye className="h-4 w-4 text-[#5EEAD4]" strokeWidth={1.75} />
              <span>Örnek Raporu İncele</span>
            </motion.button>
          </div>
        </div>
      </motion.section>

      {/* SADE FOOTER */}
      <footer className="flex flex-col items-center justify-between gap-3 border-t border-[#E4E4E7] pt-6 font-mono text-xs text-[#71717A] sm:flex-row">
        <div className="flex items-center gap-2">
          <span className="font-semibold text-[#18181B]">CVLens</span>
          <span>·</span>
          <span>v1.0 Prototip</span>
        </div>
        <div>
          © 2026 CVLens · CV Beceri Analizi ve İlan Eşleştirme
        </div>
      </footer>
    </div>
  );
}
