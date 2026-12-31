"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import type { CompetencyMetric, SkillCategory } from "@/types/analysis";
import { Filter, X } from "lucide-react";

interface CandidateSidebarProps {
  competencies: CompetencyMetric[];
  skillCategories: SkillCategory[];
  activeSkillFilter: string | null;
  onSelectSkillFilter: (skill: string | null) => void;
}

export function CandidateSidebar({
  competencies,
  skillCategories,
  activeSkillFilter,
  onSelectSkillFilter,
}: CandidateSidebarProps) {
  const [chartMode, setChartMode] = useState<"radar" | "bars">("radar");
  const [selectedCategory, setSelectedCategory] = useState<string>("Tümü");

  // 4-eksenli SVG Radar poligonu hesaplama (sıra: üst, sağ, alt, sol)
  const cx = 110;
  const cy = 96;
  const maxR = 64;

  const getPoint = (axisIndex: number, valuePercent: number) => {
    const angle = -Math.PI / 2 + (axisIndex * Math.PI) / 2;
    const r = (valuePercent / 100) * maxR;
    return {
      x: cx + r * Math.cos(angle),
      y: cy + r * Math.sin(angle),
    };
  };

  const candidatePolygon = competencies
    .map((m, idx) => {
      const p = getPoint(idx, m.score);
      return `${p.x.toFixed(1)},${p.y.toFixed(1)}`;
    })
    .join(" ");

  const visibleSkills =
    selectedCategory === "Tümü"
      ? skillCategories.flatMap((g) => g.skills)
      : skillCategories.find((g) => g.category === selectedCategory)?.skills ??
        [];

  return (
    <motion.aside
      initial={{ opacity: 0, y: 14 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.42, ease: [0.22, 1, 0.36, 1] }}
      className="flex flex-col gap-5 lg:sticky lg:top-20"
    >
      {/* KART 1: Yetkinlik Dağılım Grafiği (Radar & Progress Bar) */}
      <div className="surface-card overflow-hidden rounded-lg">
        <div className="flex items-center justify-between border-b border-[#E4E4E7] px-5 py-3.5">
          <div>
            <h2 className="text-sm font-semibold text-[#18181B]">
              Yetkinlik Dağılımı
            </h2>
            <p className="font-mono text-[11px] text-[#71717A]">
              4 Beceri Alanı
            </p>
          </div>

          {/* Radar / Bar Mod Değiştirici */}
          <div className="inline-flex rounded-md border border-[#E4E4E7] bg-[#F4F4F5] p-0.5">
            {(
              [
                { id: "radar", label: "Radar" },
                { id: "bars", label: "Detay" },
              ] as const
            ).map((mode) => {
              const active = chartMode === mode.id;
              return (
                <button
                  key={mode.id}
                  type="button"
                  onClick={() => setChartMode(mode.id)}
                  className={`relative cursor-pointer rounded px-2.5 py-1 font-mono text-[11px] font-medium transition-colors ${
                    active ? "text-[#FFFFFF]" : "text-[#71717A] hover:text-[#18181B]"
                  }`}
                >
                  {active && (
                    <motion.span
                      layoutId="chart-mode-pill"
                      transition={{ type: "spring", stiffness: 420, damping: 32 }}
                      className="absolute inset-0 rounded bg-[#18181B]"
                    />
                  )}
                  <span className="relative z-10">{mode.label}</span>
                </button>
              );
            })}
          </div>
        </div>

        <div className="p-5">
          {chartMode === "radar" && (
            <div className="mb-4 flex flex-col items-center">
              <svg
                viewBox="0 0 220 192"
                className="h-44 w-full max-w-[230px]"
                aria-label="Yetkinlik radar grafiği"
              >
                {/* Konsantrik Izgara Elmasları */}
                {[25, 50, 75, 100].map((level) => {
                  const pts = [0, 1, 2, 3]
                    .map((i) => {
                      const p = getPoint(i, level);
                      return `${p.x.toFixed(1)},${p.y.toFixed(1)}`;
                    })
                    .join(" ");
                  return (
                    <polygon
                      key={level}
                      points={pts}
                      fill="none"
                      stroke="#E4E4E7"
                      strokeWidth="1"
                    />
                  );
                })}

                {/* Eksen Çizgileri */}
                {[0, 1, 2, 3].map((i) => {
                  const p = getPoint(i, 100);
                  return (
                    <line
                      key={i}
                      x1={cx}
                      y1={cy}
                      x2={p.x}
                      y2={p.y}
                      stroke="#E4E4E7"
                      strokeWidth="1"
                    />
                  );
                })}

                {/* Aday Yetkinlik Alanı */}
                <motion.polygon
                  initial={{ opacity: 0, scale: 0.7 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
                  style={{ transformOrigin: `${cx}px ${cy}px` }}
                  points={candidatePolygon}
                  fill="rgba(15, 118, 110, 0.14)"
                  stroke="#0F766E"
                  strokeWidth="2"
                />

                {/* Köşe Noktaları */}
                {competencies.map((m, i) => {
                  const p = getPoint(i, m.score);
                  return (
                    <circle
                      key={m.label}
                      cx={p.x}
                      cy={p.y}
                      r="3.25"
                      fill="#0F766E"
                      stroke="#FFFFFF"
                      strokeWidth="1.5"
                    />
                  );
                })}

                {/* Eksen Etiketleri */}
                <text
                  x={cx}
                  y="18"
                  textAnchor="middle"
                  className="fill-[#18181B] font-mono text-[10px] font-semibold"
                >
                  {competencies[0].shortLabel}
                </text>
                <text
                  x="190"
                  y={cy + 3}
                  textAnchor="middle"
                  className="fill-[#18181B] font-mono text-[10px] font-semibold"
                >
                  {competencies[1].shortLabel}
                </text>
                <text
                  x={cx}
                  y="181"
                  textAnchor="middle"
                  className="fill-[#18181B] font-mono text-[10px] font-semibold"
                >
                  {competencies[2].shortLabel}
                </text>
                <text
                  x="26"
                  y={cy + 3}
                  textAnchor="middle"
                  className="fill-[#18181B] font-mono text-[10px] font-semibold"
                >
                  {competencies[3].shortLabel}
                </text>
              </svg>

              <p className="text-center text-[11px] text-[#71717A]">
                Örnek ilanlarda istenen becerilerin ne kadarı CV&apos;de var?
              </p>
            </div>
          )}

          {/* Animasyonlu Progress Bar Dağılımı */}
          <div className="space-y-3.5">
            {competencies.map((metric, idx) => (
              <div key={metric.label}>
                <div className="mb-1.5 flex items-center justify-between text-xs">
                  <span className="font-medium text-[#18181B]">
                    {metric.label}
                  </span>
                  <div className="flex items-center gap-2 font-mono">
                    {chartMode === "bars" && (
                      <span className="text-[10px] text-[#A1A1AA]">
                        {metric.skillCount} beceri
                      </span>
                    )}
                    <span className="font-semibold tabular-nums text-[#0F766E]">
                      %{metric.score}
                    </span>
                  </div>
                </div>
                <div className="relative h-2 w-full overflow-hidden rounded-sm bg-[#F4F4F5]">
                  <motion.div
                    initial={{ width: 0 }}
                    animate={{ width: `${metric.score}%` }}
                    transition={{
                      duration: 0.75,
                      delay: idx * 0.08,
                      ease: [0.22, 1, 0.36, 1],
                    }}
                    className={`h-full rounded-sm ${
                      metric.score >= 80
                        ? "bg-[#0F766E]"
                        : metric.score >= 70
                          ? "bg-[#18181B]"
                          : "bg-[#71717A]"
                    }`}
                  />
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* KART 2: İnteraktif Beceri Filtreleri */}
      <div className="surface-card overflow-hidden rounded-lg">
        <div className="flex items-center justify-between border-b border-[#E4E4E7] px-5 py-3.5">
          <div className="flex items-center gap-2">
            <Filter className="h-3.5 w-3.5 text-[#0F766E]" strokeWidth={2} />
            <h2 className="text-sm font-semibold text-[#18181B]">
              İnteraktif Beceri Filtresi
            </h2>
          </div>

          {activeSkillFilter && (
            <button
              type="button"
              onClick={() => onSelectSkillFilter(null)}
              className="inline-flex cursor-pointer items-center gap-1 rounded bg-[#F4F4F5] px-2 py-0.5 font-mono text-[10px] font-medium text-[#18181B] transition-colors hover:bg-[#E4E4E7]"
            >
              <X className="h-3 w-3" />
              Temizle
            </button>
          )}
        </div>

        <div className="p-5">
          {/* Kategori Sekmeleri */}
          <div className="mb-3.5 flex flex-wrap gap-1.5">
            {["Tümü", ...skillCategories.map((c) => c.category)].map((cat) => {
              const active = selectedCategory === cat;
              return (
                <button
                  key={cat}
                  type="button"
                  onClick={() => setSelectedCategory(cat)}
                  className={`cursor-pointer rounded-md px-2.5 py-1 font-mono text-[11px] font-medium transition-colors ${
                    active
                      ? "bg-[#18181B] text-[#FFFFFF]"
                      : "border border-[#E4E4E7] bg-[#FAFAFA] text-[#52525B] hover:border-[#A1A1AA] hover:text-[#18181B]"
                  }`}
                >
                  {cat}
                </button>
              );
            })}
          </div>

          <p className="mb-3 text-xs text-[#71717A]">
            Bir beceriye tıklayarak sağdaki eşleşen ilanları filtreleyin.
          </p>

          {/* Tıklanabilir Beceri Etiketleri */}
          <div className="flex flex-wrap gap-1.5">
            {visibleSkills.map((skill) => {
              const isSelected = activeSkillFilter === skill;
              return (
                <button
                  key={skill}
                  type="button"
                  onClick={() =>
                    onSelectSkillFilter(isSelected ? null : skill)
                  }
                  className={`cursor-pointer rounded-md border px-2.5 py-1 font-mono text-xs font-medium transition-all ${
                    isSelected
                      ? "border-[#0F766E] bg-[#0F766E] text-[#FFFFFF]"
                      : "border-[#E4E4E7] bg-[#FFFFFF] text-[#18181B] hover:border-[#0F766E] hover:bg-[#ECFDF5] hover:text-[#0F766E]"
                  }`}
                >
                  {skill}
                </button>
              );
            })}
          </div>
        </div>
      </div>
    </motion.aside>
  );
}
