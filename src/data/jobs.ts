import type { JobPosting } from "@/types/analysis";

/**
 * Örnek ilanlar. Şirketler kurgusaldır; beceri listeleri, benzer rollerde
 * sık görülen gereksinimlere göre elle hazırlanmıştır.
 */
export const JOB_POSTINGS: JobPosting[] = [
  {
    id: "java-junior", title: "Junior Java Backend Geliştirici", company: "Mavi Çınar Yazılım", companyInitials: "MÇ",
    location: "İstanbul", workModel: "Hibrit", region: "Türkiye", level: "Junior",
    required: ["Java", "Spring Boot", "REST API", "SQL", "Git"],
    preferred: ["Spring Data JPA", "PostgreSQL", "Birim Test", "Docker"],
  },
  {
    id: "java-mid", title: "Backend Engineer (Java)", company: "Kuzey Ödeme", companyInitials: "KÖ",
    location: "İstanbul", workModel: "Uzaktan", region: "Türkiye", level: "Mid",
    required: ["Java", "Spring Boot", "Spring Security", "PostgreSQL", "Docker", "Birim Test"],
    preferred: ["Mikroservis", "Redis", "Kubernetes", "CI/CD", "JWT"],
  },
  {
    id: "python-junior", title: "Junior Python Geliştirici", company: "Turkuaz Veri", companyInitials: "TV",
    location: "Ankara", workModel: "Hibrit", region: "Türkiye", level: "Junior",
    required: ["Python", "SQL", "REST API", "Git"],
    preferred: ["FastAPI", "PostgreSQL", "Docker", "Linux"],
  },
  {
    id: "ai-junior", title: "Junior Yapay Zekâ Mühendisi", company: "Lodos Zekâ", companyInitials: "LZ",
    location: "Ankara", workModel: "Uzaktan", region: "Türkiye", level: "Junior",
    required: ["Python", "Makine Öğrenmesi", "Pandas", "Scikit-learn"],
    preferred: ["LLM", "RAG", "PyTorch", "FastAPI", "Docker"],
  },
  {
    id: "frontend-junior", title: "Junior Frontend Geliştirici", company: "Poyraz Dijital", companyInitials: "PD",
    location: "İzmir", workModel: "Hibrit", region: "Türkiye", level: "Junior",
    required: ["JavaScript", "React", "HTML/CSS", "Git"],
    preferred: ["TypeScript", "Next.js", "Tailwind CSS", "Birim Test"],
  },
  {
    id: "frontend-senior", title: "Senior Frontend Engineer", company: "Nordlys Apps", companyInitials: "NA",
    location: "EMEA", workModel: "Uzaktan", region: "Global", level: "Senior",
    required: ["TypeScript", "React", "Next.js", "Birim Test", "Uçtan Uca Test"],
    preferred: ["GraphQL", "CI/CD", "Tailwind CSS"],
  },
  {
    id: "fullstack", title: "Full-Stack Engineer", company: "Harbor Loop", companyInitials: "HL",
    location: "Berlin / EMEA", workModel: "Uzaktan", region: "Global", level: "Mid",
    required: ["TypeScript", "React", "Node.js", "PostgreSQL", "REST API"],
    preferred: ["Docker", "AWS", "CI/CD", "GraphQL"],
  },
  {
    id: "dotnet-junior", title: "Junior .NET Geliştirici", company: "Anka Kurumsal", companyInitials: "AK",
    location: "Bursa", workModel: "Ofis", region: "Türkiye", level: "Junior",
    required: ["C#", ".NET", "SQL", "REST API"],
    preferred: ["SQL Server", "HTML/CSS", "JavaScript", "Git"],
  },
  {
    id: "devops", title: "DevOps Engineer", company: "Skerry Cloud", companyInitials: "SC",
    location: "EMEA", workModel: "Uzaktan", region: "Global", level: "Mid",
    required: ["Linux", "Docker", "Kubernetes", "CI/CD", "Git"],
    preferred: ["AWS", "Python", "Go"],
  },
];
