export type SkillArea =
  | "Backend & API"
  | "Frontend & UI"
  | "Veri & Yapay Zekâ"
  | "DevOps & Araçlar";

export interface CandidateProfile {
  fullName: string;
  title: string;
  experience: string;
  location: string;
  email: string;
  summary: string;
  overallScore: number;
  potentialScore: number;
  fileName: string;
}

export interface CompetencyMetric {
  label: SkillArea;
  shortLabel: string;
  score: number;
  skillCount: number;
}

export interface SkillCategory {
  category: SkillArea;
  skills: string[];
}

export type SkillPriority = "Yüksek" | "Orta";

export interface MissingSkill {
  id: string;
  name: string;
  priority: SkillPriority;
  reason: string;
  scoreGain: number;
  unlockedJobs: number;
  category: SkillArea;
}

export interface CareerAction {
  id: string;
  title: string;
  description: string;
  timeframe: string;
  expectedImpact: string;
  targetSkill: string;
}

export interface JobPosting {
  id: string;
  title: string;
  company: string;
  companyInitials: string;
  location: string;
  workModel: "Uzaktan" | "Hibrit" | "Ofis";
  region: "Türkiye" | "Global";
  level: "Junior" | "Mid" | "Senior";
  /** Zorunlu beceriler puanlamada 2, tercih edilenler 1 ağırlık alır. */
  required: string[];
  preferred: string[];
}

export interface JobMatch extends JobPosting {
  matchPercentage: number;
  matchedSkills: string[];
  missingSkills: string[];
}

export interface AnalysisResult {
  candidate: CandidateProfile;
  /** CV'de bulunan tüm beceriler. Simülasyon bu listeyle yeniden hesaplanır. */
  skills: string[];
  competencies: CompetencyMetric[];
  skillCategories: SkillCategory[];
  missingSkills: MissingSkill[];
  careerActions: CareerAction[];
  jobMatches: JobMatch[];
}
