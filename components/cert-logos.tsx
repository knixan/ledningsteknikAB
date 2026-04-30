"use client";

import { Dialog } from "radix-ui";
import { X } from "lucide-react";
import Image from "next/image";
import { useTranslate } from "@/locales";

type CertKey = "brif" | "stvf" | "sintef";

interface CertConfig {
  key: CertKey;
  src: string;
  width: number;
  height: number;
  rows: Array<{ labelKey: string; textKey: string }>;
}

const CERTS: CertConfig[] = [
  {
    key: "brif",
    src: "/brif-logo.png",
    width: 120,
    height: 120,
    rows: [
      { labelKey: "certInfo.purposeLabel", textKey: "certInfo.brif.purpose" },
      { labelKey: "certInfo.controlLabel", textKey: "certInfo.brif.control" },
      { labelKey: "certInfo.valueLabel",   textKey: "certInfo.brif.value" },
    ],
  },
  {
    key: "stvf",
    src: "/stvf.png",
    width: 160,
    height: 80,
    rows: [
      { labelKey: "certInfo.purposeLabel", textKey: "certInfo.stvf.purpose" },
      { labelKey: "certInfo.authLabel",    textKey: "certInfo.stvf.auth" },
      { labelKey: "certInfo.valueLabel",   textKey: "certInfo.stvf.value" },
    ],
  },
  {
    key: "sintef",
    src: "/sintef.png",
    width: 120,
    height: 120,
    rows: [
      { labelKey: "certInfo.roleLabel",        textKey: "certInfo.sintef.role" },
      { labelKey: "certInfo.tgLabel",          textKey: "certInfo.sintef.tg" },
      { labelKey: "certInfo.independentLabel", textKey: "certInfo.sintef.independent" },
    ],
  },
];

export function CertLogos() {
  const { t } = useTranslate();

  return (
    <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
      {CERTS.map((cert) => (
        <Dialog.Root key={cert.key}>

          {/* ── Trigger card ── */}
          <Dialog.Trigger asChild>
            <button
              aria-label={t(`certInfo.${cert.key}.name`)}
              className="group flex flex-row sm:flex-col items-center sm:items-start gap-4 sm:gap-0 rounded-2xl border border-border bg-card p-4 sm:p-5 text-left hover:border-primary/40 hover:shadow-sm transition-all duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring w-full"
            >
              <div className="rounded-xl bg-white p-2.5 inline-flex shrink-0 sm:mb-4">
                <Image
                  src={cert.src}
                  alt={t(`certInfo.${cert.key}.name`)}
                  width={cert.width}
                  height={cert.height}
                  className="h-8 w-auto object-contain"
                />
              </div>

              <div className="min-w-0">
                <p className="text-sm font-semibold text-foreground leading-snug">
                  {t(`certInfo.${cert.key}.name`)}
                </p>
                <p className="mt-0.5 text-xs text-muted-foreground leading-relaxed hidden sm:block line-clamp-2">
                  {t(`certInfo.${cert.key}.fullName`)}
                </p>
                <span className="mt-1 sm:mt-3 text-xs font-medium text-primary flex items-center gap-1">
                  Läs mer →
                </span>
              </div>
            </button>
          </Dialog.Trigger>

          {/* ── Dialog ── */}
          <Dialog.Portal>
            <Dialog.Overlay className="fixed inset-0 z-50 bg-black/50 backdrop-blur-sm data-[state=open]:animate-in data-[state=closed]:animate-out data-[state=closed]:fade-out-0 data-[state=open]:fade-in-0" />

            <Dialog.Content className="fixed left-1/2 top-1/2 z-50 w-full max-w-md -translate-x-1/2 -translate-y-1/2 rounded-2xl border border-border bg-card p-6 shadow-xl max-h-[90vh] overflow-y-auto data-[state=open]:animate-in data-[state=closed]:animate-out data-[state=closed]:fade-out-0 data-[state=open]:fade-in-0 data-[state=closed]:zoom-out-95 data-[state=open]:zoom-in-95">

              {/* Header */}
              <div className="flex items-start justify-between gap-4 mb-6">
                <div className="rounded-xl bg-white p-3 inline-flex">
                  <Image
                    src={cert.src}
                    alt={t(`certInfo.${cert.key}.name`)}
                    width={cert.width}
                    height={cert.height}
                    className="h-18 w-auto object-contain"
                  />
                </div>
                <Dialog.Close className="rounded-lg p-1.5 text-muted-foreground hover:text-foreground hover:bg-muted transition-colors ml-auto shrink-0">
                  <X className="h-4 w-4" />
                  <span className="sr-only">Stäng</span>
                </Dialog.Close>
              </div>

              <Dialog.Title className="text-lg font-bold text-foreground leading-snug">
                {t(`certInfo.${cert.key}.name`)}
              </Dialog.Title>
              <Dialog.Description className="mt-1 text-sm text-muted-foreground">
                {t(`certInfo.${cert.key}.fullName`)}
              </Dialog.Description>

              <p className="mt-4 text-sm text-foreground/80 leading-relaxed">
                {t(`certInfo.${cert.key}.intro`)}
              </p>

              {/* Detail rows */}
              <dl className="mt-6 space-y-5">
                {cert.rows.map(({ labelKey, textKey }) => (
                  <div key={labelKey}>
                    <dt className="text-[11px] font-semibold uppercase tracking-widest text-primary mb-1">
                      {t(labelKey)}
                    </dt>
                    <dd className="text-sm text-muted-foreground leading-relaxed">
                      {t(textKey)}
                    </dd>
                  </div>
                ))}
              </dl>

            </Dialog.Content>
          </Dialog.Portal>

        </Dialog.Root>
      ))}
    </div>
  );
}