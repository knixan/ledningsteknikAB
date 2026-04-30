"use client";

import Image from "next/image";
import Link from "next/link";
import { useTranslate } from "@/locales";

export function Footer() {
  const { t } = useTranslate();

  const navLinks = [
    { href: "#om-oss", key: "footer.navAbout" },
    { href: "#tjanster", key: "footer.navRelining" },
    { href: "#tjanster", key: "footer.navInspection" },
    { href: "#brif", key: "footer.navBrif" },
    { href: "#personal", key: "footer.navTeam" },
    { href: "#kontakt", key: "footer.navContact" },
  ] as const;

  return (
    <footer className="bg-[oklch(0.13_0.008_260)] text-white/80">
      <div className="mx-auto max-w-7xl container-px py-16">
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-10">
          <div className="lg:col-span-2">
            <div className="bg-white/95 inline-flex p-3 rounded-lg">
              <Image
                src="/Ledningsteknik-loggo-01.png"
                alt="Ledningsteknik"
                width={200}
                height={60}
                className="h-16 w-auto"
              />
            </div>
            <div className="mt-6 flex items-center gap-4">
              <div className="bg-white rounded-md p-2">
                <Image src="/brif-logo.png" alt="BRiF" width={100} height={100} className="h-9 w-auto" />
              </div>
              <div className="bg-white rounded-md p-2">
                <Image src="/stvf.png" alt="STVF" width={100} height={100} className="h-9 w-auto" />
              </div>
              <div className="bg-white rounded-md p-2">
                <Image src="/sintef.png" alt="SINTEF" width={100} height={100} className="h-9 w-auto" />
              </div>
            </div>
          </div>

          <div>
            <h4 className="text-sm font-semibold uppercase tracking-wider text-white">
              {t("footer.navHeading")}
            </h4>
            <ul className="mt-5 space-y-3 text-sm">
              {navLinks.map(({ href, key }) => (
                <li key={key}>
                  <Link href={href} className="hover:text-primary transition-colors">
                    {t(key)}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="text-sm font-semibold uppercase tracking-wider text-white">
              {t("footer.contactHeading")}
            </h4>
            <address className="mt-5 not-italic space-y-2 text-sm">
              <p className="text-white">Ledningsteknik AB</p>
              <p>Hammarvägen 28</p>
              <p>943 36 Öjebyn</p>
              <p className="pt-2">
                Kontor:{" "}
                <Link href="tel:0911-10515" className="hover:text-primary">
                  0911-105 15
                </Link>
              </p>
              <p>
                Martin:{" "}
                <Link href="tel:0706446575" className="hover:text-primary">
                  070-644 65 75
                </Link>
              </p>
              <p>
                Johan:{" "}
                <Link href="tel:0702942175" className="hover:text-primary">
                  070-294 21 75
                </Link>
              </p>
              <p className="pt-2">
                <Link href="mailto:info@ledningsteknik.se" className="hover:text-primary">
                  info@ledningsteknik.se
                </Link>
              </p>
            </address>
          </div>
        </div>

        <div className="mt-14 pt-6 border-t border-white/10 flex flex-col md:flex-row gap-3 items-center justify-between text-xs text-white/50">
          <p>{t("footer.copyright")}</p>
          <p>{t("footer.credit")}</p>
        </div>
      </div>
    </footer>
  );
}
