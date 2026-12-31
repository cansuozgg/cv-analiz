export const MAX_FILE_SIZE = 5 * 1024 * 1024;

/** Kullanıcıya olduğu gibi gösterilebilen hata. */
export class CvReadError extends Error {}

/**
 * PDF'in metnini tarayıcı içinde okur. Dosya hiçbir sunucuya gönderilmez.
 * Kütüphane büyük olduğu için yalnızca ihtiyaç anında yüklenir.
 */
export async function extractPdfText(file: File): Promise<string> {
  if (file.size > MAX_FILE_SIZE) {
    throw new CvReadError("Dosya 5 MB'tan büyük. Daha küçük bir PDF yükleyin.");
  }

  const pdfjs = await import("pdfjs-dist");
  pdfjs.GlobalWorkerOptions.workerSrc = new URL(
    "pdfjs-dist/build/pdf.worker.min.mjs",
    import.meta.url
  ).toString();

  const task = pdfjs.getDocument({ data: await file.arrayBuffer() });
  try {
    const pdf = await task.promise;
    const pages: string[] = [];
    for (let i = 1; i <= pdf.numPages; i++) {
      const page = await pdf.getPage(i);
      const content = await page.getTextContent();
      pages.push(
        content.items
          .map((item) =>
            "str" in item ? item.str + (item.hasEOL ? "\n" : "") : ""
          )
          .join("")
      );
    }

    const text = pages.join("\n");
    if (text.replace(/\s/g, "").length < 50) {
      throw new CvReadError(
        "Bu PDF'te okunabilir metin yok. Taranmış (resim) PDF'ler desteklenmiyor."
      );
    }
    return text;
  } catch (error) {
    if (error instanceof CvReadError) throw error;
    if (error instanceof Error && error.name === "PasswordException") {
      throw new CvReadError("PDF şifreli. Şifresiz bir kopya yükleyin.");
    }
    throw new CvReadError("PDF okunamadı. Dosya bozuk olabilir.");
  } finally {
    await task.destroy();
  }
}
