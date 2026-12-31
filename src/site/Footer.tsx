import { useEffect, useState } from "react";
import { Link, useLocation } from "react-router-dom";
import { Mail, MapPin } from "lucide-react";
import { BrandMark, NAV } from "./Header";
import { COMPANY, SERVICES } from "../lib/content";
import { EstimateLink, PhoneLink } from "./ui";

export default function Footer() {
  const year = new Date().getFullYear();
  return (
    <footer className="bg-navy-950 text-white/70" aria-labelledby="footer-title">
      <h2 id="footer-title" className="sr-only">Footer</h2>
      <div className="shell grid gap-12 py-20 lg:grid-cols-12">
        <div className="lg:col-span-4">
          <Link to="/"><BrandMark light /></Link>
          <p className="mt-6 max-w-sm text-[0.95rem] leading-relaxed">Construction and home improvement for homeowners throughout Seattle and surrounding areas. Owner-led by {COMPANY.owner}.</p>
          <div className="mt-8"><EstimateLink location="footer" variant="light">Request a Free Estimate</EstimateLink></div>
        </div>
        <nav aria-label="Footer" className="lg:col-span-2">
          <p className="text-[0.7rem] font-semibold uppercase tracking-[0.2em] text-white">Company</p>
          <ul className="mt-5 space-y-3 text-[0.95rem]">
            {NAV.map((n) => <li key={n.to}><Link to={n.to} className="hover:text-white">{n.label}</Link></li>)}
            <li><Link to="/reviews" className="hover:text-white">Reviews</Link></li>
            <li><Link to="/service-area" className="hover:text-white">Service Area</Link></li>
          </ul>
        </nav>
        <nav aria-label="Services" className="lg:col-span-3">
          <p className="text-[0.7rem] font-semibold uppercase tracking-[0.2em] text-white">Services</p>
          <ul className="mt-5 grid grid-cols-2 gap-x-6 gap-y-3 text-[0.95rem] lg:grid-cols-1">
            {SERVICES.map((s) => <li key={s.slug}><Link to={`/services#${s.slug}`} className="hover:text-white">{s.title}</Link></li>)}
          </ul>
        </nav>
        <div className="lg:col-span-3">
          <p className="text-[0.7rem] font-semibold uppercase tracking-[0.2em] text-white">Contact</p>
          <ul className="mt-5 space-y-4 text-[0.95rem]">
            {COMPANY.phones.map((p) => <li key={p.href}><PhoneLink phone={p} location="footer" className="inline-flex items-center gap-3 font-semibold text-white hover:text-brand-300" /></li>)}
            <li><a href={`mailto:${COMPANY.email}`} className="inline-flex items-center gap-3 break-all hover:text-white"><Mail size={16} aria-hidden />{COMPANY.email}</a></li>
            <li className="flex items-start gap-3"><MapPin size={16} className="mt-1 shrink-0" aria-hidden />Seattle, Washington<br />&amp; surrounding areas</li>
          </ul>
        </div>
      </div>
      <div className="border-t border-white/10">
        <div className="shell flex flex-col gap-3 py-6 text-xs text-white/65 sm:flex-row sm:items-center sm:justify-between">
          <p>© {year} {COMPANY.legalName}. All rights reserved.</p>
          <p className="flex gap-6"><Link to="/privacy" className="hover:text-white">Privacy Policy</Link><a href="https://gsnconstructionwa.com" className="hover:text-white">gsnconstructionwa.com</a></p>
        </div>
      </div>
    </footer>
  );
}

/** Mobile sticky CTA — hidden near the top of the hero and while the form is on screen. */
export function MobileCta() {
  const { pathname } = useLocation();
  const [show, setShow] = useState(false);
  useEffect(() => {
    let formVisible = false;
    const update = () => setShow(window.scrollY > (pathname === "/" ? window.innerHeight * 0.6 : 200) && !formVisible);
    const form = document.getElementById("estimate");
    const io = form ? new IntersectionObserver(([e]) => { formVisible = e.isIntersecting; update(); }, { threshold: 0.05 }) : null;
    if (form && io) io.observe(form);
    update();
    window.addEventListener("scroll", update, { passive: true });
    return () => { window.removeEventListener("scroll", update); io?.disconnect(); };
  }, [pathname]);
  return (
    <div className={`fixed inset-x-0 bottom-0 z-40 border-t border-line bg-white/95 px-3 pb-[max(0.75rem,env(safe-area-inset-bottom))] pt-3 backdrop-blur-md transition-transform duration-300 lg:hidden ${show ? "translate-y-0" : "translate-y-full"}`} inert={!show}>
      <div className="grid grid-cols-[auto_1fr] gap-2">
        <PhoneLink location="mobile_sticky" className="inline-flex h-12 items-center justify-center gap-2 rounded-[3px] border border-navy-900/15 px-4 text-sm font-semibold text-navy-950" >
          <span>Call</span>
        </PhoneLink>
        <EstimateLink location="mobile_sticky" className="inline-flex h-12 items-center justify-center gap-2 rounded-[3px] bg-brand-600 text-[0.75rem] font-semibold uppercase tracking-[0.12em] text-white" arrow={false}>
          Get a Free Estimate
        </EstimateLink>
      </div>
    </div>
  );
}
