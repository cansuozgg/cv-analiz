"use client";

import { RotateCcw, FileText, Upload, Eye } from "lucide-react";
import { motion } from "framer-motion";

interface HeaderProps {
  stage: "upload" | "analysis";
  fileName: string | null;
  isLoading: boolean;
  onReset: () => void;
  onPreviewSample: () => void;
  onTriggerUpload: () => void;
}

export function Header({
  stage,
  fileName,
  isLoading,
  onReset,
  onPreviewSample,
  onTriggerUpload,
}: HeaderProps) {
  return (
    <header className="sticky top-0 z-30 h-16 w-full border-b border-white/60 bg-white/75 backdrop-blur-xl shadow-[0_1px_0_rgba(228,228,231,0.7)]">
      <div className="mx-auto flex h-full max-w-7xl items-center justify-between gap-4 px-4 sm:px-6 lg:px-8">
        {/* SOL: CVLens Logosu */}
        <button
          type="button"
          onClick={() => {
            if (stage === "analysis") {
              onReset();
            }
          }}
          className="flex cursor-pointer items-center gap-2.5 text-left"
        >
          <div
            aria-hidden="true"
            className="flex h-8 w-8 items-center justify-center rounded-md bg-[#18181B] text-[#FFFFFF] shadow-sm"
          >
            <svg
              width="16"
              height="16"
              viewBox="0 0 16 16"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
            >
              <rect
                x="1.75"
                y="1.75"
                width="5.25"
                height="5.25"
                rx="1"
                stroke="currentColor"
                strokeWidth="1.5"
              />
              <rect
                x="9"
                y="1.75"
                width="5.25"
                height="5.25"
                rx="1"
                fill="#0F766E"
              />
              <rect
                x="1.75"
                y="9"
                width="5.25"
                height="5.25"
                rx="1"
                stroke="currentColor"
                strokeWidth="1.5"
                strokeOpacity="0.6"
              />
              <path
                d="M9.25 11.625H14.25M11.75 9.125V14.125"
                stroke="#ECFDF5"
                strokeWidth="1.5"
                strokeLinecap="round"
              />
            </svg>
          </div>
          <div className="flex items-center gap-2">
            <span className="text-[15px] font-semibold tracking-tight text-[#18181B]">
              CVLens
            </span>
            <span className="rounded border border-[#E4E4E7] bg-[#F4F4F5] px-1.5 py-0.5 font-mono text-[10px] font-medium text-[#52525B]">
              v1.0
            </span>
          </div>
        </button>

        {/* SAĞ: Örnek Raporu Gör & PDF Yükle (veya Analizde Yeni CV Yükle) */}
        <div className="flex items-center gap-2.5">
          {stage === "analysis" ? (
            <>
              {fileName && (
                <div className="hidden sm:flex items-center gap-1.5 rounded-md border border-[#E4E4E7] bg-[#FFFFFF] px-3 py-1.5 font-mono text-xs text-[#52525B]">
                  <FileText
                    className="h-3.5 w-3.5 text-[#0F766E]"
                    strokeWidth={1.75}
                  />
                  <span className="max-w-[200px] truncate">{fileName}</span>
                </div>
              )}
              <motion.button
                type="button"
                whileHover={{ y: -1 }}
                whileTap={{ scale: 0.98 }}
                onClick={onReset}
                className="inline-flex cursor-pointer items-center gap-1.5 rounded-md bg-[#18181B] px-3.5 py-2 text-xs font-medium text-[#FFFFFF] transition-colors hover:bg-[#27272A]"
              >
                <RotateCcw className="h-3.5 w-3.5" strokeWidth={1.75} />
                <span>Yeni CV Yükle</span>
              </motion.button>
            </>
          ) : (
            <>
              <motion.button
                type="button"
                disabled={isLoading}
                whileHover={{ y: -1 }}
                whileTap={{ scale: 0.98 }}
                onClick={onPreviewSample}
                className="inline-flex cursor-pointer items-center gap-1.5 rounded-md border border-[#E4E4E7] bg-[#FFFFFF] px-3.5 py-2 text-xs font-medium text-[#18181B] transition-colors hover:border-[#18181B] disabled:cursor-not-allowed disabled:opacity-50"
              >
                <Eye className="h-3.5 w-3.5 text-[#0F766E]" strokeWidth={1.75} />
                <span>Örnek Raporu Gör</span>
              </motion.button>

              <motion.button
                type="button"
                disabled={isLoading}
                whileHover={{ y: -1 }}
                whileTap={{ scale: 0.98 }}
                onClick={onTriggerUpload}
                className="inline-flex cursor-pointer items-center gap-1.5 rounded-md bg-[#18181B] px-4 py-2 text-xs font-medium text-[#FFFFFF] shadow-sm transition-colors hover:bg-[#27272A] disabled:cursor-not-allowed disabled:opacity-50"
              >
                <Upload className="h-3.5 w-3.5" strokeWidth={1.75} />
                <span>PDF Yükle</span>
              </motion.button>
            </>
          )}
        </div>
      </div>
    </header>
  );
}
