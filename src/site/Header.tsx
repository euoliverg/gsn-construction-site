import { useEffect, useRef, useState } from "react";
import { Link, NavLink, useLocation } from "react-router-dom";
import { Menu, X, Phone } from "lucide-react";
import { EstimateLink, PhoneLink } from "./ui";
import { COMPANY, PRIMARY_PHONE } from "../lib/content";

export const NAV = [
  { to: "/", label: "Home" },
  { to: "/services", label: "Services" },
  { to: "/projects", label: "Our Work" },
  { to: "/about", label: "About" },
  { to: "/contact", label: "Contact" },
];

export function BrandMark({ light = false }: { light?: boolean; compact?: boolean }) {
  const v = light ? "white" : "blue";
  return (
    <span className="flex items-center gap-3.5">
      {/* Original GSN logo artwork (mark + letters), single-colour to suit the background */}
      <picture className="shrink-0">
        <source srcSet={`/assets/gsn-logo-${v}.webp`} type="image/webp" />
        <img src={`/assets/gsn-logo-${v}.png`} alt="GSN" width={286} height={216} className="h-11 w-auto lg:h-12" />
      </picture>
      <span className={`h-9 w-px ${light ? "bg-white/30" : "bg-navy-900/15"}`} aria-hidden />
      <span className={`text-[0.66rem] font-semibold uppercase leading-[1.5] tracking-[0.3em] ${light ? "text-white/90" : "text-navy-800"}`}>
        Construction
        <span className={`block ${light ? "text-white/60" : "text-brand-600"}`}>LLC · Seattle</span>
      </span>
    </span>
  );
}

export default function Header() {
  const { pathname } = useLocation();
  const overHero = pathname === "/";
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const menuBtn = useRef<HTMLButtonElement>(null);
  const panel = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => setOpen(false), [pathname]);

  useEffect(() => {
    if (!open) return;
    document.body.style.overflow = "hidden";
    panel.current?.querySelector<HTMLElement>("a")?.focus();
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setOpen(false);
        menuBtn.current?.focus();
      }
    };
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKey);
    };
  }, [open]);

  const solid = !overHero || scrolled || open;
  const light = !solid;

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-[background,box-shadow,border-color] duration-300 ${
        solid ? "border-b border-line bg-white/95 shadow-[0_1px_0_rgba(10,24,40,0.04)] backdrop-blur-md" : "border-b border-white/10 bg-gradient-to-b from-navy-950/60 to-transparent"
      }`}
    >
      <a href="#main" className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-3 focus:z-50 focus:bg-white focus:px-4 focus:py-2 focus:text-sm focus:font-semibold">
        Skip to content
      </a>
      <div className="shell flex h-[72px] items-center justify-between gap-6 lg:h-20">
        <Link to="/" className="shrink-0">
          <BrandMark light={light} />
        </Link>

        <nav aria-label="Primary" className="hidden lg:block">
          <ul className="flex items-center gap-1">
            {NAV.map((n) => (
              <li key={n.to}>
                <NavLink
                  to={n.to}
                  end={n.to === "/"}
                  className={({ isActive }) =>
                    `relative px-4 py-2 text-[0.78rem] font-semibold uppercase tracking-[0.14em] transition-colors after:absolute after:inset-x-4 after:-bottom-0.5 after:h-px after:origin-left after:transition-transform ${
                      light ? "text-white/80 hover:text-white after:bg-white" : "text-navy-800 hover:text-brand-700 after:bg-brand-600"
                    } ${isActive ? `${light ? "text-white" : "text-brand-700"} after:scale-x-100` : "after:scale-x-0"}`
                  }
                >
                  {n.label}
                </NavLink>
              </li>
            ))}
          </ul>
        </nav>

        <div className="flex items-center gap-2 sm:gap-4">
          <PhoneLink
            location="header"
            className={`hidden items-center gap-2 text-sm font-semibold xl:inline-flex ${light ? "text-white" : "text-navy-900 hover:text-brand-700"}`}
          />
          <EstimateLink location="header" className="hidden h-11 items-center gap-2 rounded-[3px] bg-brand-600 px-5 text-[0.72rem] font-semibold uppercase tracking-[0.12em] text-white transition-colors hover:bg-brand-700 md:inline-flex" arrow={false}>
            Request a Free Estimate
          </EstimateLink>
          <a
            href={PRIMARY_PHONE.href}
            aria-label={`Call ${PRIMARY_PHONE.label}`}
            className={`inline-flex h-11 w-11 items-center justify-center rounded-[3px] md:hidden ${light ? "bg-white/10 text-white" : "bg-brand-50 text-brand-700"}`}
          >
            <Phone size={18} />
          </a>
          <button
            ref={menuBtn}
            type="button"
            onClick={() => setOpen((o) => !o)}
            aria-expanded={open}
            aria-controls="mobile-menu"
            aria-label={open ? "Close menu" : "Open menu"}
            className={`inline-flex h-11 w-11 items-center justify-center rounded-[3px] lg:hidden ${light ? "text-white" : "text-navy-950"}`}
          >
            {open ? <X size={22} /> : <Menu size={22} />}
          </button>
        </div>
      </div>

      {open && (
        <div id="mobile-menu" ref={panel} className="border-t border-line bg-white lg:hidden" role="dialog" aria-modal="true" aria-label="Menu">
          <nav aria-label="Mobile" className="shell flex h-[calc(100svh-72px)] flex-col justify-between overflow-y-auto pb-8 pt-4">
            <ul>
              {NAV.map((n) => (
                <li key={n.to} className="border-b border-line">
                  <NavLink to={n.to} end={n.to === "/"} className={({ isActive }) => `flex items-center justify-between py-5 font-display text-2xl font-semibold ${isActive ? "text-brand-700" : "text-navy-950"}`}>
                    {n.label}
                  </NavLink>
                </li>
              ))}
            </ul>
            <div className="mt-8 grid gap-3" onClick={() => setOpen(false)}>
              <EstimateLink location="mobile_menu" size="lg">Request a Free Estimate</EstimateLink>
              {COMPANY.phones.map((p) => (
                <PhoneLink key={p.href} phone={p} location="mobile_menu" className="inline-flex h-14 items-center justify-center gap-3 rounded-[3px] border border-line text-base font-semibold text-navy-900" />
              ))}
            </div>
          </nav>
        </div>
      )}
    </header>
  );
}
