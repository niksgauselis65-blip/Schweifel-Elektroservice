"use client";

import { useState } from "react";
import Link from "next/link";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import * as z from "zod/mini";
import { AnimatePresence, motion } from "motion/react";
import { CircleCheck, Send } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input, Label, Textarea } from "@/components/ui/input";
import { services, site } from "@/lib/site";

// zod/mini: gleiche Validierung, aber nur ein Bruchteil der Bundle-Größe.
const text = (min: number, error: string) => z.string().check(z.trim(), z.minLength(min, { error }));

const schema = z.object({
  name: text(2, "Bitte geben Sie Ihren Namen an."),
  company: z.optional(z.string().check(z.trim())),
  email: z.email({ error: "Bitte geben Sie eine gültige E-Mail-Adresse an." }),
  phone: z.union(
    [z.literal(""), z.string().check(z.trim(), z.regex(/^[+\d][\d\s/()-]{5,}$/))],
    { error: "Bitte geben Sie eine gültige Telefonnummer an." }
  ),
  service: z.string().check(z.minLength(1, { error: "Bitte wählen Sie eine Leistung." })),
  message: text(10, "Bitte beschreiben Sie kurz, was geprüft werden soll."),
  privacy: z.literal(true, { error: "Bitte stimmen Sie der Datenverarbeitung zu." }),
});

type FormValues = z.input<typeof schema>;

// Statische Website: Die Anfrage wird als vorausgefüllte E-Mail geöffnet.
// Es werden keine Daten an Dritte übertragen. Für Versand ohne Mailprogramm
// kann hier später ein Formular-Dienst angebunden werden.
export function ContactForm({ defaultService = "" }: { defaultService?: string }) {
  const [sent, setSent] = useState(false);
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
  } = useForm<FormValues>({
    resolver: zodResolver(schema),
    defaultValues: { service: defaultService, phone: "", company: "" },
  });

  const onSubmit = (v: FormValues) => {
    const subject = `Anfrage ${v.service} – ${v.name}`;
    const body = [
      `Name: ${v.name}`,
      v.company ? `Firma: ${v.company}` : null,
      `E-Mail: ${v.email}`,
      v.phone ? `Telefon: ${v.phone}` : null,
      `Leistung: ${v.service}`,
      "",
      v.message,
    ]
      .filter((l) => l !== null)
      .join("\n");
    window.location.href = `mailto:${site.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
    setSent(true);
    reset();
  };

  const err = (k: keyof FormValues) =>
    errors[k] ? (
      <p id={`${k}-error`} className="mt-1.5 text-sm font-medium text-signal">
        {errors[k]?.message as string}
      </p>
    ) : null;

  return (
    <AnimatePresence mode="wait" initial={false}>
      {sent ? (
        <motion.div
          key="sent"
          initial={{ opacity: 0, scale: 0.97 }}
          animate={{ opacity: 1, scale: 1 }}
          exit={{ opacity: 0 }}
          className="rounded-lg border-2 border-graphite bg-white p-8"
          role="status"
        >
          <CircleCheck className="size-10 text-signal" aria-hidden />
          <h3 className="mt-4 text-3xl font-bold">Ihre Anfrage liegt im E-Mail-Programm bereit</h3>
          <p className="mt-3 max-w-[55ch] text-cable">
            Prüfen Sie die vorausgefüllte E-Mail und klicken Sie dort auf „Senden“. Hat sich kein Programm geöffnet,
            schreiben Sie direkt an <a className="font-semibold text-graphite underline" href={`mailto:${site.email}`}>{site.email}</a>{" "}
            oder rufen Sie an: <a className="font-semibold text-graphite underline" href={site.phoneHref}>{site.phone}</a>.
          </p>
          <Button variant="outline" className="mt-6" onClick={() => setSent(false)}>
            Neue Anfrage schreiben
          </Button>
        </motion.div>
      ) : (
        <motion.form
          key="form"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onSubmit={handleSubmit(onSubmit)}
          noValidate
          className="grid gap-5 sm:grid-cols-2"
        >
          <div>
            <Label htmlFor="name">Name</Label>
            <Input id="name" autoComplete="name" aria-invalid={!!errors.name} aria-describedby="name-error" {...register("name")} />
            {err("name")}
          </div>
          <div>
            <Label htmlFor="company">Firma <span className="font-normal text-cable">(optional)</span></Label>
            <Input id="company" autoComplete="organization" {...register("company")} />
          </div>
          <div>
            <Label htmlFor="email">E-Mail</Label>
            <Input id="email" type="email" autoComplete="email" aria-invalid={!!errors.email} aria-describedby="email-error" {...register("email")} />
            {err("email")}
          </div>
          <div>
            <Label htmlFor="phone">Telefon <span className="font-normal text-cable">(optional)</span></Label>
            <Input id="phone" type="tel" autoComplete="tel" aria-invalid={!!errors.phone} aria-describedby="phone-error" {...register("phone")} />
            {err("phone")}
          </div>
          <div className="sm:col-span-2">
            <Label htmlFor="service">Worum geht es?</Label>
            <select
              id="service"
              aria-invalid={!!errors.service}
              aria-describedby="service-error"
              className="h-12 w-full rounded-xl border-2 border-line bg-white px-3 text-base text-graphite focus:border-graphite focus:outline-none aria-[invalid=true]:border-signal"
              {...register("service")}
            >
              <option value="">Bitte wählen</option>
              {services.map((s) => (
                <option key={s.slug} value={s.title}>{s.title}</option>
              ))}
              <option value="Sonstiges">Sonstiges</option>
            </select>
            {err("service")}
          </div>
          <div className="sm:col-span-2">
            <Label htmlFor="message">Nachricht</Label>
            <Textarea
              id="message"
              placeholder="z. B. 40 Bürogeräte und 6 Kabeltrommeln, Prüfung im März"
              aria-invalid={!!errors.message}
              aria-describedby="message-error"
              {...register("message")}
            />
            {err("message")}
          </div>
          <div className="sm:col-span-2">
            <label className="flex items-start gap-3 text-sm text-cable">
              <input
                type="checkbox"
                className="mt-0.5 size-5 shrink-0 accent-[var(--color-signal)]"
                aria-invalid={!!errors.privacy}
                aria-describedby="privacy-error"
                {...register("privacy")}
              />
              <span>
                Ich bin einverstanden, dass meine Angaben zur Bearbeitung der Anfrage verwendet werden. Mehr in der{" "}
                <Link href="/datenschutzerklaerung/" className="font-semibold text-graphite underline">Datenschutzerklärung</Link>.
              </span>
            </label>
            {err("privacy")}
          </div>
          <div className="sm:col-span-2">
            <Button type="submit" size="lg" disabled={isSubmitting} className="w-full sm:w-auto">
              <Send /> Anfrage senden
            </Button>
          </div>
        </motion.form>
      )}
    </AnimatePresence>
  );
}
