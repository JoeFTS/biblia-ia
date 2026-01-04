import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import { Toaster } from "@/components/ui/sonner";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
});

export const metadata: Metadata = {
  title: "Biblia IA - Tu Biblia con Inteligencia Artificial",
  description:
    "Estudia la Biblia en español con ayuda de inteligencia artificial. Haz preguntas, escucha audio, y profundiza tu fe.",
  keywords: [
    "biblia",
    "español",
    "inteligencia artificial",
    "AI",
    "cristiano",
    "reina valera",
    "devocional",
    "audio biblia",
  ],
  authors: [{ name: "Biblia IA" }],
  openGraph: {
    title: "Biblia IA - Tu Biblia con Inteligencia Artificial",
    description:
      "Estudia la Biblia en español con ayuda de inteligencia artificial.",
    url: "https://bibliaia.app",
    siteName: "Biblia IA",
    locale: "es_ES",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Biblia IA",
    description: "Tu Biblia con Inteligencia Artificial",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="es">
      <body className={`${inter.variable} font-sans antialiased`}>
        {children}
        <Toaster richColors position="top-center" />
      </body>
    </html>
  );
}
