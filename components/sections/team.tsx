"use client";

import Image from "next/image";
import Link from "next/link";
import { Mail, Phone } from "lucide-react";
import { useTranslate } from "@/locales";

const team = [
  {
    name: "Martin Lindblom",
    roleKey: "team.role_relining_manager",
    phone: "070-644 65 75",
    email: "martin@ltin.se",
    img: "/personal/card-martin.jpg",
  },
  {
    name: "Johan Roos",
    roleKey: "team.role_inspection_manager",
    phone: "070-294 21 75",
    email: "johan@ltin.se",
    img: "/personal/card-johan.jpg",
  },
  { name: "Rasmus Blom", roleKey: "team.role_technician", email: "rasmus@ltin.se", img: "/personal/card-rasmus.jpg" },
  { name: "Axel Carlsson", roleKey: "team.role_technician", email: "axel@ltin.se", img: "/personal/card-axel.jpg" },
  { name: "Peter Lundberg", roleKey: "team.role_technician", email: "peter@ltin.se", img: "/personal/card-peter.jpg" },
] as const;

export function Team() {
  const { t } = useTranslate();

  return (
    <section id="personal" className="py-24 md:py-32 bg-secondary/40">
      <div className="mx-auto max-w-7xl container-px">
        <div className="text-center max-w-2xl mx-auto">
          <span className="text-xs font-semibold uppercase tracking-[0.2em] text-primary">
            {t("team.label")}
          </span>
          <h2 className="mt-3 text-3xl md:text-5xl font-bold leading-tight">{t("team.title")}</h2>
          <div className="mt-6 h-1 w-16 bg-primary rounded-full mx-auto" />
          <p className="mt-6 text-muted-foreground">{t("team.description")}</p>
        </div>
        <div className="mt-16 grid sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5 gap-6">
          {team.map((m) => (
            <article
              key={m.name}
              className="group rounded-xl bg-card border border-border overflow-hidden shadow-card hover:shadow-elegant transition-all duration-300"
            >
              <div className="relative aspect-square overflow-hidden bg-muted">
                <Image
                  src={m.img}
                  alt={m.name}
                  fill
                  sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 20vw"
                  className="object-cover grayscale group-hover:grayscale-0 group-hover:scale-105 transition-all duration-500"
                />
              </div>
              <div className="p-5">
                <h3 className="font-bold text-lg leading-tight">{m.name}</h3>
                <p className="text-xs text-primary font-medium mt-1 uppercase tracking-wide">
                  {t(m.roleKey)}
                </p>
                <div className="mt-4 space-y-2 text-sm">
                  {"phone" in m && m.phone && (
                    <Link
                      href={`tel:${m.phone.replace(/\s/g, "")}`}
                      className="flex items-center gap-2 text-muted-foreground hover:text-primary transition"
                    >
                      <Phone className="h-3.5 w-3.5" />
                      {m.phone}
                    </Link>
                  )}
                  <Link
                    href={`mailto:${m.email}`}
                    className="flex items-center gap-2 text-muted-foreground hover:text-primary transition truncate"
                  >
                    <Mail className="h-3.5 w-3.5 shrink-0" />
                    <span className="truncate">{m.email}</span>
                  </Link>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
