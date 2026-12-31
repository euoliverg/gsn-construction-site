import { MapPin } from "lucide-react";
import { usePageTitle } from "../lib/usePageTitle";
import PageHero from "../site/PageHero";
import { CtaBand } from "../site/sections";
import { EstimateSection } from "../site/LeadForm";
import { SERVICES } from "../lib/content";
import { PhoneLink, SectionHead } from "../site/ui";

export default function ServiceAreaPage() {
  usePageTitle("Service Area", "GSN Construction LLC serves homeowners in Seattle, Washington and surrounding areas with roofing, remodeling and home improvement services.");
  return (
    <>
      <PageHero eyebrow="Service Area" image="exterior-siding-01" title="Serving Seattle & surrounding areas." intro="GSN Construction works with homeowners throughout Seattle, Washington and nearby communities. Not sure if we cover your area? Give us a call." >
        <PhoneLink location="service_area_hero" className="inline-flex h-14 items-center gap-2 rounded-[3px] border border-white/40 px-7 text-[0.8rem] font-semibold uppercase tracking-[0.12em] text-white hover:bg-white hover:text-navy-900" />
      </PageHero>
      <section className="bg-white py-20 sm:py-28" aria-labelledby="area-services">
        <div className="shell grid gap-12 lg:grid-cols-2 lg:gap-20">
          <SectionHead id="area-services" eyebrow="Primary Region" title={<span className="inline-flex items-center gap-3"><MapPin className="h-9 w-9 text-brand-600" aria-hidden />Seattle, Washington</span>} intro="Every project is discussed directly with the contractor — from the first call and estimate through the finished work." />
          <ul className="grid gap-px self-start border border-line bg-line sm:grid-cols-2">
            {SERVICES.map((s) => (
              <li key={s.slug} className="bg-white px-5 py-4 font-semibold text-navy-950">{s.title}</li>
            ))}
          </ul>
        </div>
      </section>
      <CtaBand location="service_area_cta" />
      <EstimateSection location="service_area_form" />
    </>
  );
}
