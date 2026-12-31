import type { SkillArea } from "@/types/analysis";

export interface SkillDefinition {
  name: string;
  area: SkillArea;
  /** CV'de aranacak yazımlar. Boşsa yalnızca `name` aranır. */
  aliases?: string[];
  /** "C", "R", "Go" gibi kısa adlar yalnızca virgüllü bir listede geçerse sayılır. */
  listOnly?: boolean;
  /** Bu beceri varsa otomatik olarak var sayılan beceriler. */
  implies?: string[];
  /** Beceri eksikse aksiyon planında önerilecek küçük proje. */
  practice?: string;
}

export const SKILL_AREAS: { label: SkillArea; shortLabel: string }[] = [
  { label: "Backend & API", shortLabel: "Backend" },
  { label: "Frontend & UI", shortLabel: "Frontend" },
  { label: "Veri & Yapay Zekâ", shortLabel: "Veri/YZ" },
  { label: "DevOps & Araçlar", shortLabel: "DevOps" },
];

const BACKEND = "Backend & API" as const;
const FRONTEND = "Frontend & UI" as const;
const DATA = "Veri & Yapay Zekâ" as const;
const DEVOPS = "DevOps & Araçlar" as const;

export const SKILLS: SkillDefinition[] = [
  // Backend
  { name: "Java", area: BACKEND, practice: "Koleksiyonlar ve akışlar (Stream API) kullanan küçük bir konsol uygulaması yaz." },
  { name: "Python", area: BACKEND, practice: "Bir CSV dosyasını okuyup özet rapor üreten bir betik yaz." },
  { name: "C", area: BACKEND, listOnly: true },
  { name: "C++", area: BACKEND, aliases: ["c++", "cpp"] },
  { name: "C#", area: BACKEND, aliases: ["c#", "csharp"] },
  { name: ".NET", area: BACKEND, aliases: [".net", "asp.net", ".net core"], practice: "ASP.NET Core ile CRUD işlemleri olan küçük bir API geliştir." },
  { name: "Go", area: BACKEND, aliases: ["golang"], listOnly: true },
  { name: "PHP", area: BACKEND },
  { name: "Laravel", area: BACKEND },
  { name: "Node.js", area: BACKEND, aliases: ["node.js", "nodejs", "node js"], practice: "Express ile iki kaynağı yöneten küçük bir REST API yaz." },
  { name: "Spring Boot", area: BACKEND, aliases: ["spring boot", "springboot"], practice: "Katmanlı mimariyle CRUD işlemleri yapan bir REST API geliştir ve Swagger ile belgele." },
  { name: "Spring Data JPA", area: BACKEND, aliases: ["spring data jpa", "spring data", "jpa", "hibernate"], practice: "İlişkili en az üç tabloyu JPA ile modelle ve özel sorgular yaz." },
  { name: "Spring Security", area: BACKEND, aliases: ["spring security"], practice: "Mevcut bir API'ye rol bazlı yetkilendirme ekle." },
  { name: "JWT", area: BACKEND, aliases: ["jwt", "json web token"], practice: "Giriş yapan kullanıcıya token üreten ve doğrulayan bir akış kur." },
  { name: "REST API", area: BACKEND, aliases: ["rest api", "rest apis", "rest api'leri", "restful", "rest servis", "rest servisleri"], practice: "Doğru HTTP kodları dönen, belgelenmiş küçük bir API tasarla." },
  { name: "GraphQL", area: BACKEND, practice: "Var olan bir REST API'nin üzerine tek bir GraphQL uç noktası ekle." },
  { name: "Mikroservis", area: BACKEND, aliases: ["mikroservis", "mikroservisler", "mikro servis", "microservice", "microservices"], practice: "Bir uygulamayı mesaj kuyruğuyla haberleşen iki servise ayır." },
  { name: "Django", area: BACKEND },
  { name: "Flask", area: BACKEND },
  { name: "FastAPI", area: BACKEND, aliases: ["fastapi", "fast api"], practice: "Bir makine öğrenmesi modelini FastAPI ile servis olarak yayınla." },
  { name: "Odoo", area: BACKEND },

  // Frontend
  { name: "JavaScript", area: FRONTEND, aliases: ["javascript", "java script", "es6"], practice: "Kütüphane kullanmadan form doğrulaması yapan bir sayfa yaz." },
  { name: "TypeScript", area: FRONTEND, implies: ["JavaScript"], practice: "Küçük bir JavaScript projesini strict modda TypeScript'e taşı." },
  { name: "React", area: FRONTEND, aliases: ["react", "react.js", "reactjs"], practice: "Bir API'den veri çeken, filtreleme yapan bir liste ekranı geliştir." },
  { name: "Next.js", area: FRONTEND, aliases: ["next.js", "nextjs"], implies: ["React"], practice: "Sunucu bileşenleri kullanan iki sayfalık bir site yap ve yayınla." },
  { name: "Vue.js", area: FRONTEND, aliases: ["vue", "vue.js", "vuejs"] },
  { name: "Angular", area: FRONTEND },
  { name: "HTML/CSS", area: FRONTEND, aliases: ["html", "html5", "css", "css3"], practice: "Mobil uyumlu bir tanıtım sayfası hazırla." },
  { name: "Tailwind CSS", area: FRONTEND, aliases: ["tailwind", "tailwindcss", "tailwind css"], practice: "Var olan bir sayfayı Tailwind ile yeniden düzenle." },
  { name: "Bootstrap", area: FRONTEND },
  { name: "AJAX", area: FRONTEND },

  // Veri ve yapay zekâ
  { name: "SQL", area: DATA, practice: "JOIN, GROUP BY ve pencere fonksiyonları içeren 10 sorgu yaz." },
  { name: "PostgreSQL", area: DATA, aliases: ["postgresql", "postgres"], implies: ["SQL"], practice: "Bir projeyi PostgreSQL'e taşı ve yavaş bir sorguyu indeksle hızlandır." },
  { name: "MySQL", area: DATA, implies: ["SQL"] },
  { name: "Oracle", area: DATA, aliases: ["oracle sql", "oracle database", "oracle db", "pl/sql"], implies: ["SQL"] },
  { name: "SQL Server", area: DATA, aliases: ["sql server", "mssql", "ms sql"], implies: ["SQL"] },
  { name: "SQLite", area: DATA, implies: ["SQL"] },
  { name: "MongoDB", area: DATA, aliases: ["mongodb", "mongo"] },
  { name: "Redis", area: DATA, practice: "Sık çağrılan bir uç noktanın yanıtını Redis ile önbelleğe al." },
  { name: "Pandas", area: DATA, practice: "Açık bir veri setini temizle ve bulgularını bir not defterinde anlat." },
  { name: "NumPy", area: DATA },
  { name: "Scikit-learn", area: DATA, aliases: ["scikit-learn", "scikit learn", "sklearn"], practice: "Bir sınıflandırma modeli eğit, sonucu karışıklık matrisiyle raporla." },
  { name: "TensorFlow", area: DATA, aliases: ["tensorflow", "keras"] },
  { name: "PyTorch", area: DATA, practice: "Küçük bir görüntü sınıflandırma modeli eğit." },
  { name: "Makine Öğrenmesi", area: DATA, aliases: ["makine öğrenmesi", "makine öğrenimi", "machine learning", "isolation forest"], practice: "Bir veri setinde iki modeli karşılaştır ve seçimini gerekçelendir." },
  { name: "LLM", area: DATA, aliases: ["llm", "büyük dil modelleri", "büyük dil modeli", "large language model", "large language models"], practice: "Bir dil modeli API'siyle belge özetleyen küçük bir araç yap." },
  { name: "RAG", area: DATA, aliases: ["rag", "retrieval-augmented generation", "retrieval augmented generation"], practice: "Kendi notlarından yanıt veren küçük bir soru-cevap aracı kur." },
  { name: "FAISS", area: DATA },
  { name: "Streamlit", area: DATA },
  { name: "Power BI", area: DATA, aliases: ["power bi", "powerbi"] },

  // DevOps ve araçlar
  { name: "Git", area: DEVOPS, aliases: ["git"], practice: "Bir projeyi dal (branch) ve pull request akışıyla yönet." },
  { name: "GitHub", area: DEVOPS, aliases: ["github", "gitlab"] },
  { name: "Docker", area: DEVOPS, practice: "Bir API'yi ve veritabanını docker compose ile tek komutla ayağa kaldır." },
  { name: "Kubernetes", area: DEVOPS, aliases: ["kubernetes", "k8s"], practice: "Docker imajını yerel bir kümede (minikube) çalıştır." },
  { name: "CI/CD", area: DEVOPS, aliases: ["ci/cd", "ci / cd", "github actions", "gitlab ci", "jenkins"], practice: "GitHub Actions ile her push'ta testleri çalıştıran bir akış kur." },
  { name: "Linux", area: DEVOPS, aliases: ["linux", "ubuntu", "debian"], practice: "Bir uygulamayı Linux sunucuda servis olarak çalıştır." },
  { name: "AWS", area: DEVOPS, aliases: ["aws", "amazon web services"], practice: "Küçük bir uygulamayı AWS üzerinde yayınla." },
  { name: "Azure", area: DEVOPS },
  { name: "Birim Test", area: DEVOPS, aliases: ["birim test", "birim testi", "birim testleri", "unit test", "unit tests", "unit testing", "junit", "mockito", "jest", "pytest", "vitest", "xunit"], practice: "Bir projenin iş kurallarını kapsayan en az 10 birim testi yaz." },
  { name: "Uçtan Uca Test", area: DEVOPS, aliases: ["playwright", "cypress", "selenium", "e2e"], practice: "En önemli kullanıcı akışını Playwright ile test et." },
  { name: "Postman", area: DEVOPS },
  { name: "Swagger", area: DEVOPS, aliases: ["swagger", "openapi", "swagger ui"] },
  { name: "Jira", area: DEVOPS },
];
