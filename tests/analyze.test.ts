import { describe, expect, it } from "vitest";
import {
  analyzeCv,
  countExperienceMonths,
  findSkills,
  matchJobs,
  simulate,
} from "@/lib/analyze";
import { JOB_POSTINGS } from "@/data/jobs";
import { SKILLS } from "@/data/skills";
import { SAMPLE_CV_TEXT } from "@/data/sampleCv";

describe("findSkills", () => {
  it("benzer adları birbirine karıştırmaz", () => {
    expect(findSkills("JavaScript")).toEqual(["JavaScript"]);
    expect(findSkills("GitHub")).toEqual(["GitHub"]);
    expect(findSkills("Diller: Java, C#, C++")).toEqual(["Java", "C++", "C#"]);
  });

  it("tek harfli dilleri yalnızca listede sayar", () => {
    expect(findSkills("Diller: Java, C, Python")).toContain("C");
    expect(findSkills("C. Yılmaz ile çalıştım")).not.toContain("C");
  });

  it("Türkçe büyük harfleri tanır", () => {
    expect(findSkills("MAKİNE ÖĞRENMESİ")).toEqual(["Makine Öğrenmesi"]);
  });

  it("profil bağlantısını beceri saymaz", () => {
    expect(findSkills("github.com/kullanici")).toEqual([]);
  });

  it("veritabanı bilen adayda SQL'i var sayar", () => {
    expect(findSkills("PostgreSQL")).toEqual(["SQL", "PostgreSQL"]);
  });
});

describe("puanlama", () => {
  it("bütün becerileri olan aday ilana %100 uyar", () => {
    const job = JOB_POSTINGS[0];
    const match = matchJobs([...job.required, ...job.preferred]).find(
      (j) => j.id === job.id
    );
    expect(match?.matchPercentage).toBe(100);
    expect(match?.missingSkills).toEqual([]);
  });

  it("beceri eklemek skoru düşürmez", () => {
    const { skills, missingSkills } = analyzeCv(SAMPLE_CV_TEXT, "cv.pdf");
    for (const gap of missingSkills) {
      expect(simulate(skills, [gap.name]).scoreGain).toBeGreaterThanOrEqual(0);
    }
  });

  it("boş CV'de hata vermez", () => {
    const result = analyzeCv("merhaba", "cv.pdf");
    expect(result.candidate.overallScore).toBe(0);
    expect(result.jobMatches).toEqual([]);
  });
});

describe("aday bilgileri", () => {
  it("örnek CV'den kimlik ve deneyimi okur", () => {
    const { candidate } = analyzeCv(SAMPLE_CV_TEXT, "cv.pdf");
    expect(candidate.fullName).toBe("Deniz Arslan");
    expect(candidate.title).toBe("Frontend Geliştirici");
    expect(candidate.location).toBe("İzmir");
    expect(candidate.experience).toBe("2 yıl 10 ay deneyim");
  });

  it("eğitim tarihlerini deneyim saymaz ve çakışan ayları bir kez sayar", () => {
    const lines = [
      "EĞİTİM", "Üniversite 09/2020 – 06/2024",
      "DENEYİM", "A 01/2024 – 03/2024", "B 03/2024 – 04/2024",
    ];
    expect(countExperienceMonths(lines)).toBe(4);
  });
});

it("ilanlardaki her beceri katalogda tanımlıdır", () => {
  const known = new Set(SKILLS.map((s) => s.name));
  const used = JOB_POSTINGS.flatMap((j) => [...j.required, ...j.preferred]);
  expect(used.filter((s) => !known.has(s))).toEqual([]);
});
