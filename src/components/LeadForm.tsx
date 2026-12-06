"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { animate, motion } from "motion/react";
import { href, type Locale } from "@/lib/i18n";
import { occupancies, parseLead, propertyTypes, step1Fields, type LeadErrors } from "@/lib/lead";
import type { Dict } from "@/content";
import { Arrow, Check, Phone, Shield } from "./Icons";

type Status = "idle" | "sending" | "sent" | "failed";
type Field = keyof LeadErrors;

// One topic per step (Mobbin: Zillow selling funnel), "Step 2 of 4" + segmented bar (Calendly, Fresha),
// side summary card from step 2 (GetYourGuide, Tripadvisor), success with next steps (Employment Hero).
// All fields stay mounted (hidden steps use `hidden`), so one FormData holds the whole lead.
// Step 1 also asks phone + consent and is saved right away (stage "partial"), so owners
// who stop halfway can still be called back.
const stepFields: Field[][] = [
  [...step1Fields],
  ["propertyType", "units"],
  ["occupancy"],
  ["name", "email"],
];

export function LeadForm({ lang, t }: { lang: Locale; t: Dict }) {
  const o = t.offer;
  const f = o.fields;
  const fl = o.flow;
  const formRef = useRef<HTMLFormElement>(null);
  const headRef = useRef<HTMLHeadingElement>(null);
  const alertRef = useRef<HTMLDivElement>(null);
  const doneRef = useRef<HTMLHeadingElement>(null);
  const [step, setStep] = useState(0);
  const [errors, setErrors] = useState<LeadErrors>({});
  const [status, setStatus] = useState<Status>("idle");
  const [country, setCountry] = useState<"NL" | "DE">("NL");
  const [type, setType] = useState<string>("");
  const [address, setAddress] = useState("");
  const [sentEmail, setSentEmail] = useState("");
  const moved = useRef(false);
  const prevStep = useRef(0);
  const formRefSteps = useRef<(HTMLDivElement | null)[]>([]);
  // One id per lead: the step-1 save and the final submit write the same row.
  const leadId = useRef("");

  // Pick up what the hero form passed (?country=&postcode=&houseNumber=&propertyType=).
  // Runs once after hydration: the query string is not known while prerendering.
  /* eslint-disable react-hooks/set-state-in-effect */
  useEffect(() => {
    const q = new URLSearchParams(window.location.search);
    const form = formRef.current;
    if (!form || !q.size) return;
    if (q.get("country") === "DE") setCountry("DE");
    for (const k of ["postcode", "houseNumber"] as const) {
      const el = form.elements.namedItem(k) as HTMLInputElement | null;
      if (el && q.get(k)) el.value = q.get(k)!;
    }
    const p = q.get("propertyType");
    if (p && (propertyTypes as readonly string[]).includes(p)) {
      setType(p);
      const el = form.querySelector<HTMLInputElement>(`input[name=propertyType][value="${p}"]`);
      if (el) el.checked = true;
    }
  }, []);
  /* eslint-enable react-hooks/set-state-in-effect */

  // Move focus to the new step's heading, but not on first load.
  useEffect(() => {
    if (!moved.current) return;
    headRef.current?.focus();
    // Slide the new step in from the side it comes from (Motion). Skipped for reduced motion.
    const dir = step > prevStep.current ? 1 : -1;
    prevStep.current = step;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const ease = [0.16, 1, 0.3, 1] as const;
    const el = formRefSteps.current[step];
    if (el) animate(el, { opacity: [0, 1], x: [dir * 32, 0] }, { duration: 0.5, ease });
    if (headRef.current) animate(headRef.current, { opacity: [0, 1], y: [10, 0] }, { duration: 0.45, ease });
  }, [step]);

  useEffect(() => {
    if (status === "sent") doneRef.current?.focus();
    if (status === "failed") alertRef.current?.focus();
  }, [status]);

  const data = () =>
    ({ ...Object.fromEntries(new FormData(formRef.current!)), lang, id: leadId.current }) as Record<string, unknown>;

  function focusFirstError(errs: LeadErrors) {
    const first = Object.keys(errs)[0];
    requestAnimationFrame(() =>
      formRef.current?.querySelector<HTMLElement>(`[name="${first}"]`)?.focus(),
    );
  }

  function next() {
    const d = data();
    const all = parseLead(d).errors;
    // in on-screen order, so focus lands on the first marked field
    const errs = Object.fromEntries(
      stepFields[step].filter((k) => all[k]).map((k) => [k, all[k]]),
    ) as LeadErrors;
    setErrors(errs);
    if (Object.keys(errs).length) return focusFirstError(errs);
    if (step === 0) {
      // Save step 1 now; the rest can fail or be abandoned without losing the call-back.
      leadId.current ||= crypto.randomUUID();
      fetch("/api/leads", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...d, id: leadId.current, stage: "partial" }),
        keepalive: true,
      }).catch(() => {});
      const pc = String(d.postcode).toUpperCase().replace(/^(\d{4})\s*([A-Z]{2})$/, "$1 $2");
      setAddress(`${pc} ${d.houseNumber}${d.city ? `, ${d.city}` : ""}`);
    }
    moved.current = true;
    setStep(step + 1);
  }

  function back() {
    setErrors({});
    moved.current = true;
    setStep(step - 1);
  }

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (step < 3) return next();
    const d = data();
    const { errors: errs } = parseLead(d);
    setErrors(errs);
    if (Object.keys(errs).length) {
      // A field from an earlier step can only fail if edited by hand; jump back to it.
      const s = stepFields.findIndex((fs) => fs.some((k) => k in errs));
      if (s !== step) setStep(s);
      return focusFirstError(errs);
    }
    setStatus("sending");
    try {
      const res = await fetch("/api/leads", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(d),
      });
      if (res.status === 422) {
        setErrors((await res.json()).errors ?? {});
        setStatus("idle");
        return;
      }
      if (res.ok) setSentEmail(String(d.email));
      setStatus(res.ok ? "sent" : "failed");
    } catch {
      setStatus("failed");
    }
  }

  const msg = (k: Field) => {
    const e = errors[k];
    if (!e) return undefined;
    if (k === "postcode" && e === "invalid") return o.errors.postcode[country];
    if (k === "consent") return o.errors.consent;
    return o.errors[e];
  };
  const err = (k: Field) => (errors[k] ? { "aria-invalid": true as const, "aria-describedby": `${k}-error` } : {});
  const errEl = (k: Field) =>
    errors[k] ? <span id={`${k}-error`} className="field-error">{msg(k)}</span> : null;

  if (status === "sent") {
    return (
      <motion.div
        className="flow-card form-done"
        role="status"
        initial={{ opacity: 0, y: 24, scale: 0.98 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
      >
        <span className="done-icon" aria-hidden="true"><Check size={28} /></span>
        <h2 ref={doneRef} tabIndex={-1}>{o.success.title}</h2>
        <p>{o.success.body}</p>
        <p className="done-echo">
          {address}
          <br />
          {fl.sentTo} <strong>{sentEmail}</strong>
        </p>
        <h3>{fl.nextTitle}</h3>
        <ol className="done-steps">
          {fl.nextSteps.map((s, i) => (
            <li key={s}><span aria-hidden="true">{i + 1}</span>{s}</li>
          ))}
        </ol>
        <div className="done-actions">
          <Link href={href(lang, "home")} className="btn btn-dark">{fl.home}</Link>
          <a className="done-call" href={`tel:${t.footer.phone.replace(/\s/g, "")}`}>
            <Phone size={18} /> {fl.callTitle} {t.footer.phone}
          </a>
        </div>
      </motion.div>
    );
  }

  const multi = type === "building" || type === "portfolio";

  return (
    <div className="flow">
      <form ref={formRef} className="flow-card" onSubmit={onSubmit} noValidate>
        <div className="progress">
          <p className="progress-text">
            {fl.step} {step + 1} {fl.of} 4 · <strong>{fl.labels[step]}</strong>
          </p>
          <ol className="progress-bar" aria-hidden="true">
            {fl.labels.map((l, i) => (
              <li key={l} className={i < step ? "done" : i === step ? "on" : undefined}>
                <span>{l}</span>
              </li>
            ))}
          </ol>
        </div>

        <h2 ref={headRef} tabIndex={-1} className="flow-title">{fl.titles[step]}</h2>

        <div ref={alertRef} tabIndex={-1} className="form-alert" role="alert" hidden={status !== "failed"}>{o.errors.server}</div>

        {/* Step 1: address */}
        <div className="flow-step" hidden={step !== 0} ref={(el) => { formRefSteps.current[0] = el; }}>
          <div className="field">
            <span className="label" id="country-label">{f.country}</span>
            <div className="seg seg-lg" role="radiogroup" aria-labelledby="country-label">
              {(["NL", "DE"] as const).map((c) => (
                <label key={c}>
                  <input type="radio" name="country" value={c} checked={country === c} onChange={() => setCountry(c)} />
                  <span>{f.countries[c]}</span>
                </label>
              ))}
            </div>
          </div>
          <div className="field-row">
            <label className="field">
              <span className="label">{f.postcode}</span>
              <input name="postcode" autoComplete="postal-code" autoCapitalize="characters" inputMode={country === "DE" ? "numeric" : "text"} maxLength={8} placeholder={f.postcodeHint[country]} {...err("postcode")} />
              {errEl("postcode")}
            </label>
            <label className="field field-s">
              <span className="label">{f.houseNumber}</span>
              <input name="houseNumber" maxLength={10} {...err("houseNumber")} />
              {errEl("houseNumber")}
            </label>
          </div>
          <label className="field">
            <span className="label">{f.city} <span className="opt">({f.optional})</span></span>
            <input name="city" autoComplete="address-level2" maxLength={80} />
          </label>
          <label className="field">
            <span className="label">{f.phone}</span>
            <input name="phone" type="tel" autoComplete="tel" maxLength={40} placeholder={country === "DE" ? "+49" : "+31"} {...err("phone")} aria-describedby={errors.phone ? "phone-error phone-hint" : "phone-hint"} />
            <span id="phone-hint" className="hint">{f.phoneHint}</span>
            {errEl("phone")}
          </label>
          {/* Honeypot: hidden from people, bots fill it in. */}
          <label className="hp" aria-hidden="true">
            Website
            <input name="website" tabIndex={-1} autoComplete="off" />
          </label>
          <label className="check">
            <input type="checkbox" name="consent" {...err("consent")} />
            <span>{f.consent} <Link href={href(lang, "privacy")}>{f.consentLink}</Link>.</span>
          </label>
          {errEl("consent")}
        </div>

        {/* Step 2: property */}
        <div className="flow-step" hidden={step !== 1} ref={(el) => { formRefSteps.current[1] = el; }}>
          <div className="field">
            <span className="label" id="type-label">{f.propertyType}</span>
            <div className="tiles" role="radiogroup" aria-labelledby="type-label" {...err("propertyType")}>
              {propertyTypes.map((p) => (
                <label key={p} className="tile">
                  <input type="radio" name="propertyType" value={p} checked={type === p} onChange={() => setType(p)} />
                  <span>{f.propertyTypes[p]}</span>
                </label>
              ))}
            </div>
            {errEl("propertyType")}
          </div>
          {/* Units only matter for buildings and portfolios; a house or apartment is 1. */}
          <label className="field field-s" hidden={!multi}>
            <span className="label">{f.units}</span>
            <input name="units" type="number" inputMode="numeric" min={1} max={999} defaultValue={1} key={multi ? "m" : "s"} {...err("units")} />
            {errEl("units")}
          </label>
        </div>

        {/* Step 3: rental */}
        <div className="flow-step" hidden={step !== 2} ref={(el) => { formRefSteps.current[2] = el; }}>
          <div className="field">
            <span className="label" id="occ-label">{f.occupancy}</span>
            <div className="rows" role="radiogroup" aria-labelledby="occ-label" {...err("occupancy")}>
              {occupancies.map((p) => (
                <label key={p} className="row-option">
                  <input type="radio" name="occupancy" value={p} />
                  <span>{f.occupancies[p]}</span>
                </label>
              ))}
            </div>
            {errEl("occupancy")}
          </div>
          <label className="field">
            <span className="label">{f.message} <span className="opt">({f.optional})</span></span>
            <textarea name="message" rows={3} maxLength={2000} aria-describedby="message-hint" />
            <span id="message-hint" className="hint">{f.messageHint}</span>
          </label>
        </div>

        {/* Step 4: contact */}
        <div className="flow-step" hidden={step !== 3} ref={(el) => { formRefSteps.current[3] = el; }}>
          <label className="field">
            <span className="label">{f.name}</span>
            <input name="name" autoComplete="name" maxLength={120} {...err("name")} />
            {errEl("name")}
          </label>
          <label className="field">
            <span className="label">{f.email}</span>
            <input name="email" type="email" autoComplete="email" maxLength={200} {...err("email")} />
            {errEl("email")}
          </label>
        </div>

        <div className="flow-actions">
          {step > 0 && (
            <button type="button" className="btn btn-outline" onClick={back}>{fl.back}</button>
          )}
          <button type="submit" className="btn btn-accent" disabled={status === "sending"}>
            {step < 3 ? <>{fl.next} <Arrow size={18} /></> : status === "sending" ? o.sending : t.heroForm.submit}
          </button>
        </div>
        <p className="flow-privacy"><Shield size={16} /> {fl.privacy}</p>
      </form>

      {/* Side panel from step 1 on, so the layout never jumps (Mobbin: Opendoor, Zillow seller flow). */}
      <motion.aside
        className="flow-side"
        aria-label={fl.summaryTitle}
        initial={{ opacity: 0, y: 24 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1], delay: 0.15 }}
      >
        <div className="side-photo">
          <Image src="/photos/gabled-row.webp" alt={t.photos["gabled-row"]} fill sizes="(max-width: 960px) 100vw, 360px" />
          <div className="side-address">
            <span>{fl.summaryTitle}</span>
            <strong className={address ? undefined : "is-pending"}>{address || fl.addressPending}</strong>
            {type && <em>{f.propertyTypes[type as keyof typeof f.propertyTypes]}</em>}
          </div>
        </div>
        <div className="side-body">
          <h2>{fl.nextTitle}</h2>
          <ol className="side-steps">
            {fl.nextSteps.map((x, i) => (
              <li key={x}><span aria-hidden="true">{i + 1}</span>{x}</li>
            ))}
          </ol>
          <ul className="side-ticks">
            {fl.ticks.map((x) => <li key={x}><Check size={18} /> {x}</li>)}
          </ul>
          <a className="side-call" href={`tel:${t.footer.phone.replace(/\s/g, "")}`}>
            <span className="side-call-icon" aria-hidden="true"><Phone size={18} /></span>
            <span>
              <small>{fl.callTitle}</small>
              <b>{t.footer.phone}</b>
              <small>{fl.callHours}</small>
            </span>
          </a>
        </div>
      </motion.aside>
    </div>
  );
}
