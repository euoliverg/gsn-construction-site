import type { ReactNode, MouseEvent, ElementType, CSSProperties } from "react";
import { Link } from "react-router-dom";
import { ArrowRight, Phone } from "lucide-react";
import type { ProjectPhoto } from "../lib/projects";
import { photo as getPhoto, PRIMARY_PHONE } from "../lib/content";
import { trackCta, trackPhoneClick } from "../lib/tracking";
import { useReveal } from "../lib/useReveal";

/* ───────────── Responsive WebP picture for real project photos ───────────── */
export function Picture({
  id,
  p,
  alt,
  sizes = "(min-width: 1024px) 33vw, 100vw",
  className = "",
  imgClassName = "",
  imgStyle,
  priority = false,
}: {
  imgStyle?: CSSProperties;
  id?: string;
  p?: ProjectPhoto;
  alt?: string;
  sizes?: string;
  className?: string;
  imgClassName?: string;
  priority?: boolean;
}) {
  const ph = p ?? getPhoto(id!);
  const base = ph.src.replace("/projects/", "/projects/opt/").replace(/\.jpe?g$/i, "");
  return (
    <picture className={className}>
      <source type="image/webp" srcSet={`${base}-640.webp 640w, ${base}-1280.webp 1280w`} sizes={sizes} />
      <img
        src={ph.src}
        alt={alt ?? ph.title}
        width={ph.width}
        height={ph.height}
        loading={priority ? "eager" : "lazy"}
        decoding="async"
        {...(priority ? { fetchPriority: "high" as const } : {})}
        className={imgClassName}
        style={imgStyle}
      />
    </picture>
  );
}

/* ───────────── Buttons ───────────── */
type Variant = "primary" | "light" | "outline" | "outline-light" | "ghost";
const VARIANTS: Record<Variant, string> = {
  primary: "bg-brand-600 text-white hover:bg-brand-700 shadow-[0_10px_30px_-12px_rgba(2,53,122,0.7)]",
  light: "bg-white text-brand-800 hover:bg-brand-50",
  outline: "border border-navy-900/20 text-navy-900 hover:border-navy-900 hover:bg-navy-900 hover:text-white",
  "outline-light": "border border-white/40 text-white hover:border-white hover:bg-white hover:text-navy-900",
  ghost: "text-brand-700 hover:text-brand-900",
};
export const btn = (v: Variant = "primary", size: "md" | "lg" = "md") =>
  `group inline-flex items-center justify-center gap-3 rounded-[3px] font-semibold uppercase tracking-[0.12em] transition-[background,color,border-color,box-shadow] duration-200 focus-visible:outline-offset-4 ${
    size === "lg" ? "h-14 px-7 text-[0.8rem]" : "h-12 px-6 text-[0.75rem]"
  } ${VARIANTS[v]}`;

/**
 * Primary conversion link. Scrolls to the estimate form when the current
 * page has one; otherwise opens /contact on the form. Tracks the click.
 */
export function EstimateLink({
  children = "Get a Free Estimate",
  location,
  className,
  variant = "primary",
  size = "md",
  service,
  arrow = true,
}: {
  children?: ReactNode;
  location: string;
  className?: string;
  variant?: Variant;
  size?: "md" | "lg";
  service?: string;
  arrow?: boolean;
}) {
  const to = `/contact${service ? `?service=${service}` : ""}#estimate`;
  const onClick = (e: MouseEvent<HTMLAnchorElement>) => {
    trackCta(typeof children === "string" ? children : "Get a Free Estimate", location);
    const form = document.getElementById("estimate");
    if (form) {
      e.preventDefault();
      if (service) window.dispatchEvent(new CustomEvent("gsn:service", { detail: service }));
      // deferred so an open mobile menu can release the scroll lock first
      window.setTimeout(() => form.scrollIntoView({ behavior: "smooth", block: "start" }), 40);
      window.setTimeout(() => form.querySelector<HTMLElement>("input,select")?.focus({ preventScroll: true }), 700);
    }
  };
  return (
    <Link to={to} onClick={onClick} className={className ?? btn(variant, size)}>
      <span>{children}</span>
      {arrow && <ArrowRight size={16} strokeWidth={2} className="transition-transform duration-200 group-hover:translate-x-1" aria-hidden />}
    </Link>
  );
}

export function PhoneLink({
  phone = PRIMARY_PHONE,
  location,
  className = "",
  icon = true,
  children,
}: {
  phone?: { label: string; href: string };
  location: string;
  className?: string;
  icon?: boolean;
  children?: ReactNode;
}) {
  return (
    <a href={phone.href} onClick={() => trackPhoneClick(phone.label, location)} className={className}>
      {icon && <Phone size={16} strokeWidth={2} aria-hidden />}
      {children ?? <span className="tabular">{phone.label}</span>}
    </a>
  );
}

/* ───────────── Section heading ───────────── */
export function SectionHead({
  eyebrow,
  title,
  intro,
  dark = false,
  align = "left",
  id,
  as: H = "h2",
  className = "",
}: {
  eyebrow: string;
  title: ReactNode;
  intro?: ReactNode;
  dark?: boolean;
  align?: "left" | "center";
  id?: string;
  as?: ElementType;
  className?: string;
}) {
  return (
    <div className={`${align === "center" ? "mx-auto text-center" : ""} max-w-3xl ${className}`}>
      <p className={`eyebrow ${dark ? "text-brand-300" : "text-brand-600"} ${align === "center" ? "justify-center" : ""}`}>{eyebrow}</p>
      <H id={id} className={`mt-5 text-balance font-display text-[2.1rem] font-semibold leading-[1.05] sm:text-5xl lg:text-[3.4rem] ${dark ? "text-white" : "text-navy-950"}`}>
        {title}
      </H>
      {intro && <p className={`mt-6 max-w-2xl text-pretty text-base leading-relaxed sm:text-lg ${align === "center" ? "mx-auto" : ""} ${dark ? "text-white/70" : "text-navy-700/80"}`}>{intro}</p>}
    </div>
  );
}

/* ───────────── Restrained reveal (fade + 16px rise, once) ───────────── */
export function Reveal({ children, delay = 0, className = "", as: Tag = "div" }: { children: ReactNode; delay?: number; className?: string; as?: ElementType }) {
  const { ref, visible } = useReveal<HTMLElement>(0.12);
  return (
    <Tag
      ref={ref}
      className={className}
      style={{
        opacity: visible ? 1 : 0,
        transform: visible ? "none" : "translateY(16px)",
        transition: `opacity .7s cubic-bezier(.2,.7,.2,1) ${delay}ms, transform .7s cubic-bezier(.2,.7,.2,1) ${delay}ms`,
      }}
    >
      {children}
    </Tag>
  );
}
