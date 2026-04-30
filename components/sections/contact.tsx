"use client";

import { useMemo } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { toast } from "sonner";
import { Mail, MapPin, Phone, Send } from "lucide-react";
import { sendContact } from "@/app/actions/contact";
import { useTranslate } from "@/locales";

type ContactData = {
  firstName: string;
  lastName: string;
  email: string;
  phone?: string;
  city?: string;
  message: string;
};

export function Contact() {
  const { t } = useTranslate();

  const schema = useMemo(
    () =>
      z.object({
        firstName: z.string().trim().min(1, t("contact.errorFirstName")).max(80),
        lastName: z.string().trim().min(1, t("contact.errorLastName")).max(80),
        email: z.string().trim().email(t("contact.errorEmail")).max(255),
        phone: z.string().trim().max(40).optional().or(z.literal("")),
        city: z.string().trim().max(80).optional().or(z.literal("")),
        message: z.string().trim().min(5, t("contact.errorMessage")).max(2000),
      }),
    [t]
  );

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
  } = useForm<ContactData>({ resolver: zodResolver(schema) });

  const onSubmit = async (data: ContactData) => {
    const result = await sendContact(data);
    if (result.success) {
      toast.success(t("contact.successMsg"));
      reset();
    } else {
      toast.error(result.error);
    }
  };

  return (
    <section id="kontakt" className="relative py-24 md:py-32 overflow-hidden bg-background">
      <div className="absolute inset-0 -z-10">
        <div className="absolute top-0 left-1/4 h-96 w-96 rounded-full bg-primary/10 blur-3xl" />
        <div className="absolute bottom-0 right-1/4 h-96 w-96 rounded-full bg-accent/10 blur-3xl" />
      </div>

      <div className="mx-auto max-w-7xl container-px">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-start">
          <div>
            <span className="text-xs font-semibold uppercase tracking-[0.2em] text-primary">
              {t("contact.label")}
            </span>
            <h2 className="mt-3 text-3xl md:text-5xl font-bold leading-tight">
              {t("contact.titleLine1")}
              <br />
              {t("contact.titleLine2")}
            </h2>
            <div className="mt-6 h-1 w-16 bg-primary rounded-full" />
            <p className="mt-6 text-muted-foreground text-base md:text-lg">
              {t("contact.description")}
            </p>

            <div className="mt-10 space-y-5">
              <ContactItem
                icon={MapPin}
                title={t("contact.addressLabel")}
                lines={["Hammarvägen 28", "943 36 Öjebyn"]}
              />
              <ContactItem
                icon={Phone}
                title={t("contact.phoneLabel")}
                lines={[
                  t("contact.phone_office"),
                  t("contact.phone_martin"),
                  t("contact.phone_johan"),
                ]}
              />
              <ContactItem icon={Mail} title={t("contact.emailLabel")} lines={["info@ledningsteknik.se"]} />
            </div>
          </div>

          <form
            onSubmit={handleSubmit(onSubmit)}
            noValidate
            className="rounded-2xl border border-border bg-card p-6 md:p-8 shadow-elegant"
          >
            <div className="grid sm:grid-cols-2 gap-4">
              <Field label={t("contact.fieldFirstName")} error={errors.firstName?.message} required>
                <Input {...register("firstName")} maxLength={80} aria-invalid={!!errors.firstName} />
              </Field>
              <Field label={t("contact.fieldLastName")} error={errors.lastName?.message} required>
                <Input {...register("lastName")} maxLength={80} aria-invalid={!!errors.lastName} />
              </Field>
            </div>
            <div className="grid sm:grid-cols-2 gap-4 mt-4">
              <Field label={t("contact.fieldEmail")} error={errors.email?.message} required>
                <Input type="email" {...register("email")} maxLength={255} aria-invalid={!!errors.email} />
              </Field>
              <Field label={t("contact.fieldPhone")} error={errors.phone?.message}>
                <Input type="tel" {...register("phone")} maxLength={40} />
              </Field>
            </div>
            <div className="mt-4">
              <Field label={t("contact.fieldCity")} error={errors.city?.message}>
                <Input {...register("city")} maxLength={80} />
              </Field>
            </div>
            <div className="mt-4">
              <Field label={t("contact.fieldMessage")} error={errors.message?.message} required>
                <Textarea
                  {...register("message")}
                  rows={5}
                  maxLength={2000}
                  placeholder={t("contact.fieldMessagePlaceholder")}
                  aria-invalid={!!errors.message}
                />
              </Field>
            </div>
            <Button
              type="submit"
              size="lg"
              disabled={isSubmitting}
              className="mt-6 w-full h-12 text-base"
            >
              {isSubmitting ? t("contact.submitting") : t("contact.submit")}
              <Send className="ml-2 h-4 w-4" />
            </Button>
          </form>
        </div>
      </div>
    </section>
  );
}

function Field({
  label,
  error,
  required,
  children,
}: {
  label: string;
  error?: string;
  required?: boolean;
  children: React.ReactNode;
}) {
  return (
    <div>
      <Label className="mb-2 block">
        {label} {required && <span className="text-primary">*</span>}
      </Label>
      {children}
      {error && <p className="mt-1 text-xs text-destructive">{error}</p>}
    </div>
  );
}

function ContactItem({
  icon: Icon,
  title,
  lines,
}: {
  icon: React.ComponentType<{ className?: string }>;
  title: string;
  lines: string[];
}) {
  return (
    <div className="flex gap-4">
      <div className="h-11 w-11 shrink-0 rounded-lg gradient-red flex items-center justify-center text-primary-foreground">
        <Icon className="h-5 w-5" />
      </div>
      <div>
        <p className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">{title}</p>
        <div className="mt-1 space-y-0.5">
          {lines.map((l) => (
            <p key={l} className="text-foreground font-medium">
              {l}
            </p>
          ))}
        </div>
      </div>
    </div>
  );
}
