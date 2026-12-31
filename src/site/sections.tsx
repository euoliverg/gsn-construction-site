import { useMemo, useState } from "react";
import { Link } from "react-router-dom";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import { ADVANTAGES, COMPANY, FEATURED_WORK, PROCESS, SERVICES, WORK_CATEGORIES, photo, type Service } from "../lib/content";
import { PROJECT_PHOTOS, FEATURED_REPAIR, type ProjectPhoto } from "../lib/projects";
import { EstimateLink, Picture, PhoneLink, Reveal, SectionHead, btn } from "./ui";
import BeforeAfterSlider from "../components/BeforeAfterSlider";
import Lightbox from "../components/Lightbox";

/* ═════════════ 02 · VALUE STRIP ═════════════ */
export function ValueStrip() {
  return (
    <section aria-labelledby="value-title" className="relative z-10 border-b border-line bg-white">
      <div className="shell">
        <h2 id="value-title" className="sr-only">Why homeowners work with GSN Construction</h2>
        <ol className="grid gap-px bg-line sm:grid-cols-2 lg:grid-cols-4">
          {ADVANTAGES.map((a, i) => (
            <Reveal as="li" key={a.title} delay={i * 70} className="bg-white py-8 sm:px-7 sm:py-11">
              <span className="tabular text-xs font-semibold tracking-[0.2em] text-brand-500">0{i + 1}</span>
              <h3 className="mt-3 font-display text-lg font-semibold text-navy-950">{a.title}</h3>
              <p className="mt-2 text-[0.95rem] leading-relaxed text-navy-700/75">{a.text}</p>
            </Reveal>
          ))}
        </ol>
      </div>
    </section>
  );
}

/* ═════════════ 03 · SERVICES ═════════════ */
function ServiceCard({ s, i }: { s: Service; i: number }) {
  return (
    <Reveal delay={(i % 3) * 80} className="h-full">
      <Link to={`/services#${s.slug}`} className="group flex h-full flex-col bg-white outline-offset-4">
        <div className="relative aspect-[4/3] overflow-hidden bg-navy-900">
          {s.image ? (
            <Picture id={s.image} alt={`${s.title} project by GSN Construction`} sizes="(min-width:1024px) 30vw, (min-width:640px) 50vw, 100vw" imgClassName="h-full w-full object-cover transition-transform duration-[900ms] ease-out group-hover:scale-[1.04]" />
          ) : (
            <div className="relative h-full w-full bg-[linear-gradient(135deg,var(--color-brand-700),var(--color-navy-950))]" aria-hidden>
              <svg viewBox="0 0 240 180" className="absolute inset-0 h-full w-full text-white/[0.14]" preserveAspectRatio="xMidYMid meet">
                <path d="M40 150 L120 78 L200 150" fill="none" stroke="currentColor" strokeWidth="1.4" />
                <path d="M62 150 V130 M178 150 V130 M108 150 V122 H132 V150 M20 150 H220" fill="none" stroke="currentColor" strokeWidth="1.4" />
                <path d="M84 100 V58 H104 V82 M136 82 V44 H156 V100" fill="none" stroke="currentColor" strokeWidth="1" strokeDasharray="3 4" />
              </svg>
              <span className="absolute bottom-5 right-5 text-[0.62rem] font-semibold uppercase tracking-[0.22em] text-white/55">Ask about this service</span>
            </div>
          )}
          <span className="absolute left-4 top-4 bg-white/95 px-2.5 py-1 text-[0.65rem] font-semibold tracking-[0.18em] text-navy-900 tabular">{String(i + 1).padStart(2, "0")}</span>
        </div>
        <div className="flex flex-1 flex-col border-x border-b border-line p-6 transition-colors group-hover:border-brand-200">
          <h3 className="font-display text-xl font-semibold text-navy-950">{s.title}</h3>
          <p className="mt-2 flex-1 text-[0.95rem] leading-relaxed text-navy-700/75">{s.summary}</p>
          <span className="mt-5 inline-flex items-center gap-2 text-[0.72rem] font-semibold uppercase tracking-[0.16em] text-brand-600">
            Learn more <ArrowRight size={14} className="transition-transform group-hover:translate-x-1" aria-hidden />
          </span>
        </div>
      </Link>
    </Reveal>
  );
}

export function ServicesSection() {
  return (
    <section id="services" className="bg-stone-50 py-24 sm:py-32" aria-labelledby="services-title">
      <div className="shell">
        <div className="flex flex-col gap-8 lg:flex-row lg:items-end lg:justify-between">
          <SectionHead id="services-title" eyebrow="Our Services" title={<>One contractor for the work your home needs.</>} intro="Roofing, bathrooms, tile, flooring, exterior repairs and more — handled by one team that communicates directly with you." />
          <Link to="/services" className={`${btn("outline")} shrink-0 self-start lg:self-auto`}>All Services <ArrowRight size={16} aria-hidden /></Link>
        </div>
        <div className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {SERVICES.map((s, i) => <ServiceCard key={s.slug} s={s} i={i} />)}
        </div>
      </div>
    </section>
  );
}

/* ═════════════ 04 · WHY GSN ═════════════ */
export function WhySection() {
  return (
    <section className="overflow-hidden bg-white py-24 sm:py-32" aria-labelledby="why-title">
      <div className="shell grid items-center gap-14 lg:grid-cols-12 lg:gap-10">
        <Reveal className="relative lg:col-span-6">
          <div className="relative ml-auto w-[88%]">
            <Picture id="shower-30" alt="Finished herringbone-tile bathroom by GSN Construction" sizes="(min-width:1024px) 45vw, 90vw" imgClassName="aspect-[4/5] w-full object-cover" />
          </div>
          <div className="absolute -bottom-10 left-0 w-[46%] border-[6px] border-white shadow-lift sm:-bottom-12">
            <Picture id="kitchen-13" alt="Kitchen subway tile backsplash installed by GSN Construction" sizes="(min-width:1024px) 22vw, 45vw" imgClassName="aspect-square w-full object-cover" />
          </div>
          <div className="absolute left-0 top-8 hidden bg-brand-700 px-5 py-4 text-white sm:block">
            <p className="text-[0.65rem] font-semibold uppercase tracking-[0.2em] text-white/70">Owner-led</p>
            <p className="mt-1 font-display text-base font-semibold">{COMPANY.owner}</p>
          </div>
        </Reveal>

        <div className="lg:col-span-6 lg:pl-10">
          <SectionHead id="why-title" eyebrow="Why GSN Construction" title={<>The person you talk to is the one doing the work.</>} />
          <Reveal delay={80}>
            <p className="mt-6 max-w-xl text-pretty text-lg leading-relaxed text-navy-700/80">
              GSN Construction is led by {COMPANY.owner}, who works directly with each client to understand what they need and find the right solution — from a single room refresh to several improvements around the home.
            </p>
          </Reveal>
          <dl className="mt-10 border-t border-line">
            {[
              ["Quality", "Every project is approached with care and attention to craftsmanship."],
              ["Communication", "You discuss the project directly with the contractor responsible for it."],
              ["Clarity", "Straightforward conversations and a clear estimate before work begins."],
              ["Versatility", "One company for roofing, bathrooms, tile, flooring, exterior repairs and more."],
            ].map(([t, d], i) => (
              <Reveal key={t} delay={i * 60} className="grid grid-cols-[8.5rem_1fr] gap-4 border-b border-line py-5 sm:grid-cols-[11rem_1fr]">
                <dt className="font-display text-base font-semibold text-navy-950">{t}</dt>
                <dd className="text-[0.95rem] leading-relaxed text-navy-700/75">{d}</dd>
              </Reveal>
            ))}
          </dl>
          <div className="mt-10 flex flex-col gap-3 sm:flex-row">
            <EstimateLink location="why">Get a Free Estimate</EstimateLink>
            <PhoneLink location="why" className={btn("outline")}>
              <span>Talk to Gilberto</span>
            </PhoneLink>
          </div>
        </div>
      </div>
    </section>
  );
}

/* ═════════════ 05 · PROJECT GALLERY ═════════════ */
function WorkTile({ p, onOpen, priority, tall }: { p: ProjectPhoto; onOpen: () => void; priority?: boolean; tall?: boolean }) {
  return (
    <button type="button" onClick={onOpen} className={`group relative block w-full overflow-hidden bg-navy-900 text-left ${tall ? "aspect-[4/5] lg:aspect-auto lg:h-full" : "aspect-[4/5]"}`} aria-label={`View photo: ${p.title}`}>
      <Picture p={p} sizes="(min-width:1024px) 25vw, 50vw" priority={priority} imgClassName="absolute inset-0 h-full w-full object-cover transition-transform duration-[900ms] ease-out group-hover:scale-[1.05]" />
      <span className="absolute inset-0 bg-gradient-to-t from-navy-950/85 via-navy-950/0 to-transparent opacity-90 transition-opacity group-hover:opacity-100" />
      <span className="absolute inset-x-0 bottom-0 flex items-end justify-between gap-3 p-4 sm:p-5">
        <span>
          <span className="block text-[0.62rem] font-semibold uppercase tracking-[0.2em] text-white/65">{p.category} · {p.status === "completed" ? "Completed" : "In progress"}</span>
          <span className="mt-1 block text-sm font-semibold leading-snug text-white sm:text-[0.95rem]">{p.title}</span>
        </span>
        <ArrowUpRight size={18} className="shrink-0 text-white/70 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" aria-hidden />
      </span>
    </button>
  );
}

export function WorkSection() {
  const photos = useMemo(() => FEATURED_WORK.map(photo), []);
  const [open, setOpen] = useState<number | null>(null);
  return (
    <section id="work" className="bg-navy-950 py-24 text-white sm:py-32" aria-labelledby="work-title">
      <div className="shell">
        <div className="flex flex-col gap-8 lg:flex-row lg:items-end lg:justify-between">
          <SectionHead dark id="work-title" eyebrow="Our Work" title="Real projects. Real craftsmanship." intro="Every photo on this site is from a GSN Construction job — finished rooms and work in progress." />
          <Link to="/projects" className={`${btn("outline-light")} shrink-0 self-start lg:self-auto`}>View Full Portfolio <ArrowRight size={16} aria-hidden /></Link>
        </div>
        <div className="mt-14 grid grid-cols-2 gap-3 sm:gap-4 lg:grid-cols-4 lg:grid-rows-[repeat(2,minmax(0,1fr))]">
          {photos.map((p, i) => (
            <Reveal key={p.id} delay={(i % 4) * 60} className={i === 0 ? "col-span-2 row-span-2 lg:col-span-2" : ""}>
              <WorkTile p={p} tall={i === 0} onOpen={() => setOpen(i)} />
            </Reveal>
          ))}
        </div>
      </div>
      {open !== null && <Lightbox photos={photos} index={open} onClose={() => setOpen(null)} onNavigate={setOpen} />}
    </section>
  );
}

/** Before / after feature — a real structural repair. */
export function RepairFeature() {
  const before = photo(FEATURED_REPAIR.before), after = photo(FEATURED_REPAIR.after);
  const opt = (src: string) => src.replace("/projects/", "/projects/opt/").replace(/\.jpe?g$/i, "-1280.webp");
  return (
    <section className="bg-white py-24 sm:py-32" aria-labelledby="repair-title">
      <div className="shell grid items-center gap-12 lg:grid-cols-2 lg:gap-20">
        <Reveal>
          <BeforeAfterSlider beforeSrc={opt(before.src)} afterSrc={opt(after.src)} beforeLabel={FEATURED_REPAIR.beforeLabel} afterLabel={FEATURED_REPAIR.afterLabel} alt="Exterior wall before and after structural repair" aspectClass="aspect-[4/5]" />
        </Reveal>
        <div>
          <SectionHead id="repair-title" eyebrow={FEATURED_REPAIR.tag} title={FEATURED_REPAIR.title} intro={FEATURED_REPAIR.description} />
          <ul className="mt-8 border-t border-line">
            {FEATURED_REPAIR.scope.map((s) => (
              <li key={s} className="flex gap-4 border-b border-line py-4 text-[0.95rem] text-navy-800">
                <span className="mt-2 h-1.5 w-1.5 shrink-0 bg-brand-600" aria-hidden />{s}
              </li>
            ))}
          </ul>
          <p className="mt-6 text-sm text-navy-700/80">Drag the slider to compare the wall as it was found and after it was rebuilt.</p>
        </div>
      </div>
    </section>
  );
}

/* ═════════════ 06 · HOW IT WORKS ═════════════ */
export function ProcessSection() {
  return (
    <section className="border-t border-line bg-stone-50 py-24 sm:py-32" aria-labelledby="process-title">
      <div className="shell">
        <SectionHead id="process-title" eyebrow="How It Works" title="A simple path from first call to finished work." />
        <ol className="mt-16 grid gap-px overflow-hidden border border-line bg-line sm:grid-cols-2 lg:grid-cols-4">
          {PROCESS.map((s, i) => (
            <Reveal as="li" key={s.title} delay={i * 80} className="relative bg-white p-7 sm:p-8">
              <span className="font-display text-5xl font-semibold leading-none text-brand-200 tabular" aria-hidden>{String(i + 1).padStart(2, "0")}</span>
              <h3 className="mt-6 font-display text-lg font-semibold text-navy-950"><span className="sr-only">Step {i + 1}: </span>{s.title}</h3>
              <p className="mt-2 text-[0.95rem] leading-relaxed text-navy-700/75">{s.text}</p>
            </Reveal>
          ))}
        </ol>
      </div>
    </section>
  );
}

/* ═════════════ 07 · CONVERSION BAND ═════════════ */
export function CtaBand({ location = "cta_band" }: { location?: string }) {
  return (
    <section className="relative isolate overflow-hidden bg-brand-700 py-24 text-white sm:py-28" aria-labelledby={`${location}-title`}>
      <Picture id="roofing-03" alt="" sizes="100vw" className="absolute inset-0 -z-20" imgClassName="h-full w-full object-cover opacity-25 mix-blend-luminosity" />
      <div className="absolute inset-0 -z-10 bg-[linear-gradient(100deg,var(--color-brand-800)_25%,rgba(2,53,122,0.55))]" />
      <div className="shell flex flex-col gap-10 lg:flex-row lg:items-center lg:justify-between">
        <div className="max-w-2xl">
          <p className="eyebrow text-white/70">Free Estimates</p>
          <h2 id={`${location}-title`} className="mt-5 text-balance font-display text-4xl font-semibold leading-[1.04] sm:text-5xl lg:text-6xl">Ready to start your next project?</h2>
          <p className="mt-6 max-w-xl text-lg leading-relaxed text-white/80">Tell us what you have in mind. Get in touch with GSN Construction to discuss your project.</p>
        </div>
        <div className="flex shrink-0 flex-col gap-3 sm:flex-row lg:flex-col">
          <EstimateLink location={location} variant="light" size="lg">Request a Free Estimate</EstimateLink>
          <PhoneLink location={location} className={`${btn("outline-light", "lg")} gap-2`} />
        </div>
      </div>
    </section>
  );
}

/* ═════════════ Portfolio page grid with filters ═════════════ */
export function PortfolioGrid() {
  const [cat, setCat] = useState<(typeof WORK_CATEGORIES)[number]>("All");
  const [open, setOpen] = useState<number | null>(null);
  const list = useMemo(() => {
    const items = cat === "All" ? PROJECT_PHOTOS : PROJECT_PHOTOS.filter((p) => p.category === cat);
    return [...items].sort((a, b) => (a.status === b.status ? 0 : a.status === "completed" ? -1 : 1));
  }, [cat]);
  return (
    <div>
      <div className="-mx-5 overflow-x-auto px-5 sm:mx-0 sm:px-0" role="tablist" aria-label="Filter projects">
        <div className="flex min-w-max gap-2 border-b border-line">
          {WORK_CATEGORIES.map((c) => {
            const n = c === "All" ? PROJECT_PHOTOS.length : PROJECT_PHOTOS.filter((p) => p.category === c).length;
            if (!n) return null;
            const active = c === cat;
            return (
              <button key={c} role="tab" aria-selected={active} onClick={() => setCat(c)} className={`relative -mb-px border-b-2 px-4 py-3 text-[0.75rem] font-semibold uppercase tracking-[0.14em] transition-colors ${active ? "border-brand-600 text-brand-700" : "border-transparent text-navy-700/80 hover:text-navy-950"}`}>
                {c} <span className="tabular text-navy-700/40">{n}</span>
              </button>
            );
          })}
        </div>
      </div>
      <div className="mt-8 grid grid-cols-2 gap-3 sm:gap-4 lg:grid-cols-4">
        {list.map((p, i) => <WorkTile key={p.id} p={p} onOpen={() => setOpen(i)} />)}
      </div>
      {open !== null && <Lightbox photos={list} index={open} onClose={() => setOpen(null)} onNavigate={setOpen} />}
    </div>
  );
}
