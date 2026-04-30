"use client";

import Image from "next/image";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { ArrowRight, MapPin } from "lucide-react";
import { useTranslate } from "@/locales";

export function Hero() {
  const { t } = useTranslate();

  return (
    <section id="top" className="relative min-h-[100svh] flex items-center overflow-hidden">
      <div className="absolute inset-0">
        <Image
          src="/bilder/Rorinspektion.jpg"
          alt={t("hero.imgAlt")}
          fill
          priority
          sizes="100vw"
          className="object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-br from-black/85 via-black/70 to-black/50" />
        <div className="absolute inset-0 bg-gradient-to-t from-background via-background/20 to-transparent" />
      </div>
      <div className="relative mx-auto max-w-7xl container-px py-32 md:py-40 w-full">
        <div className="max-w-3xl">
          <div className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/5 backdrop-blur px-4 py-1.5 text-xs font-medium text-white/90 mb-6">
            <span className="h-1.5 w-1.5 rounded-full bg-primary animate-pulse" />
            {t("hero.badge")}
          </div>
          <h1 className="text-4xl sm:text-5xl md:text-7xl font-bold text-white leading-[1.05]">
            {t("hero.h1")}
            <br />
            <span className="text-primary">{t("hero.h1Highlight")}</span> {t("hero.h1After")}
            <br />
            {t("hero.h1Line3")}
          </h1>
          <p className="mt-6 text-base md:text-lg text-white/80 max-w-xl leading-relaxed">
            {t("hero.description")}
          </p>
          <div className="mt-10 flex flex-col sm:flex-row gap-3">
            <Button asChild size="lg" className="text-base h-12 px-7">
              <Link href="#kontakt">
                {t("hero.ctaPrimary")} <ArrowRight className="ml-2 h-4 w-4" />
              </Link>
            </Button>
            <Button
              asChild
              size="lg"
              variant="outline"
              className="text-base h-12 px-7 border-white/25 bg-white/5 text-white hover:bg-white/10 hover:text-white"
            >
              <Link href="#om-oss">{t("hero.ctaSecondary")}</Link>
            </Button>
          </div>
          <div className="mt-12 flex items-center gap-2 text-sm text-white/70">
            <MapPin className="h-4 w-4" />
            {t("hero.locations")}
          </div>
        </div>
      </div>
    </section>
  );
}
