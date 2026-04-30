"use client";

import Image from "next/image";
import { useTranslate } from "@/locales";

export function Services() {
  const { t } = useTranslate();

  const services = [
    {
      
      titleKey: "services.service1Title",
      textKey: "services.service1Text",
      image: "/bilder/Relining-i-Fastigheter.jpg",
    },
    {
      titleKey: "services.service2Title",
      textKey: "services.service2Text",
      image: "/bilder/Relining-i-Mark.jpg",
    },
    {
     
      titleKey: "services.service3Title",
      textKey: "services.service3Text",
      image: "/bilder/Rorinspektion.jpg",
    },
    {
      
      titleKey: "services.service4Title",
      textKey: "services.service4Text",
      image: null,
    },
  ] as const;

  return (
    <section id="tjanster" className="py-24 md:py-32 bg-background">
      <div className="mx-auto max-w-7xl container-px">
        <div className="max-w-2xl">
          <span className="text-xs font-semibold uppercase tracking-[0.2em] text-primary">
            {t("services.label")}
          </span>
          <h2 className="mt-3 text-3xl md:text-5xl font-bold leading-tight">
            {t("services.title")}
          </h2>
          <div className="mt-6 h-1 w-16 bg-primary rounded-full" />
          <p className="mt-6 text-base md:text-lg text-muted-foreground leading-relaxed">
            {t("services.description")}
          </p>
        </div>

        <div className="mt-14 grid md:grid-cols-2 gap-5">
          {services.map((s, i) => (
            <article
              key={s.titleKey}
              className="group relative overflow-hidden rounded-2xl border border-border bg-card shadow-card hover:shadow-elegant hover:-translate-y-1 transition-all duration-300"
            >
              {/* Image at top */}
              {s.image ? (
                <div className="relative w-full h-48 overflow-hidden">
                  <Image
                    src={s.image}
                    alt=""
                    fill
                    sizes="(max-width: 768px) 100vw, 640px"
                    className="object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                </div>
              ) : (
                <div className="relative w-full h-48 bg-muted flex items-center justify-center">
                  <div className="absolute top-0 right-0 h-32 w-32 rounded-full bg-primary/5 blur-2xl group-hover:bg-primary/10 transition" />
              
                </div>
              )}

              {/* Text content below */}
              <div className="p-8">
              
                <h3 className="mt-6 text-xl md:text-2xl font-bold">{t(s.titleKey)}</h3>
                <p className="mt-3 text-sm md:text-base text-muted-foreground leading-relaxed">
                  {t(s.textKey)}
                </p>
              </div>
            </article>
          ))}
        </div>

       
      </div>
    </section>
  );
}