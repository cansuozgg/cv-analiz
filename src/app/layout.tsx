import type { Metadata } from "next";
import { Inter, JetBrains_Mono } from "next/font/google";
import "./globals.css";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin", "latin-ext"],
  display: "swap",
});

const jetbrainsMono = JetBrains_Mono({
  variable: "--font-jetbrains-mono",
  subsets: ["latin", "latin-ext"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "CVLens — CV Beceri Analizi ve İlan Eşleştirme",
  description:
    "PDF özgeçmişteki teknik becerileri bulan, örnek ilanlarla karşılaştıran ve eksikleri gösteren web uygulaması.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="tr"
      className={`${inter.variable} ${jetbrainsMono.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col bg-[#FAFAFA] text-[#18181B] font-sans selection:bg-[#0F766E]/15 selection:text-[#0F766E]">
        {children}
      </body>
    </html>
  );
}
