"use client";

import { MapPin, Navigation } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useTranslate } from "@/locales";

export function FindUs() {
  const { t } = useTranslate();

  const address = "Hammarvägen 28, 943 36 Öjebyn";
  const mapsUrl = `https://www.google.com/maps/dir/?api=1&destination=${encodeURIComponent(address)}`;
  const embedSrc = `https://www.google.com/maps?q=${encodeURIComponent(address)}&output=embed`;

  return (
    <section id="hitta-hit" className="relative py-24 md:py-32 bg-secondary/40">
      <div className="mx-auto max-w-7xl container-px">
        <div className="grid lg:grid-cols-5 gap-10 lg:gap-14 items-center">
          <div className="lg:col-span-2">
            <span className="text-xs font-semibold uppercase tracking-[0.2em] text-primary">
              {t("findUs.label")}
            </span>
            <h2 className="mt-3 text-3xl md:text-5xl font-bold leading-tight">
              {t("findUs.titleLine1")}
              <br />
              {t("findUs.titleLine2")}
            </h2>
            <div className="mt-6 h-1 w-16 bg-primary rounded-full" />
            <p className="mt-6 text-muted-foreground text-base md:text-lg">
              {t("findUs.description")}
            </p>

            <div className="mt-8 flex items-start gap-4 rounded-xl border border-border bg-card p-5 shadow-card">
              <div className="h-11 w-11 shrink-0 rounded-lg gradient-red flex items-center justify-center text-primary-foreground">
                <MapPin className="h-5 w-5" />
              </div>
              <div>
                <p className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">
                  {t("findUs.addressLabel")}
                </p>
                <p className="mt-1 font-medium text-foreground">Ledningsteknik AB</p>
                <p className="text-foreground">Hammarvägen 28</p>
                <p className="text-foreground">943 36 Öjebyn</p>
              </div>
            </div>

            <Button asChild size="lg" className="mt-6 h-12">
              <a href={mapsUrl} target="_blank" rel="noopener noreferrer">
                <Navigation className="mr-2 h-4 w-4" />
                {t("findUs.directions")}
              </a>
            </Button>
          </div>

          <div className="lg:col-span-3">
            <div className="overflow-hidden rounded-2xl border border-border shadow-elegant">
              <iframe
                title={t("findUs.mapTitle")}
                src={embedSrc}
                width="100%"
                height="480"
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                className="block w-full h-[400px] md:h-[480px] border-0"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
