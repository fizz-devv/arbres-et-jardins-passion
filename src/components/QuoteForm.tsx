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
      "Je souhaite obtenir des renseignements / un devis pour le projet suivant :",
      "",
      `• Besoin principal : ${data.need}`,
      `• Profil : ${data.clientType}`,
      `• Commune du chantier : ${data.city.trim() || "Non précisée"}`,
      `• Nom / Prénom : ${data.name.trim()}`,
      `• Téléphone : ${data.phone.trim()}`,
      `• Email : ${data.email.trim() || "Non précisé"}`,
      "",
      "Détails du projet :",
      data.message.trim() || "(Aucun détail complémentaire précisé)",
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
        <p className="text-xs font-semibold uppercase tracking-[0.16em] text-earth">
          Devis &amp; Premier échange
        </p>
        <h3 className="mt-1 font-serif text-2xl font-semibold text-forest sm:text-3xl">
          Décrivez votre projet
        </h3>
        <p className="mt-2 text-sm leading-relaxed text-ink-muted">
          Remplissez ces quelques champs : votre demande prépare un email
          structuré prêt à envoyer vers{" "}
          <span className="font-medium text-ink">{BUSINESS.email}</span> (et
          copiable en un clic).
        </p>
      </div>

      <form onSubmit={handleSubmit} className="space-y-5">
        {/* Type de besoin */}
        <div>
          <label
            htmlFor="need"
            className="block text-sm font-semibold text-ink"
          >
            Nature de votre besoin <span className="text-earth">*</span>
          </label>
          <select
            id="need"
            name="need"
            required
            value={form.need}
            onChange={(e) => setForm({ ...form, need: e.target.value })}
            className="mt-1.5 w-full rounded-xl border border-[#D8D1C4] bg-stonebg/60 px-3.5 py-3 text-sm text-ink transition-colors focus:border-forest focus:bg-white focus:outline-none focus:ring-2 focus:ring-forest/20"
          >
            {NEED_OPTIONS.map((option) => (
              <option key={option} value={option}>
                {option}
              </option>
            ))}
          </select>
        </div>

        {/* Profil */}
        <fieldset>
          <legend className="text-sm font-semibold text-ink">
            Vous êtes
          </legend>
          <div className="mt-1.5 grid grid-cols-2 gap-3">
            {(["Particulier", "Entreprise"] as const).map((type) => {
              const active = form.clientType === type;
              return (
                <label
                  key={type}
                  className={`flex cursor-pointer items-center justify-center gap-2 rounded-xl border px-4 py-2.5 text-sm font-medium transition-colors ${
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

        {/* Nom & Commune */}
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
              className="mt-1.5 w-full rounded-xl border border-[#D8D1C4] bg-stonebg/60 px-3.5 py-3 text-sm text-ink placeholder:text-ink-muted/60 focus:border-forest focus:bg-white focus:outline-none focus:ring-2 focus:ring-forest/20"
            />
          </div>
          <div>
            <label
              htmlFor="city"
              className="block text-sm font-semibold text-ink"
            >
              Commune du jardin <span className="text-earth">*</span>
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
              className="mt-1.5 w-full rounded-xl border border-[#D8D1C4] bg-stonebg/60 px-3.5 py-3 text-sm text-ink placeholder:text-ink-muted/60 focus:border-forest focus:bg-white focus:outline-none focus:ring-2 focus:ring-forest/20"
            />
          </div>
        </div>

        {/* Téléphone & Email */}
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
              className="mt-1.5 w-full rounded-xl border border-[#D8D1C4] bg-stonebg/60 px-3.5 py-3 text-sm text-ink placeholder:text-ink-muted/60 focus:border-forest focus:bg-white focus:outline-none focus:ring-2 focus:ring-forest/20"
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
              className="mt-1.5 w-full rounded-xl border border-[#D8D1C4] bg-stonebg/60 px-3.5 py-3 text-sm text-ink placeholder:text-ink-muted/60 focus:border-forest focus:bg-white focus:outline-none focus:ring-2 focus:ring-forest/20"
            />
          </div>
        </div>

        {/* Message */}
        <div>
          <label
            htmlFor="message"
            className="block text-sm font-semibold text-ink"
          >
            Votre projet en quelques lignes{" "}
            <span className="text-earth">*</span>
          </label>
          <textarea
            id="message"
            name="message"
            rows={4}
            required
            placeholder="Décrivez la surface approximative, le type d'aménagement ou d'entretien souhaité, et vos disponibilités..."
            value={form.message}
            onChange={(e) => setForm({ ...form, message: e.target.value })}
            className="mt-1.5 w-full rounded-xl border border-[#D8D1C4] bg-stonebg/60 px-3.5 py-3 text-sm text-ink placeholder:text-ink-muted/60 focus:border-forest focus:bg-white focus:outline-none focus:ring-2 focus:ring-forest/20"
          />
        </div>

        <div className="flex flex-col gap-3 pt-1 sm:flex-row sm:items-center">
          <button
            type="submit"
            className="inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-full bg-forest px-6 py-3.5 text-sm font-semibold text-stonebg shadow-sm transition-colors hover:bg-forest-light focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-forest focus-visible:ring-offset-2"
          >
            <Send className="h-4 w-4 shrink-0" aria-hidden="true" />
            <span>Préparer ma demande par email</span>
          </button>
          <a
            href={BUSINESS.phoneHref}
            className="inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-full border border-forest/25 bg-stonebg px-5 py-3.5 text-sm font-semibold text-forest transition-colors hover:bg-sage-soft focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-forest focus-visible:ring-offset-2"
          >
            <Phone className="h-4 w-4 shrink-0 text-earth" aria-hidden="true" />
            <span>{BUSINESS.phoneDisplay}</span>
          </a>
        </div>
      </form>

      {/* Récapitulatif préparé */}
      {prepared && (
        <div
          role="status"
          aria-live="polite"
          className="mt-6 rounded-2xl border border-sage/30 bg-sage-soft/70 p-5"
        >
          <div className="flex flex-wrap items-start justify-between gap-3">
            <div>
              <p className="text-sm font-semibold text-forest">
                Votre demande est prête à être envoyée
              </p>
              <p className="mt-1 text-xs text-ink-muted">
                Si votre messagerie ne s&apos;est pas ouverte automatiquement,
                copiez le récapitulatif ci-dessous ou cliquez sur le bouton
                d&apos;ouverture directe.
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
                    <span>Récapitulatif copié</span>
                  </>
                ) : (
                  <>
                    <Copy className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>Copier le récapitulatif</span>
                  </>
                )}
              </button>
              <a
                href={prepared.mailtoHref}
                className="inline-flex items-center gap-1.5 whitespace-nowrap rounded-full bg-forest px-3.5 py-2 text-xs font-semibold text-stonebg transition-colors hover:bg-forest-light"
              >
                <Mail className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Ouvrir mon logiciel mail</span>
              </a>
            </div>
          </div>

          <pre className="mt-4 max-h-56 overflow-auto whitespace-pre-wrap rounded-xl border border-[#DCE5DF] bg-white p-3.5 font-sans text-xs leading-relaxed text-ink">
            {`À : ${BUSINESS.email}\nObjet : ${prepared.subject}\n\n${prepared.body}`}
          </pre>
        </div>
      )}
    </div>
  );
}
