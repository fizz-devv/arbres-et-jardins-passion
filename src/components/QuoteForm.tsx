"use client";

import { useState, type FormEvent } from "react";
import { Check, Copy, Mail, Phone, Send } from "lucide-react";
import { BUSINESS, NEED_OPTIONS } from "@/data/business";

interface FormState {
  need: string;
  clientType: "Particulier" | "Entreprise";
  name: string;
  phone: string;
  email: string;
  city: string;
  message: string;
}

const INITIAL_STATE: FormState = {
  need: NEED_OPTIONS[0],
  clientType: "Particulier",
  name: "",
  phone: "",
  email: "",
  city: "",
  message: "",
};

export function QuoteForm() {
  const [form, setForm] = useState<FormState>(INITIAL_STATE);
  const [prepared, setPrepared] = useState<{
    subject: string;
    body: string;
    mailtoHref: string;
  } | null>(null);
  const [copied, setCopied] = useState(false);

  function buildPayload(data: FormState) {
    const subject = `Demande de devis — ${data.need} (${data.city.trim() || "Secteur La Chevrolière"})`;
    const lines = [
      "Bonjour Monsieur Lambert,",
      "",
      "Je souhaite obtenir un devis pour le projet suivant :",
      "",
      `• Besoin : ${data.need}`,
      `• Profil : ${data.clientType}`,
      `• Commune : ${data.city.trim() || "Non précisée"}`,
      `• Nom : ${data.name.trim()}`,
      `• Téléphone : ${data.phone.trim()}`,
      `• Email : ${data.email.trim() || "Non précisé"}`,
      "",
      "Détails :",
      data.message.trim() || "(Aucun détail complémentaire)",
      "",
      "Cordialement,",
      data.name.trim(),
    ];
    const body = lines.join("\n");
    const mailtoHref = `mailto:${BUSINESS.email}?subject=${encodeURIComponent(
      subject
    )}&body=${encodeURIComponent(body)}`;

    return { subject, body, mailtoHref };
  }

  function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const payload = buildPayload(form);
    setPrepared(payload);
    setCopied(false);

    if (typeof window !== "undefined") {
      window.location.href = payload.mailtoHref;
    }
  }

  async function handleCopy() {
    if (!prepared) return;
    const fullText = `Destinataire : ${BUSINESS.email}\nObjet : ${prepared.subject}\n\n${prepared.body}`;
    try {
      await navigator.clipboard.writeText(fullText);
      setCopied(true);
      setTimeout(() => setCopied(false), 3000);
    } catch {
      setCopied(false);
    }
  }

  return (
    <div className="rounded-3xl border border-[#E2DDD3] bg-white p-6 shadow-soft sm:p-8">
      <div className="mb-6">
        <h2 className="font-serif text-2xl font-semibold text-forest">
          Demande de devis
        </h2>
        <p className="mt-1.5 text-sm text-ink-muted">
          Prépare un email structuré vers{" "}
          <span className="font-medium text-ink">{BUSINESS.email}</span>{" "}
          (copiable en un clic).
        </p>
      </div>

      <form onSubmit={handleSubmit} className="space-y-4">
        <div>
          <label
            htmlFor="need"
            className="block text-sm font-semibold text-ink"
          >
            Nature du besoin <span className="text-earth">*</span>
          </label>
          <select
            id="need"
            name="need"
            required
            value={form.need}
            onChange={(e) => setForm({ ...form, need: e.target.value })}
            className="mt-1.5 w-full rounded-xl border border-[#D8D1C4] bg-stonebg/60 px-3.5 py-2.5 text-sm text-ink focus:border-forest focus:bg-white focus:outline-none focus:ring-2 focus:ring-forest/20"
          >
            {NEED_OPTIONS.map((option) => (
              <option key={option} value={option}>
                {option}
              </option>
            ))}
          </select>
        </div>

        <fieldset>
          <legend className="text-sm font-semibold text-ink">Profil</legend>
          <div className="mt-1.5 grid grid-cols-2 gap-3">
            {(["Particulier", "Entreprise"] as const).map((type) => {
              const active = form.clientType === type;
              return (
                <label
                  key={type}
                  className={`flex cursor-pointer items-center justify-center rounded-xl border px-4 py-2 text-sm font-medium transition-colors ${
                    active
                      ? "border-forest bg-forest text-stonebg"
                      : "border-[#D8D1C4] bg-stonebg/50 text-ink hover:border-forest/50"
                  }`}
                >
                  <input
                    type="radio"
                    name="clientType"
                    value={type}
                    checked={active}
                    onChange={() => setForm({ ...form, clientType: type })}
                    className="sr-only"
                  />
                  <span>{type}</span>
                </label>
              );
            })}
          </div>
        </fieldset>

        <div className="grid gap-4 sm:grid-cols-2">
          <div>
            <label
              htmlFor="name"
              className="block text-sm font-semibold text-ink"
            >
              Nom et prénom <span className="text-earth">*</span>
            </label>
            <input
              id="name"
              name="name"
              type="text"
              required
              autoComplete="name"
              placeholder="Ex. Marie Durand"
              value={form.name}
              onChange={(e) => setForm({ ...form, name: e.target.value })}
              className="mt-1.5 w-full rounded-xl border border-[#D8D1C4] bg-stonebg/60 px-3.5 py-2.5 text-sm text-ink placeholder:text-ink-muted/60 focus:border-forest focus:bg-white focus:outline-none focus:ring-2 focus:ring-forest/20"
            />
          </div>
          <div>
            <label
              htmlFor="city"
              className="block text-sm font-semibold text-ink"
            >
              Commune <span className="text-earth">*</span>
            </label>
            <input
              id="city"
              name="city"
              type="text"
              required
              autoComplete="address-level2"
              placeholder="Ex. La Chevrolière, Rezé..."
              value={form.city}
              onChange={(e) => setForm({ ...form, city: e.target.value })}
              className="mt-1.5 w-full rounded-xl border border-[#D8D1C4] bg-stonebg/60 px-3.5 py-2.5 text-sm text-ink placeholder:text-ink-muted/60 focus:border-forest focus:bg-white focus:outline-none focus:ring-2 focus:ring-forest/20"
            />
          </div>
        </div>

        <div className="grid gap-4 sm:grid-cols-2">
          <div>
            <label
              htmlFor="phone"
              className="block text-sm font-semibold text-ink"
            >
              Téléphone <span className="text-earth">*</span>
            </label>
            <input
              id="phone"
              name="phone"
              type="tel"
              required
              autoComplete="tel"
              placeholder="Ex. 06 00 00 00 00"
              value={form.phone}
              onChange={(e) => setForm({ ...form, phone: e.target.value })}
              className="mt-1.5 w-full rounded-xl border border-[#D8D1C4] bg-stonebg/60 px-3.5 py-2.5 text-sm text-ink placeholder:text-ink-muted/60 focus:border-forest focus:bg-white focus:outline-none focus:ring-2 focus:ring-forest/20"
            />
          </div>
          <div>
            <label
              htmlFor="email"
              className="block text-sm font-semibold text-ink"
            >
              Email
            </label>
            <input
              id="email"
              name="email"
              type="email"
              autoComplete="email"
              placeholder="Ex. vous@exemple.fr"
              value={form.email}
              onChange={(e) => setForm({ ...form, email: e.target.value })}
              className="mt-1.5 w-full rounded-xl border border-[#D8D1C4] bg-stonebg/60 px-3.5 py-2.5 text-sm text-ink placeholder:text-ink-muted/60 focus:border-forest focus:bg-white focus:outline-none focus:ring-2 focus:ring-forest/20"
            />
          </div>
        </div>

        <div>
          <label
            htmlFor="message"
            className="block text-sm font-semibold text-ink"
          >
            Votre projet <span className="text-earth">*</span>
          </label>
          <textarea
            id="message"
            name="message"
            rows={4}
            required
            placeholder="Surface approximative, travaux souhaités, disponibilités..."
            value={form.message}
            onChange={(e) => setForm({ ...form, message: e.target.value })}
            className="mt-1.5 w-full rounded-xl border border-[#D8D1C4] bg-stonebg/60 px-3.5 py-2.5 text-sm text-ink placeholder:text-ink-muted/60 focus:border-forest focus:bg-white focus:outline-none focus:ring-2 focus:ring-forest/20"
          />
        </div>

        <div className="flex flex-col gap-3 pt-1 sm:flex-row sm:items-center">
          <button
            type="submit"
            className="inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-full bg-forest px-6 py-3 text-sm font-semibold text-stonebg shadow-sm transition-colors hover:bg-forest-light focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-forest focus-visible:ring-offset-2"
          >
            <Send className="h-4 w-4 shrink-0" aria-hidden="true" />
            <span>Préparer ma demande</span>
          </button>
          <a
            href={BUSINESS.phoneHref}
            className="inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-full border border-forest/25 bg-stonebg px-5 py-3 text-sm font-semibold text-forest transition-colors hover:bg-sage-soft focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-forest focus-visible:ring-offset-2"
          >
            <Phone className="h-4 w-4 shrink-0 text-earth" aria-hidden="true" />
            <span>{BUSINESS.phoneDisplay}</span>
          </a>
        </div>
      </form>

      {prepared && (
        <div
          role="status"
          aria-live="polite"
          className="mt-6 rounded-2xl border border-sage/30 bg-sage-soft/70 p-4 sm:p-5"
        >
          <div className="flex flex-wrap items-start justify-between gap-3">
            <div>
              <p className="text-sm font-semibold text-forest">
                Email préparé
              </p>
              <p className="mt-0.5 text-xs text-ink-muted">
                Copiez le récapitulatif ou ouvrez directement votre messagerie.
              </p>
            </div>
            <div className="flex flex-wrap gap-2">
              <button
                type="button"
                onClick={handleCopy}
                className="inline-flex items-center gap-1.5 whitespace-nowrap rounded-full border border-forest/25 bg-white px-3.5 py-2 text-xs font-semibold text-forest transition-colors hover:bg-stonebg"
              >
                {copied ? (
                  <>
                    <Check className="h-3.5 w-3.5 text-sage" aria-hidden="true" />
                    <span>Copié</span>
                  </>
                ) : (
                  <>
                    <Copy className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>Copier</span>
                  </>
                )}
              </button>
              <a
                href={prepared.mailtoHref}
                className="inline-flex items-center gap-1.5 whitespace-nowrap rounded-full bg-forest px-3.5 py-2 text-xs font-semibold text-stonebg transition-colors hover:bg-forest-light"
              >
                <Mail className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Ouvrir la messagerie</span>
              </a>
            </div>
          </div>

          <pre className="mt-3 max-h-48 overflow-auto whitespace-pre-wrap rounded-xl border border-[#DCE5DF] bg-white p-3 font-sans text-xs leading-relaxed text-ink">
            {`À : ${BUSINESS.email}\nObjet : ${prepared.subject}\n\n${prepared.body}`}
          </pre>
        </div>
      )}
    </div>
  );
}
