import { JOB_POSTINGS } from "@/data/jobs";
import { SKILLS, SKILL_AREAS, type SkillDefinition } from "@/data/skills";
import type {
  AnalysisResult,
  CareerAction,
  JobMatch,
  MissingSkill,
} from "@/types/analysis";

/** Bir ilanın "uygun" sayılması için gereken eşleşme yüzdesi. */
export const SUITABLE_THRESHOLD = 60;
/** Genel skor, en iyi eşleşen bu kadar ilanın ortalamasıdır. */
const TOP_JOB_COUNT = 3;
const MAX_MISSING_SKILLS = 6;
const REQUIRED_WEIGHT = 2;
const PREFERRED_WEIGHT = 1;

/* ---------- 1. Beceri bulma ---------- */

/** Türkçe karakter ve büyük/küçük harf farkını yok eder: "İLETİŞİM" -> "iletisim" */
export function normalize(text: string): string {
  return text
    .replace(/[İIı]/g, "i")
    .toLowerCase()
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "");
}

const escapeRegex = (s: string) => s.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");

function buildPattern(skill: SkillDefinition): RegExp {
  const parts = (skill.aliases ?? (skill.listOnly ? [] : [skill.name])).map(
    (alias) => {
      const body = escapeRegex(normalize(alias)).replace(/ /g, "\\s+");
      // Kelime sınırı: "Java", "JavaScript" içinde; "Git", "GitHub" içinde sayılmaz.
      // Alan adları da sayılmaz: "github.com/kullanici" bir beceri değildir.
      return `(?<![a-z0-9+#])${body}(?![a-z0-9+#]|\\.com)`;
    }
  );
  if (skill.listOnly) {
    const body = escapeRegex(normalize(skill.name));
    parts.push(`(?:^|[,:;/|•])[ \\t]*${body}[ \\t]*(?=[,;/|]|$)`);
  }
  return new RegExp(parts.join("|"), "m");
}

const PATTERNS = SKILLS.map((skill) => ({ skill, pattern: buildPattern(skill) }));

export function findSkills(text: string): string[] {
  const clean = normalize(text);
  const found = new Set<string>();
  for (const { skill, pattern } of PATTERNS) {
    if (pattern.test(clean)) {
      found.add(skill.name);
      skill.implies?.forEach((name) => found.add(name));
    }
  }
  return SKILLS.map((s) => s.name).filter((name) => found.has(name));
}

/* ---------- 2. İlan eşleştirme ve puanlama ---------- */

export function matchJobs(skills: string[]): JobMatch[] {
  const owned = new Set(skills);
  return JOB_POSTINGS.map((job) => {
    const total =
      job.required.length * REQUIRED_WEIGHT +
      job.preferred.length * PREFERRED_WEIGHT;
    const earned =
      job.required.filter((s) => owned.has(s)).length * REQUIRED_WEIGHT +
      job.preferred.filter((s) => owned.has(s)).length * PREFERRED_WEIGHT;
    const all = [...job.required, ...job.preferred];
    return {
      ...job,
      matchPercentage: Math.round((earned / total) * 100),
      matchedSkills: all.filter((s) => owned.has(s)),
      missingSkills: all.filter((s) => !owned.has(s)),
    };
  }).sort((a, b) => b.matchPercentage - a.matchPercentage);
}

export function scoreSkills(skills: string[]) {
  const jobs = matchJobs(skills);
  const top = jobs.slice(0, TOP_JOB_COUNT);
  return {
    jobs,
    score: Math.round(
      top.reduce((sum, job) => sum + job.matchPercentage, 0) / top.length
    ),
    suitableCount: jobs.filter((j) => j.matchPercentage >= SUITABLE_THRESHOLD)
      .length,
  };
}

/** "Bu becerileri öğrenirsem ne değişir?" sorusunu yeniden hesaplayarak yanıtlar. */
export function simulate(skills: string[], added: string[]) {
  const before = scoreSkills(skills);
  const after = scoreSkills([...skills, ...added]);
  return {
    scoreGain: after.score - before.score,
    unlockedJobs: after.suitableCount - before.suitableCount,
  };
}

function findMissingSkills(skills: string[], jobs: JobMatch[]): MissingSkill[] {
  const topJobs = jobs.slice(0, TOP_JOB_COUNT);
  const candidates = [...new Set(topJobs.flatMap((job) => job.missingSkills))];

  return candidates
    .map((name) => {
      const wanted = topJobs.filter((job) => job.missingSkills.includes(name));
      const isRequired = wanted.some((job) => job.required.includes(name));
      return {
        id: name,
        name,
        priority: isRequired ? ("Yüksek" as const) : ("Orta" as const),
        reason: `Sana en yakın ${topJobs.length} ilanın ${wanted.length} tanesinde ${
          isRequired ? "zorunlu beceri olarak aranıyor." : "tercih sebebi."
        }`,
        category: SKILLS.find((s) => s.name === name)!.area,
        ...simulate(skills, [name]),
      };
    })
    .sort(
      (a, b) =>
        b.scoreGain - a.scoreGain ||
        b.unlockedJobs - a.unlockedJobs ||
        Number(b.priority === "Yüksek") - Number(a.priority === "Yüksek")
    )
    .slice(0, MAX_MISSING_SKILLS);
}

function planActions(missing: MissingSkill[]): CareerAction[] {
  return missing.slice(0, 3).map((gap, i) => ({
    id: String(i + 1).padStart(2, "0"),
    title: `${gap.name} öğren ve bir projede kullan`,
    description:
      SKILLS.find((s) => s.name === gap.name)?.practice ??
      `${gap.name} kullanan küçük bir proje geliştir ve GitHub'a yükle.`,
    timeframe: `Hafta ${i * 2 + 1}–${i * 2 + 2}`,
    expectedImpact: `+${gap.scoreGain} Puan`,
    targetSkill: gap.name,
  }));
}

/* ---------- 3. Aday bilgileri ---------- */

const CITIES = [
  "İstanbul", "Ankara", "İzmir", "Bursa", "Antalya", "Adana", "Konya",
  "Kocaeli", "Karabük", "Eskişehir", "Gaziantep", "Kayseri", "Mersin",
  "Samsun", "Trabzon", "Sakarya", "Denizli", "Muğla",
];

const EXPERIENCE_HEADING = /^(mesleki |is )?(deneyim|experience|work experience|staj)/;
const OTHER_HEADING =
  /^(egitim|education|projeler|projects|teknik|beceri|yetenek|yetkinlik|skills|sertifika|certificat|dil|languages|referans|organizasyon|gonullu|hakkimda|ozet)/;

const isHeading = (line: string) => line.length < 45 && !/\d/.test(line);

/** Deneyim bölümündeki AA/YYYY tarih aralıklarını toplar; çakışan aylar bir kez sayılır. */
export function countExperienceMonths(lines: string[], now = new Date()): number {
  const months = new Set<number>();
  let inExperience = false;
  for (const raw of lines) {
    const line = normalize(raw);
    if (isHeading(line)) {
      if (EXPERIENCE_HEADING.test(line)) inExperience = true;
      else if (OTHER_HEADING.test(line)) inExperience = false;
    }
    if (!inExperience) continue;
    const ranges = line.matchAll(
      /(\d{1,2})[./](\d{4})\s*[-–—]\s*(?:(\d{1,2})[./](\d{4})|(devam|gunumuz|halen|present|current))/g
    );
    for (const [, m1, y1, m2, y2] of ranges) {
      const start = Number(y1) * 12 + Number(m1) - 1;
      const end = y2
        ? Number(y2) * 12 + Number(m2) - 1
        : now.getFullYear() * 12 + now.getMonth();
      for (let m = start; m <= end && m - start < 600; m++) months.add(m);
    }
  }
  return months.size;
}

function formatExperience(months: number): string {
  if (months === 0) return "Deneyim tarihi bulunamadı";
  const years = Math.floor(months / 12);
  const rest = months % 12;
  return [years && `${years} yıl`, rest && `${rest} ay`]
    .filter(Boolean)
    .join(" ")
    .concat(" deneyim");
}

function readCandidate(text: string) {
  const lines = text.split("\n").map((l) => l.trim()).filter(Boolean);
  const isPlain = (l?: string) => !!l && l.length <= 60 && !/[@\d|]/.test(l);
  const isName = (l: string) =>
    isPlain(l) && /^\p{L}[\p{L}.'-]*(\s+\p{L}[\p{L}.'-]*){1,3}$/u.test(l);

  const nameIndex = lines.slice(0, 5).findIndex(isName);
  const afterName = nameIndex >= 0 ? lines[nameIndex + 1] : undefined;
  const header = normalize(lines.slice(0, 8).join(" "));
  const city = CITIES.find((c) =>
    new RegExp(`\\b${normalize(c)}\\b`).test(header)
  );

  return {
    fullName: nameIndex >= 0 ? lines[nameIndex] : "İsim bulunamadı",
    title:
      isPlain(afterName) && !OTHER_HEADING.test(normalize(afterName!))
        ? afterName!
        : "Unvan bulunamadı",
    email:
      text.match(/[\w.+-]+@[\w-]+(\.[\w-]+)+/)?.[0] ?? "E-posta bulunamadı",
    location: city ?? "Konum bulunamadı",
    experience: formatExperience(countExperienceMonths(lines)),
  };
}

/* ---------- Tümünü birleştiren fonksiyon ---------- */

export function analyzeCv(text: string, fileName: string): AnalysisResult {
  const skills = findSkills(text);
  const { jobs, score } = scoreSkills(skills);
  const missingSkills = findMissingSkills(skills, jobs);

  const skillCategories = SKILL_AREAS.map(({ label }) => ({
    category: label,
    skills: skills.filter(
      (name) => SKILLS.find((s) => s.name === name)?.area === label
    ),
  }));

  // Eksen puanı: ilanlarda bu alanda istenen becerilerin yüzde kaçı CV'de var?
  const demanded = new Set(
    JOB_POSTINGS.flatMap((job) => [...job.required, ...job.preferred])
  );
  const competencies = SKILL_AREAS.map(({ label, shortLabel }) => {
    const wanted = SKILLS.filter((s) => s.area === label && demanded.has(s.name));
    const owned = wanted.filter((s) => skills.includes(s.name));
    return {
      label,
      shortLabel,
      score: Math.round((owned.length / wanted.length) * 100),
      skillCount: skillCategories.find((c) => c.category === label)!.skills.length,
    };
  });

  const strongest = [...competencies].sort((a, b) => b.score - a.score)[0];
  const summary = skills.length
    ? `CV'de ${skills.length} teknik beceri bulundu. En güçlü alan ${strongest.label}, en yakın rol ${jobs[0].title}.`
    : "CV'de tanınan bir teknik beceri bulunamadı.";

  return {
    candidate: {
      ...readCandidate(text),
      summary,
      overallScore: score,
      potentialScore:
        score + simulate(skills, missingSkills.map((m) => m.name)).scoreGain,
      fileName,
    },
    skills,
    competencies,
    skillCategories: skillCategories.filter((c) => c.skills.length > 0),
    missingSkills,
    careerActions: planActions(missingSkills),
    jobMatches: jobs.filter((job) => job.matchPercentage > 0),
  };
}
