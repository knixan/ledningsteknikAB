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
    <div className="mt-8 flex flex-wrap items-center justify-center gap-x-12 gap-y-6">
      {CERTS.map((cert) => (
        <Dialog.Root key={cert.key}>
          <Dialog.Trigger asChild>
            <button
              className="opacity-90 hover:opacity-100 hover:scale-105 transition-all duration-200 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring rounded"
              aria-label={t(`certInfo.${cert.key}.name`)}
            >
              <Image
                src={cert.src}
                alt={t(`certInfo.${cert.key}.name`)}
                width={cert.width}
                height={cert.height}
                className="h-14 w-auto"
              />
            </button>
          </Dialog.Trigger>

          <Dialog.Portal>
            <Dialog.Overlay className="fixed inset-0 z-50 bg-black/60 backdrop-blur-sm data-[state=open]:animate-in data-[state=closed]:animate-out data-[state=closed]:fade-out-0 data-[state=open]:fade-in-0" />
            <Dialog.Content className="fixed left-1/2 top-1/2 z-50 w-full max-w-lg -translate-x-1/2 -translate-y-1/2 rounded-2xl border border-border bg-card p-6 shadow-elegant data-[state=open]:animate-in data-[state=closed]:animate-out data-[state=closed]:fade-out-0 data-[state=open]:fade-in-0 data-[state=closed]:zoom-out-95 data-[state=open]:zoom-in-95 max-h-[90vh] overflow-y-auto">
              <div className="flex items-start justify-between gap-4 mb-5">
                <div className="bg-white rounded-lg p-3 inline-flex">
                  <Image
                    src={cert.src}
                    alt={t(`certInfo.${cert.key}.name`)}
                    width={cert.width}
                    height={cert.height}
                    className="h-12 w-auto"
                  />
                </div>
                <Dialog.Close className="rounded-lg p-1.5 text-muted-foreground hover:text-foreground hover:bg-muted transition-colors ml-auto">
                  <X className="h-4 w-4" />
                </Dialog.Close>
              </div>

              <Dialog.Title className="text-xl font-bold leading-tight">
                {t(`certInfo.${cert.key}.name`)}
              </Dialog.Title>
              <Dialog.Description className="mt-1 text-sm text-muted-foreground">
                {t(`certInfo.${cert.key}.fullName`)}
              </Dialog.Description>

              <p className="mt-4 text-sm text-foreground/80 leading-relaxed">
                {t(`certInfo.${cert.key}.intro`)}
              </p>

              <dl className="mt-5 space-y-4">
                {cert.rows.map(({ labelKey, textKey }) => (
                  <div key={labelKey}>
                    <dt className="text-xs font-semibold uppercase tracking-wider text-primary">
                      {t(labelKey)}
                    </dt>
                    <dd className="mt-1 text-sm text-muted-foreground leading-relaxed">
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
