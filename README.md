# CVLens: CV Beceri Analizi

PDF özgeçmişteki teknik becerileri bulan, örnek ilanlarla karşılaştıran ve eksik becerileri gösteren web uygulaması.

PDF tarayıcıda okunur, hiçbir sunucuya gönderilmez.

## Özellikler

- PDF'ten ad, unvan, konum, deneyim süresi ve teknik becerileri çıkarma
- Becerileri 4 alanda gruplama: backend, frontend, veri ve yapay zekâ, DevOps
- 9 örnek ilanla yüzdelik eşleşme, bölge ve beceri filtresi
- "Bu beceriyi öğrenirsem skorum ne olur?" simülasyonu
- Eksik becerilere göre 3 adımlı öğrenme planı

## Kullanılan teknolojiler

- Next.js 16, React 19, TypeScript
- Tailwind CSS, Framer Motion
- PDF.js (`pdfjs-dist`)
- Vitest

## Nasıl çalışır?

1. **Metin okuma** (`src/lib/pdf.ts`): PDF.js ile PDF'in metni sayfa sayfa alınır.
2. **Beceri bulma** (`findSkills`): Metin küçük harfe çevrilir, Türkçe karakterler sadeleştirilir. Katalogdaki her beceri düzenli ifadelerle aranır. Kelime sınırları sayesinde "Java", "JavaScript" içinde sayılmaz.
3. **İlan eşleştirme** (`matchJobs`): Zorunlu beceriler 2, tercih edilenler 1 ağırlık alır. Eşleşme, kazanılan ağırlığın toplam ağırlığa oranıdır.
4. **Genel skor** (`scoreSkills`): En iyi eşleşen 3 ilanın ortalamasıdır. Eşleşmesi en az %60 olan ilan "uygun" sayılır.
5. **Simülasyon** (`simulate`): Seçilen beceriler CV'de varmış gibi skor yeniden hesaplanır.

Analiz kural tabanlıdır, yapay zekâ modeli kullanılmaz.

## Çalıştırma

Node.js 22.13 veya üzeri gerekir.

```bash
npm install
npm run dev
```

Ardından http://localhost:3000 adresini açın.

Testler:

```bash
npm test
```

## Sınırlar

- Taranmış (resim hâlindeki) PDF'ler okunamaz.
- Yalnızca `src/data/skills.ts` kataloğundaki beceriler tanınır.
- İlanlar örnektir ve şirketler kurgusaldır (`src/data/jobs.ts`).
- Skor, becerinin CV'de geçip geçmediğine bakar; beceri seviyesini ölçmez.
