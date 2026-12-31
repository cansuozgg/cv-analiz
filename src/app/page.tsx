"use client";

import { useRef, useState, type ChangeEvent } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { SAMPLE_CV_FILE_NAME, SAMPLE_CV_TEXT } from "@/data/sampleCv";
import { analyzeCv, simulate, SUITABLE_THRESHOLD } from "@/lib/analyze";
import { CvReadError, extractPdfText } from "@/lib/pdf";
import type { AnalysisResult } from "@/types/analysis";
import { AnimatedBackground } from "@/components/AnimatedBackground";
import { Header } from "@/components/Header";
import { UploadView } from "@/components/UploadView";
import { LandingSections } from "@/components/LandingSections";
import { AnalysisHeroBanner } from "@/components/AnalysisHeroBanner";
import { CandidateSidebar } from "@/components/CandidateSidebar";
import { CareerActions } from "@/components/CareerActions";
import { JobMatches } from "@/components/JobMatches";
import { SkillsAnalysisTab } from "@/components/SkillsAnalysisTab";

type AppStage = "upload" | "analysis";
type WorkspaceTab = "jobs" | "skills" | "plan";

const LOADING_STEPS = [
  "PDF metni okunuyor...",
  "Beceriler aranıyor...",
  "İlanlarla karşılaştırılıyor...",
];

export default function HomePage() {
  const [stage, setStage] = useState<AppStage>("upload");
  const [activeTab, setActiveTab] = useState<WorkspaceTab>("jobs");
  const [analysis, setAnalysis] = useState<AnalysisResult | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [progress, setProgress] = useState(0);
  const [loadingStepIndex, setLoadingStepIndex] = useState(0);
  const [fileName, setFileName] = useState<string | null>(null);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);

  // Analiz içi interaktif state'ler
  const [activeSkillFilter, setActiveSkillFilter] = useState<string | null>(
    null
  );
  const [selectedGapIds, setSelectedGapIds] = useState<string[]>([]);

  const fileInputRef = useRef<HTMLInputElement>(null);

  // Her analizin sıra numarası. Kullanıcı sıfırlarsa eski analizin sonucu yok sayılır.
  const runIdRef = useRef(0);

  const runAnalysis = async (
    selectedFileName: string,
    readText: () => Promise<string>
  ) => {
    const runId = ++runIdRef.current;
    const showStep = async (stepIndex: number, value: number) => {
      setLoadingStepIndex(stepIndex);
      setProgress(value);
      // Adımın ekranda görünmesi için kısa bir bekleme.
      await new Promise((resolve) => window.setTimeout(resolve, 250));
    };

    setErrorMessage(null);
    setFileName(selectedFileName);
    setIsLoading(true);
    window.scrollTo({ top: 0, behavior: "smooth" });

    try {
      await showStep(0, 20);
      const text = await readText();
      await showStep(1, 60);
      const result = analyzeCv(text, selectedFileName);
      await showStep(2, 90);
      if (runId !== runIdRef.current) return;

      if (result.skills.length === 0) {
        throw new CvReadError(
          "Bu PDF'te tanınan bir teknik beceri bulunamadı. Bir yazılım özgeçmişi yükleyin."
        );
      }

      setAnalysis(result);
      setActiveTab("jobs");
      setActiveSkillFilter(null);
      setSelectedGapIds([]);
      setStage("analysis");
      window.scrollTo({ top: 0, behavior: "smooth" });
    } catch (error) {
      if (runId !== runIdRef.current) return;
      setFileName(null);
      setErrorMessage(
        error instanceof CvReadError
          ? error.message
          : "Analiz sırasında beklenmeyen bir hata oluştu."
      );
    } finally {
      if (runId === runIdRef.current) setIsLoading(false);
    }
  };

  const handlePreviewSample = () =>
    runAnalysis(SAMPLE_CV_FILE_NAME, async () => SAMPLE_CV_TEXT);

  const handleFileObject = (file: File | undefined) => {
    if (!file) return;
    const isPdf =
      file.type === "application/pdf" ||
      file.name.toLowerCase().endsWith(".pdf");

    if (!isPdf) {
      setErrorMessage("Yalnızca .pdf uzantılı özgeçmiş dosyaları desteklenir.");
      return;
    }

    runAnalysis(file.name, () => extractPdfText(file));
  };

  const handleInputChange = (e: ChangeEvent<HTMLInputElement>) => {
    handleFileObject(e.target.files?.[0]);
    e.target.value = "";
  };

  const handleTriggerUpload = () => {
    if (isLoading) return;
    fileInputRef.current?.click();
  };

  const handleReset = () => {
    runIdRef.current++;
    setAnalysis(null);
    setIsLoading(false);
    setProgress(0);
    setLoadingStepIndex(0);
    setFileName(null);
    setErrorMessage(null);
    setActiveSkillFilter(null);
    setSelectedGapIds([]);
    setStage("upload");
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const handleToggleGap = (id: string) => {
    setSelectedGapIds((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  const handleSelectSkillFilter = (skill: string | null) => {
    setActiveSkillFilter(skill);
    if (skill) {
      setActiveTab("jobs");
    }
  };

  const activeStepLabel =
    LOADING_STEPS[Math.min(loadingStepIndex, LOADING_STEPS.length - 1)];

  const { scoreGain, unlockedJobs } = analysis
    ? simulate(analysis.skills, selectedGapIds)
    : { scoreGain: 0, unlockedJobs: 0 };

  const tabs: { id: WorkspaceTab; label: string; count?: number }[] = [
    {
      id: "jobs",
      label: "Eşleşen İlanlar",
      count: analysis?.jobMatches.length,
    },
    {
      id: "skills",
      label: "Beceri & Eksik Analizi",
      count: analysis?.missingSkills.length,
    },
    {
      id: "plan",
      label: "Kariyer Aksiyon Planı",
    },
  ];

  return (
    <div className="relative flex min-h-screen flex-col text-[#18181B]">
      {/* Akışkan Işık Dalgası (Animated Fluid Aurora Mesh) — z-0 */}
      <AnimatedBackground />

      {/* Ortak Gizli PDF Dosya Seçici (Header, Hero ve Alt CTA için) */}
      <input
        ref={fileInputRef}
        type="file"
        accept=".pdf,application/pdf"
        onChange={handleInputChange}
        className="hidden"
        aria-label="PDF özgeçmiş dosyası seç"
      />

      {/* Tüm Sayfa İçerikleri — relative z-10 */}
      <div className="relative z-10 flex min-h-screen flex-col">
        <Header
          stage={stage}
          fileName={fileName}
          isLoading={isLoading}
          onReset={handleReset}
          onPreviewSample={handlePreviewSample}
          onTriggerUpload={handleTriggerUpload}
        />

        <AnimatePresence mode="wait">
          {stage === "upload" || !analysis ? (
            <motion.main
              key="stage-upload"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
              className="flex flex-1 flex-col"
            >
              <UploadView
                isLoading={isLoading}
                progress={progress}
                loadingStep={activeStepLabel}
                loadingStepIndex={loadingStepIndex}
                activeFileName={fileName}
                errorMessage={errorMessage}
                onFileDropped={handleFileObject}
                onTriggerUpload={handleTriggerUpload}
                onPreviewSample={handlePreviewSample}
              />

              <LandingSections
                isLoading={isLoading}
                onTriggerUpload={handleTriggerUpload}
                onPreviewSample={handlePreviewSample}
              />
            </motion.main>
          ) : (
            <motion.main
              key="stage-analysis"
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
              className="mx-auto flex w-full max-w-7xl flex-1 flex-col gap-6 px-4 py-7 sm:px-6 lg:px-8"
            >
              {/* ÜST ÖZET ŞERİDİ: Yüksek Kontrastlı Koyu Antrasit Hero Banner */}
              <AnalysisHeroBanner
                candidate={analysis.candidate}
                totalSkills={analysis.skills.length}
                totalMissingSkills={analysis.missingSkills.length}
                suitableJobs={
                  analysis.jobMatches.filter(
                    (job) => job.matchPercentage >= SUITABLE_THRESHOLD
                  ).length
                }
                simulatedGain={scoreGain}
                unlockedJobsCount={unlockedJobs}
              />

              {/* ANA İKİ KOLONLU İSTİHBARAT PANELİ */}
              <div className="grid grid-cols-1 items-start gap-6 lg:grid-cols-[360px_1fr]">
                {/* Sol Kolon: Yetkinlik Radar/Bar Grafiği & İnteraktif Beceri Filtreleri */}
                <CandidateSidebar
                  competencies={analysis.competencies}
                  skillCategories={analysis.skillCategories}
                  activeSkillFilter={activeSkillFilter}
                  onSelectSkillFilter={handleSelectSkillFilter}
                />

                {/* Sağ Kolon: 3 Sekmeli İlan ve Gelişim Merkezi */}
                <div className="flex min-w-0 flex-col gap-5">
                  <div
                    role="tablist"
                    aria-label="Analiz bölümleri"
                    className="surface-card flex items-center gap-1 overflow-x-auto rounded-lg p-1.5"
                  >
                    {tabs.map((tab) => {
                      const isActive = activeTab === tab.id;
                      return (
                        <button
                          key={tab.id}
                          type="button"
                          role="tab"
                          aria-selected={isActive}
                          onClick={() => setActiveTab(tab.id)}
                          className={`relative inline-flex shrink-0 cursor-pointer items-center gap-2 rounded-md px-4 py-2.5 text-sm font-medium transition-colors ${
                            isActive
                              ? "text-[#FFFFFF]"
                              : "text-[#52525B] hover:text-[#18181B]"
                          }`}
                        >
                          {isActive && (
                            <motion.span
                              layoutId="active-workspace-tab"
                              transition={{
                                type: "spring",
                                stiffness: 420,
                                damping: 34,
                              }}
                              className="absolute inset-0 rounded-md bg-[#18181B]"
                            />
                          )}
                          <span className="relative z-10">{tab.label}</span>
                          {typeof tab.count === "number" && (
                            <span
                              className={`relative z-10 rounded px-1.5 py-0.5 font-mono text-[11px] ${
                                isActive
                                  ? "bg-[#0F766E] text-[#ECFDF5]"
                                  : "bg-[#F4F4F5] text-[#52525B]"
                              }`}
                            >
                              {tab.count}
                            </span>
                          )}
                        </button>
                      );
                    })}
                  </div>

                  {/* Sekmeler Arası Yumuşak Geçiş (AnimatePresence) */}
                  <AnimatePresence mode="wait">
                    {activeTab === "jobs" && (
                      <motion.div
                        key="tab-jobs"
                        initial={{ opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -8 }}
                        transition={{ duration: 0.26, ease: [0.22, 1, 0.36, 1] }}
                      >
                        <JobMatches
                          jobs={analysis.jobMatches}
                          activeSkillFilter={activeSkillFilter}
                          onClearSkillFilter={() => setActiveSkillFilter(null)}
                        />
                      </motion.div>
                    )}

                    {activeTab === "skills" && (
                      <motion.div
                        key="tab-skills"
                        initial={{ opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -8 }}
                        transition={{ duration: 0.26, ease: [0.22, 1, 0.36, 1] }}
                      >
                        <SkillsAnalysisTab
                          baseScore={analysis.candidate.overallScore}
                          skillCategories={analysis.skillCategories}
                          missingSkills={analysis.missingSkills}
                          selectedGapIds={selectedGapIds}
                          simulatedGain={scoreGain}
                          unlockedJobsCount={unlockedJobs}
                          onToggleGap={handleToggleGap}
                          onSelectAllGaps={() =>
                            setSelectedGapIds(
                              analysis.missingSkills.map((g) => g.id)
                            )
                          }
                          onResetGaps={() => setSelectedGapIds([])}
                        />
                      </motion.div>
                    )}

                    {activeTab === "plan" && (
                      <motion.div
                        key="tab-plan"
                        initial={{ opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -8 }}
                        transition={{ duration: 0.26, ease: [0.22, 1, 0.36, 1] }}
                      >
                        <CareerActions
                          actions={analysis.careerActions}
                          baseScore={analysis.candidate.overallScore}
                          targetScore={
                            analysis.candidate.overallScore +
                            simulate(
                              analysis.skills,
                              analysis.careerActions.map((a) => a.targetSkill)
                            ).scoreGain
                          }
                        />
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              </div>
            </motion.main>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}
