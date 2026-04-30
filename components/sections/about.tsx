"use client";

import { Award, Leaf, ShieldCheck } from "lucide-react";
import { Trans } from "react-i18next";
import { useTranslate } from "@/locales";
import { CertLogos } from "@/components/cert-logos";

export function About() {
  const { t } = useTranslate();

  const values = [
    { icon: ShieldCheck, titleKey: "about.value1Title", textKey: "about.value1Text" },
    { icon: Award, titleKey: "about.value2Title", textKey: "about.value2Text" },
    { icon: Leaf, titleKey: "about.value3Title", textKey: "about.value3Text" },
  ] as const;

  return (
    <section id="om-oss" className="py-24 md:py-32 bg-background">
      <div className="mx-auto max-w-7xl container-px">
        <div className="grid lg:grid-cols-12 gap-12 lg:gap-16 items-start">
          <div className="lg:col-span-5">
            <span className="text-xs font-semibold uppercase tracking-[0.2em] text-primary">
              {t("about.label")}
            </span>
            <h2 className="mt-3 text-3xl md:text-5xl font-bold leading-tight">
              {t("about.title")}
              <span className="text-primary">.</span>
            </h2>
            <div className="mt-6 h-1 w-16 bg-primary rounded-full" />
          </div>
          <div className="lg:col-span-7 space-y-5 text-base md:text-lg text-muted-foreground leading-relaxed">
            <p>
              <Trans
                i18nKey="about.p1"
                components={{ bold: <strong className="text-foreground" /> }}
              />
            </p>
            <p>
              <Trans
                i18nKey="about.p2"
                components={{ bold: <strong className="text-foreground" /> }}
              />
            </p>
            <p>{t("about.p3")}</p>
          </div>
        </div>

        <div className="mt-20 grid md:grid-cols-3 gap-6">
          {values.map((item) => (
            <div
              key={item.titleKey}
              className="group rounded-xl border border-border bg-card p-7 shadow-card hover:border-primary/50 transition-colors"
            >
              <div className="h-11 w-11 rounded-lg gradient-red flex items-center justify-center text-primary-foreground">
                <item.icon className="h-5 w-5" />
              </div>
              <h3 className="mt-5 text-lg font-semibold">{t(item.titleKey)}</h3>
              <p className="mt-2 text-sm text-muted-foreground leading-relaxed">{t(item.textKey)}</p>
            </div>
          ))}
        </div>

        <div className="mt-16 pt-12 border-t border-border">
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-muted-foreground text-center">
            {t("about.certLabel")}
          </p>
          <CertLogos />
        </div>
      </div>
    </section>
  );
}
