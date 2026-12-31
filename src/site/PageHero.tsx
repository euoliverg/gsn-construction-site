import type { ReactNode } from "react";
import { Picture } from "./ui";

export default function PageHero({ eyebrow, title, intro, image, children }: { eyebrow: string; title: ReactNode; intro?: ReactNode; image?: string; children?: ReactNode }) {
  return (
    <section className="relative isolate overflow-hidden bg-navy-950 pb-16 pt-36 text-white sm:pb-24 sm:pt-44">
      {image && (
        <>
          <Picture id={image} alt="" sizes="100vw" priority className="absolute inset-0 -z-20" imgClassName="h-full w-full object-cover opacity-45" />
          <div className="absolute inset-0 -z-10 bg-[linear-gradient(90deg,rgba(5,14,27,0.95)_20%,rgba(5,14,27,0.55))]" />
        </>
      )}
      <div className="shell">
        <p className="eyebrow text-brand-300">{eyebrow}</p>
        <h1 className="mt-5 max-w-4xl text-balance font-display text-[2.6rem] font-semibold leading-[1.02] tracking-[-0.03em] sm:text-6xl lg:text-7xl">{title}</h1>
        {intro && <p className="mt-6 max-w-2xl text-pretty text-lg leading-relaxed text-white/75">{intro}</p>}
        {children && <div className="mt-9">{children}</div>}
      </div>
    </section>
  );
}
