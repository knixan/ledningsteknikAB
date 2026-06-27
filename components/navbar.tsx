"use client";

import Link from "next/link";
import Image from "next/image";
import { useState } from "react";
import { Menu, X, Sun, Moon } from "lucide-react";
import { useTheme } from "@/components/theme-provider";
import { Button } from "@/components/ui/button";
import { useTranslate, useLocales } from "@/locales";

const NAV_LINKS = [
  { href: "#om-oss", key: "nav.about" },
  { href: "#tjanster", key: "nav.services" },
  { href: "#personal", key: "nav.team" },
  { href: "#kontakt", key: "nav.contact" },
  { href: "#hitta-hit", key: "nav.findUs" },
] as const;

export function SiteNavbar() {
  const [open, setOpen] = useState(false);
  const { toggleTheme } = useTheme();
  const { t, onChangeLang } = useTranslate();
  const { currentLang, allLangs } = useLocales();

  const otherLang = allLangs.find((l) => l.value !== currentLang.value)!;

  return (
    <header className="fixed inset-x-0 top-0 z-50 bg-white border-b border-gray-200 shadow-sm">
      <nav className="mx-auto max-w-7xl container-px h-16 flex items-center justify-between">
        <Link href="#top" className="shrink-0 bg-white rounded-md ">
          <Image
            src="/Ledningsteknik-loggo-01.png"
            alt="Ledningsteknik"
            width={140}
            height={40}
            className="h-14 w-auto"
          />
        </Link>

        <ul className="hidden md:flex items-center gap-7 text-sm font-medium">
          {NAV_LINKS.map(({ href, key }) => (
            <li key={href}>
              <Link href={href} className="text-gray-600 hover:text-gray-900 transition-colors">
                {t(key)}
              </Link>
            </li>
          ))}
        </ul>

        <div className="flex items-center gap-2">
          <Button
            variant="ghost"
            size="sm"
            onClick={() => onChangeLang(otherLang.value)}
            aria-label={`Switch to ${otherLang.label}`}
            className="text-sm font-medium gap-1.5 text-gray-700 hover:text-gray-900 hover:bg-gray-100"
          >
            <span>{otherLang.icon}</span>
            <span className="hidden sm:inline">{otherLang.label}</span>
          </Button>
          <Button
            variant="ghost"
            size="icon"
            onClick={toggleTheme}
            aria-label={t("nav.themeAriaLabel")}
            className="text-gray-700 hover:text-gray-900 hover:bg-gray-100"
          >
            <Sun className="h-4 w-4 hidden dark:block" />
            <Moon className="h-4 w-4 dark:hidden" />
          </Button>
          <Button asChild size="sm" className="hidden md:inline-flex">
            <Link href="#kontakt">{t("nav.cta")}</Link>
          </Button>
          <Button
            variant="ghost"
            size="icon"
            className="md:hidden text-gray-700 hover:text-gray-900 hover:bg-gray-100"
            onClick={() => setOpen((v) => !v)}
            aria-label={t("nav.menuAriaLabel")}
          >
            {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </Button>
        </div>
      </nav>

      {open && (
        <div className="md:hidden bg-white border-b border-gray-200 px-6 pb-5">
          <ul className="flex flex-col gap-4 pt-4 text-sm font-medium">
            {NAV_LINKS.map(({ href, key }) => (
              <li key={href}>
                <Link
                  href={href}
                  className="text-gray-600 hover:text-gray-900 transition-colors"
                  onClick={() => setOpen(false)}
                >
                  {t(key)}
                </Link>
              </li>
            ))}
          </ul>
        </div>
      )}
    </header>
  );
}