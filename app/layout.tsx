import type { Metadata } from "next";
import "@fontsource-variable/estedad";
import "@fontsource-variable/noto-naskh-arabic";
import "./globals.css";

export const metadata: Metadata = {
  title: "گروه توسعه و پیشبرد دانش و صنعت گوهر ایرانیان",
  description: "پژوهش، نوآوری و خدمات تخصصی آزمایشگاه گوهرشناسی IGIA Group",
  other: { "codex-preview": "development" },
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="fa" dir="rtl"><body>{children}</body></html>;
}
