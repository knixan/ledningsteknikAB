import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import { ThemeProvider } from "@/components/theme-provider";
import { SiteNavbar } from "@/components/navbar";
import { Footer } from "@/components/footer";
import { Toaster } from "@/components/ui/sonner";
import { LocalizationProvider } from "@/locales";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Ledningsteknik AB – Relining & Rörinspektion i Norrbotten",
  description:
    "Specialister på relining, rörinspektion och kanaltätningar i Piteå, Luleå, Boden, Älvsbyn och Skellefteå. Auktoriserade av BRiF & STVF.",
  openGraph: {
    title: "Ledningsteknik AB – Relining utan att gräva",
    description:
      "Nya rör utan att gräva eller riva. Auktoriserade reliningspecialister i Norr- och Västerbotten.",
    type: "website",
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="sv" className={inter.variable}>
      <body className="font-sans">
        <ThemeProvider>
          <LocalizationProvider>
            <div className="min-h-screen bg-background text-foreground">
              <SiteNavbar />
              <main>{children}</main>
              <Footer />
              <Toaster richColors position="top-right" />
            </div>
          </LocalizationProvider>
        </ThemeProvider>
      </body>
    </html>
  );
}