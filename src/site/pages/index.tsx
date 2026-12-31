import { Check } from "lucide-react";
import { usePageTitle } from "../../lib/usePageTitle";
import { COMPANY, SERVICES } from "../../lib/content";
import Hero from "../Hero";
import PageHero from "../PageHero";
import { lazy } from "react";
import { CtaBand, PortfolioGrid, ProcessSection, RepairFeature, ServicesSection, ValueStrip, WhySection, WorkSection } from "../sections";
import Deferred from "../Deferred";

const ReviewsSection = lazy(() => import("../ReviewsSection"));
import { EstimateSection } from "../LeadForm";
import { EstimateLink, Picture, PhoneLink, Reveal, SectionHead, btn } from "../ui";

/* ───────────── HOME ───────────── */
export function HomePage() {
  usePageTitle(undefined, "GSN Construction LLC — roofing, bathroom remodeling, tile, flooring, exterior repairs, windows, doors and painting in Seattle, WA. Request a free estimate.");
  return (
    <>
      <Hero />
      <ValueStrip />
      <ServicesSection />
      <WhySection />
      <WorkSection />
      <RepairFeature />
      <ProcessSection />
      <Deferred><ReviewsSection /></Deferred>
      <CtaBand location="home_cta" />
      <EstimateSection location="home_form" />
    </>
  );
}

/* ───────────── SERVICES ───────────── */
export function ServicesPage() {
  usePageTitle("Services", "Roofing, bathroom remodeling, tile installation, flooring, exterior repairs, window and door installation, painting and landscaping in Seattle, WA.");
  return (
    <>
      <PageHero eyebrow="Services" image="roofing-01" title={<>Construction &amp; home improvement services.</>} intro="One contractor for the work your home needs — planned carefully, communicated clearly and finished with attention to detail.">
        <EstimateLink location="services_hero" size="lg">Get a Free Estimate</EstimateLink>
      </PageHero>
      <nav aria-label="Services on this page" className="sticky top-[72px] z-30 border-b border-line bg-white/95 backdrop-blur lg:top-20">
        <ul className="shell flex gap-1 overflow-x-auto py-1 [scrollbar-width:none]">
          {SERVICES.map((s) => (
            <li key={s.slug} className="shrink-0"><a href={`#${s.slug}`} className="block px-3 py-3 text-[0.72rem] font-semibold uppercase tracking-[0.14em] text-navy-700/70 hover:text-brand-700">{s.title}</a></li>
          ))}
        </ul>
      </nav>
      <div className="bg-white">
        {SERVICES.map((s, i) => (
          <section key={s.slug} id={s.slug} className="scroll-mt-36 border-b border-line py-20 sm:py-28" aria-labelledby={`${s.slug}-title`}>
            <div className={`shell grid items-center gap-12 lg:grid-cols-2 lg:gap-20 ${i % 2 ? "lg:[&>*:first-child]:order-2" : ""}`}>
              <Reveal>
                {s.image ? (
                  <div className="grid grid-cols-3 gap-3">
                    <Picture id={s.image} alt={`${s.title} project by GSN Construction`} sizes="(min-width:1024px) 45vw, 100vw" className="col-span-3" imgClassName="aspect-[4/3] w-full object-cover" />
                    {(s.gallery ?? []).filter((g) => g !== s.image).slice(0, 3).map((g) => (
                      <Picture key={g} id={g} sizes="15vw" imgClassName="aspect-square w-full object-cover" />
                    ))}
                  </div>
                ) : (
                  <div className="relative flex aspect-[4/3] items-end overflow-hidden bg-[linear-gradient(135deg,var(--color-brand-800),var(--color-navy-950))] p-8 sm:p-10">
                    <svg viewBox="0 0 200 120" className="absolute inset-0 h-full w-full text-white/[0.07]" aria-hidden preserveAspectRatio="xMidYMid slice"><path d="M0 120 L100 40 L200 120" fill="none" stroke="currentColor" strokeWidth="0.8" /><path d="M30 120 V80 M170 120 V80 M86 120 V92 H114 V120" fill="none" stroke="currentColor" strokeWidth="0.8" /></svg>
                    <p className="relative font-display text-4xl font-semibold text-white sm:text-5xl">{s.title}</p>
                  </div>
                )}
              </Reveal>
              <div>
                <p className="eyebrow text-brand-600 tabular">{String(i + 1).padStart(2, "0")} / {String(SERVICES.length).padStart(2, "0")}</p>
                <h2 id={`${s.slug}-title`} className="mt-5 font-display text-4xl font-semibold leading-[1.05] text-navy-950 sm:text-5xl">{s.title}</h2>
                <p className="mt-6 text-lg leading-relaxed text-navy-700/80">{s.body}</p>
                <ul className="mt-8 border-t border-line">
                  {s.points.map((p) => <li key={p} className="flex items-start gap-3 border-b border-line py-4 text-navy-800"><Check size={18} className="mt-0.5 shrink-0 text-brand-600" aria-hidden />{p}</li>)}
                </ul>
                <div className="mt-9 flex flex-col gap-3 sm:flex-row">
                  <EstimateLink location={`service_${s.slug}`} service={s.slug}>Get a {s.title} Estimate</EstimateLink>
                  <PhoneLink location={`service_${s.slug}`} className={`${btn("outline")} gap-2`} />
                </div>
              </div>
            </div>
          </section>
        ))}
      </div>
      <ProcessSection />
      <EstimateSection location="services_form" />
    </>
  );
}

/* ───────────── OUR WORK ───────────── */
export function ProjectsPage() {
  usePageTitle("Our Work", "Real GSN Construction projects in the Seattle area — bathrooms, tile, kitchens, roofing, exterior repairs and windows. Completed work and projects in progress.");
  return (
    <>
      <PageHero eyebrow="Our Work" image="shower-30" title="Real projects. Real craftsmanship." intro="A look at GSN Construction jobs — finished rooms and the work in progress behind them. Every photo here is from our own projects." />
      <section className="bg-white py-16 sm:py-24" aria-label="Project photos">
        <div className="shell"><PortfolioGrid /></div>
      </section>
      <RepairFeature />
      <section className="bg-navy-950 py-24 text-white sm:py-28" aria-labelledby="onsite-title">
        <div className="shell grid items-center gap-12 lg:grid-cols-2">
          <SectionHead dark id="onsite-title" eyebrow="On the Job" title="Exterior & roofline work." intro="Our crew working the roofline on a commercial building exterior." />
          <Reveal>
            <video className="aspect-[9/16] max-h-[640px] w-full bg-black object-cover sm:mx-auto sm:w-auto" src="/videos/exterior-lift-work.mp4" poster="/videos/exterior-lift-work.jpg" controls muted playsInline preload="none" />
          </Reveal>
        </div>
      </section>
      <CtaBand location="work_cta" />
    </>
  );
}

/* ───────────── ABOUT ───────────── */
export function AboutPage() {
  usePageTitle("About", `GSN Construction LLC is owner-led by ${COMPANY.owner}, working directly with Seattle-area homeowners on construction and home improvement projects.`);
  return (
    <>
      <PageHero eyebrow="About GSN Construction" image="bathroom-26" title="Owner-led. Detail-driven." intro={`GSN Construction LLC is led by ${COMPANY.owner}, providing homeowners throughout the Seattle area with a direct and straightforward approach to construction and home improvement.`} />
      <section className="bg-white py-24 sm:py-32" aria-labelledby="about-title">
        <div className="shell grid gap-14 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <Reveal><Picture id="shower-06" alt="Glass shower with pebble-stone floor by GSN Construction" sizes="(min-width:1024px) 40vw, 100vw" imgClassName="aspect-[4/5] w-full object-cover" /></Reveal>
          </div>
          <div className="lg:col-span-7 lg:pl-8">
            <SectionHead id="about-title" eyebrow="Meet Your Contractor" title={COMPANY.owner} />
            <div className="mt-8 space-y-5 text-lg leading-relaxed text-navy-700/80">
              <p>Gilberto works directly with clients to understand their needs and find the right solution for each project — from a single room refresh to multiple improvements around the home.</p>
              <p>Because you speak with the person responsible for the work, decisions are clear, questions get real answers, and the details you care about don't get lost between people.</p>
            </div>
            <dl className="mt-10 grid gap-px border border-line bg-line sm:grid-cols-2">
              {[
                ["Service area", "Seattle, WA & surrounding areas"],
                ["Estimates", "Free, discussed directly with the contractor"],
                ["Services", "Roofing, bathrooms, tile, flooring, exterior repairs, windows, doors, painting, landscaping"],
                ["Contact", `${COMPANY.phones[0].label} · ${COMPANY.phones[1].label}`],
              ].map(([k, v]) => (
                <div key={k} className="bg-white p-6"><dt className="text-[0.7rem] font-semibold uppercase tracking-[0.18em] text-navy-700/80">{k}</dt><dd className="mt-2 font-semibold text-navy-950">{v}</dd></div>
              ))}
            </dl>
            <div className="mt-10 flex flex-col gap-3 sm:flex-row">
              <EstimateLink location="about">Get a Free Estimate</EstimateLink>
              <PhoneLink location="about" className={btn("outline")}><span>Talk to Gilberto</span></PhoneLink>
            </div>
          </div>
        </div>
      </section>
      <ValueStrip />
      <CtaBand location="about_cta" />
    </>
  );
}

/* ───────────── CONTACT ───────────── */
export function ContactPage() {
  usePageTitle("Contact & Free Estimate", "Request a free estimate from GSN Construction LLC. Call (425) 269-9024 or (425) 766-4127, or send your project details online. Serving Seattle, WA and surrounding areas.");
  return (
    <>
      <PageHero eyebrow="Contact" title="Let's talk about your project." intro="Call us directly or send your project details below. Estimates are free.">
        <div className="flex flex-col gap-3 sm:flex-row">
          {COMPANY.phones.map((p) => <PhoneLink key={p.href} phone={p} location="contact_hero" className={`${btn("outline-light", "lg")} gap-2`} />)}
        </div>
      </PageHero>
      <EstimateSection location="contact_form" />
    </>
  );
}

/* ───────────── PRIVACY ───────────── */
export function PrivacyPage() {
  usePageTitle("Privacy Policy", "How GSN Construction LLC handles the information you submit through this website.");
  return (
    <>
      <PageHero eyebrow="Legal" title="Privacy Policy" />
      <section className="bg-white py-20">
        <div className="shell max-w-3xl space-y-6 text-[1.02rem] leading-relaxed text-navy-800 [&_h2]:mt-10 [&_h2]:font-display [&_h2]:text-2xl [&_h2]:font-semibold [&_h2]:text-navy-950">
          <p className="text-sm text-navy-700/80">Last updated: {new Date().toLocaleDateString("en-US", { month: "long", year: "numeric" })}</p>
          <p>This policy explains what information {COMPANY.legalName} ("we") collects through gsnconstructionwa.com and how it is used.</p>
          <h2>Information you provide</h2>
          <p>When you request an estimate, start a chat or leave a review, we receive the details you enter — such as your name, phone number, email address, the service you need and a description of your project.</p>
          <h2>How we use it</h2>
          <p>We use this information only to respond to your request, discuss your project and provide an estimate. We do not sell your personal information.</p>
          <h2>Service providers</h2>
          <p>Form submissions are delivered to our business inbox through a form-delivery service, and chat messages and reviews are stored with Google Firebase. These providers process the data on our behalf.</p>
          <h2>Analytics and advertising</h2>
          <p>We may use Google Analytics and Google Ads to understand how visitors use the site and to measure the results of our advertising. These tools use cookies and similar technologies. You can opt out of personalized advertising at <a className="text-brand-700 underline" href="https://adssettings.google.com" rel="noopener">adssettings.google.com</a>.</p>
          <h2>Contact</h2>
          <p>Questions about this policy or requests to delete your information can be sent to <a className="text-brand-700 underline" href={`mailto:${COMPANY.email}`}>{COMPANY.email}</a> or by calling {COMPANY.phones[0].label}.</p>
        </div>
      </section>
    </>
  );
}
