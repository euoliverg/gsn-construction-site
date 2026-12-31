import { useEffect, useId, useRef, useState, type FormEvent } from "react";
import { useSearchParams } from "react-router-dom";
import { AlertCircle, CheckCircle2, Loader2, Lock, MessageSquare, Phone } from "lucide-react";
import { LEAD_FORM } from "../config/site";
import { COMPANY, SERVICE_OPTIONS } from "../lib/content";
import { getAttribution, trackFormError, trackLead } from "../lib/tracking";
import { useChat } from "../context/ChatContext";
import { PhoneLink, btn } from "./ui";

type Fields = { name: string; phone: string; email: string; service: string; details: string };
type Errors = Partial<Record<keyof Fields, string>>;
const EMPTY: Fields = { name: "", phone: "", email: "", service: "", details: "" };

const formatPhone = (v: string) => {
  const d = v.replace(/\D/g, "").replace(/^1(?=\d{10})/, "").slice(0, 10);
  if (d.length < 4) return d;
  if (d.length < 7) return `(${d.slice(0, 3)}) ${d.slice(3)}`;
  return `(${d.slice(0, 3)}) ${d.slice(3, 6)}-${d.slice(6)}`;
};

function validate(f: Fields): Errors {
  const e: Errors = {};
  if (f.name.trim().length < 2) e.name = "Please enter your full name.";
  if (f.phone.replace(/\D/g, "").length !== 10) e.phone = "Please enter a 10-digit phone number.";
  if (f.email.trim() && !/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(f.email.trim())) e.email = "Please enter a valid email address.";
  if (!f.service) e.service = "Please choose the service you need.";
  return e;
}

/** Lead form → FormSubmit (business inbox) or a custom endpoint. Success is only shown after the server accepts it. */
export default function LeadForm({ location = "estimate_form", compact = false }: { location?: string; compact?: boolean }) {
  const uid = useId();
  const [params] = useSearchParams();
  const { openChatWith } = useChat();
  const [f, setF] = useState<Fields>(() => {
    const s = params.get("service");
    return { ...EMPTY, service: SERVICE_OPTIONS.some((o) => o.value === s) ? s! : "" };
  });
  const [errors, setErrors] = useState<Errors>({});
  const [touched, setTouched] = useState<Partial<Record<keyof Fields, boolean>>>({});
  const [status, setStatus] = useState<"idle" | "sending" | "sent" | "error">("idle");
  const [honey, setHoney] = useState("");
  const startedAt = useRef(Date.now());
  const formRef = useRef<HTMLFormElement>(null);

  // Service cards elsewhere on the page can preselect a service
  useEffect(() => {
    const on = (e: Event) => {
      const v = (e as CustomEvent<string>).detail;
      if (SERVICE_OPTIONS.some((o) => o.value === v)) setF((x) => ({ ...x, service: v }));
    };
    window.addEventListener("gsn:service", on);
    return () => window.removeEventListener("gsn:service", on);
  }, []);

  const set = <K extends keyof Fields>(k: K, v: string) => {
    const next = { ...f, [k]: k === "phone" ? formatPhone(v) : v };
    setF(next);
    if (touched[k]) setErrors(validate(next));
  };
  const blur = (k: keyof Fields) => {
    setTouched((t) => ({ ...t, [k]: true }));
    setErrors(validate(f));
  };

  async function submit(e: FormEvent) {
    e.preventDefault();
    const errs = validate(f);
    setErrors(errs);
    setTouched({ name: true, phone: true, email: true, service: true });
    if (Object.keys(errs).length) {
      const first = (["name", "phone", "email", "service"] as const).find((k) => errs[k]);
      formRef.current?.querySelector<HTMLElement>(`[name="${first}"]`)?.focus();
      return;
    }
    // Spam protection: hidden honeypot + minimum fill time. Bots get a silent no-op.
    if (honey || Date.now() - startedAt.current < 2500) {
      setStatus("sent");
      return;
    }
    setStatus("sending");
    const serviceLabel = SERVICE_OPTIONS.find((o) => o.value === f.service)?.label ?? f.service;
    const attribution = getAttribution();
    try {
      const res = await fetch(LEAD_FORM.endpoint, {
        method: "POST",
        headers: { "Content-Type": "application/json", Accept: "application/json" },
        body: JSON.stringify({
          _subject: `New estimate request — ${serviceLabel} — ${f.name.trim()}`,
          _template: "table",
          _captcha: "false",
          _honey: honey,
          _replyto: f.email.trim() || undefined,
          Name: f.name.trim(),
          Phone: f.phone,
          Email: f.email.trim() || "(not provided)",
          Service: serviceLabel,
          "Project details": f.details.trim() || "(not provided)",
          "Submitted from": `${window.location.origin}${window.location.pathname} (${location})`,
          ...Object.fromEntries(Object.entries(attribution).map(([k, v]) => [`Tracking: ${k}`, v])),
        }),
      });
      const data = await res.json().catch(() => ({}));
      const ok = res.ok && (data.success === undefined || data.success === true || data.success === "true");
      if (!ok) throw new Error(data.message || `HTTP ${res.status}`);
      setStatus("sent");
      trackLead({ service: f.service, form: location });
    } catch (err) {
      setStatus("error");
      trackFormError({ form: location, reason: String((err as Error).message).slice(0, 120) });
    }
  }

  if (status === "sent") {
    return (
      <div role="status" className="border border-brand-200 bg-brand-50 p-8 sm:p-10">
        <CheckCircle2 size={36} className="text-brand-600" aria-hidden />
        <h3 className="mt-5 font-display text-2xl font-semibold text-navy-950">Thank you{f.name ? `, ${f.name.trim().split(" ")[0]}` : ""}. Your request was sent.</h3>
        <p className="mt-3 max-w-lg leading-relaxed text-navy-700/80">GSN Construction received your project details and will contact you at <strong className="tabular">{f.phone || "the number you provided"}</strong>. If it's urgent, call us directly.</p>
        <div className="mt-7 flex flex-col gap-3 sm:flex-row">
          <PhoneLink location={`${location}_success`} className={`${btn("primary")} gap-2`} />
          <button type="button" className={`${btn("outline")} gap-2`} onClick={() => openChatWith(f.name.trim(), `Hi, I just requested a free estimate for ${SERVICE_OPTIONS.find((o) => o.value === f.service)?.label ?? "a project"}. ${f.details}`.trim())}>
            <MessageSquare size={16} aria-hidden /> Chat with us
          </button>
        </div>
      </div>
    );
  }

  const field = "mt-2 block w-full rounded-[3px] border bg-white px-4 text-[1rem] text-navy-950 placeholder:text-navy-700/40 transition-colors focus:border-brand-500 focus:outline-none focus:ring-4 focus:ring-brand-100";
  const err = (k: keyof Fields) => (touched[k] && errors[k] ? errors[k] : undefined);
  const cls = (k: keyof Fields) => `${field} ${err(k) ? "border-red-500" : "border-navy-900/15 hover:border-navy-900/30"}`;
  const label = (k: keyof Fields, children: string, req?: boolean) => (
    <label htmlFor={`${uid}-${k}`} className="text-[0.78rem] font-semibold uppercase tracking-[0.1em] text-navy-800">
      {children} {req ? <span className="text-red-600" aria-hidden>*</span> : <span className="font-normal normal-case tracking-normal text-navy-700/75">(optional)</span>}
    </label>
  );
  const msg = (k: keyof Fields) => err(k) ? <p id={`${uid}-${k}-err`} className="mt-1.5 flex items-center gap-1.5 text-sm text-red-600"><AlertCircle size={14} aria-hidden />{err(k)}</p> : null;
  const aria = (k: keyof Fields) => ({ "aria-invalid": !!err(k) || undefined, "aria-describedby": err(k) ? `${uid}-${k}-err` : undefined });

  return (
    <form ref={formRef} onSubmit={submit} noValidate className="grid gap-5" aria-label="Request a free estimate">
      <div className={`grid gap-5 ${compact ? "" : "sm:grid-cols-2"}`}>
        <div>
          {label("name", "Full name", true)}
          <input id={`${uid}-name`} name="name" autoComplete="name" required value={f.name} onChange={(e) => set("name", e.target.value)} onBlur={() => blur("name")} className={`${cls("name")} h-[52px]`} placeholder="Jane Smith" {...aria("name")} />
          {msg("name")}
        </div>
        <div>
          {label("phone", "Phone number", true)}
          <input id={`${uid}-phone`} name="phone" type="tel" inputMode="tel" autoComplete="tel-national" required value={f.phone} onChange={(e) => set("phone", e.target.value)} onBlur={() => blur("phone")} className={`${cls("phone")} h-[52px] tabular`} placeholder="(206) 555-0123" {...aria("phone")} />
          {msg("phone")}
        </div>
        <div>
          {label("email", "Email address")}
          <input id={`${uid}-email`} name="email" type="email" inputMode="email" autoComplete="email" value={f.email} onChange={(e) => set("email", e.target.value)} onBlur={() => blur("email")} className={`${cls("email")} h-[52px]`} placeholder="you@example.com" {...aria("email")} />
          {msg("email")}
        </div>
        <div>
          {label("service", "Service needed", true)}
          <select id={`${uid}-service`} name="service" required value={f.service} onChange={(e) => { set("service", e.target.value); setTouched((t) => ({ ...t, service: true })); }} onBlur={() => blur("service")} className={`${cls("service")} h-[52px] appearance-none bg-[url('data:image/svg+xml;utf8,<svg xmlns=%22http://www.w3.org/2000/svg%22 width=%2212%22 height=%228%22 fill=%22none%22><path d=%22M1 1.5l5 5 5-5%22 stroke=%22%23102338%22 stroke-width=%221.6%22/></svg>')] bg-[right_1rem_center] bg-no-repeat pr-10 ${f.service ? "" : "text-navy-700/70"}`} {...aria("service")}>
            <option value="" disabled>Select a service</option>
            {SERVICE_OPTIONS.map((o) => <option key={o.value} value={o.value} className="text-navy-950">{o.label}</option>)}
          </select>
          {msg("service")}
        </div>
      </div>
      <div>
        {label("details", "Project description")}
        <textarea id={`${uid}-details`} name="details" rows={compact ? 3 : 4} value={f.details} onChange={(e) => set("details", e.target.value)} className={`${cls("details")} resize-y py-3.5`} placeholder="What would you like done? Size, location in the home, timing…" maxLength={2000} />
      </div>

      {/* honeypot — hidden from people, visible to bots */}
      <div aria-hidden="true" className="absolute -left-[9999px] h-px w-px overflow-hidden">
        <label htmlFor={`${uid}-company`}>Company</label>
        <input id={`${uid}-company`} name="company" tabIndex={-1} autoComplete="off" value={honey} onChange={(e) => setHoney(e.target.value)} />
      </div>

      {status === "error" && (
        <div role="alert" className="flex gap-3 border border-red-200 bg-red-50 p-4 text-sm text-red-800">
          <AlertCircle size={18} className="mt-0.5 shrink-0" aria-hidden />
          <p>We couldn't send your request right now. Please try again, or call us at <a className="font-semibold underline" href={COMPANY.phones[0].href}>{COMPANY.phones[0].label}</a>.</p>
        </div>
      )}

      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <button type="submit" disabled={status === "sending"} className={`${btn("primary", "lg")} w-full disabled:cursor-wait disabled:opacity-80 sm:w-auto`}>
          {status === "sending" ? <><Loader2 size={18} className="animate-spin" aria-hidden /> Sending…</> : <>Request My Free Estimate</>}
        </button>
        <p className="flex items-center gap-2 text-xs text-navy-700/80"><Lock size={13} aria-hidden /> Your information is only used to respond to your request.</p>
      </div>
      <p className="text-sm text-navy-700/70">
        Prefer to talk? <PhoneLink location={`${location}_inline`} icon={false} className="font-semibold text-brand-700 underline-offset-4 hover:underline" /> <span aria-hidden>·</span> <PhoneLink phone={COMPANY.phones[1]} location={`${location}_inline`} icon={false} className="font-semibold text-brand-700 underline-offset-4 hover:underline" />
      </p>
    </form>
  );
}

export function EstimateSection({ location = "estimate_section" }: { location?: string }) {
  return (
    <section id="estimate" className="scroll-mt-20 bg-white py-24 sm:py-32" aria-labelledby={`${location}-title`}>
      <div className="shell grid gap-14 lg:grid-cols-12 lg:gap-16">
        <div className="lg:col-span-5">
          <p className="eyebrow text-brand-600">Request a Free Estimate</p>
          <h2 id={`${location}-title`} className="mt-5 text-balance font-display text-4xl font-semibold leading-[1.05] text-navy-950 sm:text-5xl">Tell us about your project.</h2>
          <p className="mt-6 max-w-md text-lg leading-relaxed text-navy-700/80">Share a few details and GSN Construction will get back to you to discuss the work and next steps.</p>
          <dl className="mt-10 grid gap-px overflow-hidden border border-line bg-line">
            {COMPANY.phones.map((p, i) => (
              <div key={p.href} className="flex items-center justify-between gap-4 bg-white p-5">
                <dt className="text-[0.7rem] font-semibold uppercase tracking-[0.18em] text-navy-700/80">{i === 0 ? "Call" : "Or call"}</dt>
                <dd><PhoneLink phone={p} location={`${location}_aside`} className="inline-flex items-center gap-2 font-display text-lg font-semibold text-navy-950 hover:text-brand-700" /></dd>
              </div>
            ))}
            <div className="flex items-center justify-between gap-4 bg-white p-5">
              <dt className="text-[0.7rem] font-semibold uppercase tracking-[0.18em] text-navy-700/80">Service area</dt>
              <dd className="text-right text-sm font-semibold text-navy-950">Seattle, WA &amp; surrounding areas</dd>
            </div>
          </dl>
          <p className="mt-6 flex items-center gap-2 text-sm text-navy-700/80"><Phone size={14} aria-hidden /> Free estimates for homeowners in the Seattle area.</p>
        </div>
        <div className="relative lg:col-span-7">
          <div className="border border-line bg-white p-6 shadow-soft sm:p-10">
            <LeadForm location={location} />
          </div>
        </div>
      </div>
    </section>
  );
}
