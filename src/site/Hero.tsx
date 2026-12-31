import { useEffect, useMemo, useRef, useState } from "react";
import { Pause, Play, Check } from "lucide-react";
import { HERO_VIDEO } from "../config/site";
import { EstimateLink, PhoneLink, btn } from "./ui";
import { Link } from "react-router-dom";
import { trackCta } from "../lib/tracking";

const PROOF = ["Free estimates", "Seattle & surrounding areas", "Direct contractor communication"];

/**
 * The hero video always plays (the visitor can pause it with the button).
 * Only data-saver / 2G connections fall back to the still poster.
 */
function useVideoChoice() {
  const [src] = useState<null | { mp4: string; webm?: string }>(() => {
    if (typeof window === "undefined") return null;
    const conn = (navigator as Navigator & { connection?: { saveData?: boolean; effectiveType?: string } }).connection;
    const slow = conn?.saveData || /(^|-)2g$/.test(conn?.effectiveType ?? "");
    return slow ? null : { mp4: HERO_VIDEO.mp4, webm: HERO_VIDEO.webm };
  });
  return src;
}

const DESKTOP = "(min-width: 1024px)";

function useDesktop() {
  const [d, setD] = useState(() => typeof window !== "undefined" && window.matchMedia(DESKTOP).matches);
  useEffect(() => {
    const m = window.matchMedia(DESKTOP);
    const on = () => setD(m.matches);
    m.addEventListener("change", on);
    return () => m.removeEventListener("change", on);
  }, []);
  return d;
}

export default function Hero() {
  const video = useRef<HTMLVideoElement>(null);
  const section = useRef<HTMLElement>(null);
  const desktop = useDesktop();
  const motionOk = useVideoChoice();
  // desktop: landscape cut (+webm) · phones/tablets: the vertical cut that follows each shot
  const choice = useMemo(() => (motionOk ? (desktop ? motionOk : { mp4: HERO_VIDEO.mobileMp4 }) : null), [motionOk, desktop]);
  const poster = desktop ? HERO_VIDEO.poster : HERO_VIDEO.mobilePoster;
  const [ready, setReady] = useState(false);
  const [paused, setPaused] = useState(false);

  // Play reliably: force the muted attribute (React only sets the property, and
  // iOS Safari refuses to autoplay without it), retry on the first touch/scroll
  // if the browser still blocks autoplay (e.g. Low Power Mode), and pause when
  // the hero is off-screen or the tab is hidden.
  useEffect(() => {
    const v = video.current, s = section.current;
    if (!v || !s || !choice) return;
    v.muted = true;
    v.defaultMuted = true;
    v.setAttribute("muted", "");
    v.setAttribute("playsinline", "");
    v.setAttribute("webkit-playsinline", "");
    let inView = true;
    const gestures = ["pointerdown", "touchstart", "scroll", "keydown"] as const;
    const retry = () => { gestures.forEach((g) => window.removeEventListener(g, retry)); sync(); };
    const sync = () => {
      if (paused || !inView || document.hidden) return v.pause();
      const p = v.play();
      if (p) p.catch(() => gestures.forEach((g) => window.addEventListener(g, retry, { once: true, passive: true })));
    };
    const io = new IntersectionObserver(([e]) => { inView = e.isIntersecting; sync(); }, { threshold: 0.05 });
    io.observe(s);
    document.addEventListener("visibilitychange", sync);
    v.addEventListener("canplay", sync, { once: true });
    sync();
    return () => {
      io.disconnect();
      document.removeEventListener("visibilitychange", sync);
      v.removeEventListener("canplay", sync);
      gestures.forEach((g) => window.removeEventListener(g, retry));
    };
  }, [choice, paused]);

  return (
    <section
      ref={section}
      className="relative isolate flex h-[100svh] min-h-[620px] max-h-[1000px] items-end overflow-hidden bg-navy-950 text-white"
      aria-labelledby="hero-title"
    >
      <div className="absolute inset-0 -z-20">
        <img key={poster} src={poster} alt="" width={desktop ? 1280 : 720} height={desktop ? 720 : 1280} fetchPriority="high" decoding="async" className="absolute inset-0 h-full w-full object-cover" style={{ objectPosition: desktop ? HERO_VIDEO.focus : "50% 22%" }} />
        {choice && (
          <video
            key={choice.mp4}
            ref={video}
            className={`absolute inset-0 h-full w-full object-cover transition-opacity duration-1000 ${ready ? "opacity-100" : "opacity-0"}`}
            style={{ objectPosition: desktop ? HERO_VIDEO.focus : "50% 22%" }}
            poster={poster}
            autoPlay
            muted
            loop
            playsInline
            preload="auto"
            aria-hidden="true"
            tabIndex={-1}
            onPlaying={() => setReady(true)}
            disablePictureInPicture
          >
            {choice.webm && <source src={choice.webm} type="video/webm" />}
            <source src={choice.mp4} type="video/mp4" />
          </video>
        )}
      </div>

      {/* readability scrims */}
      <div className="absolute inset-0 -z-10 bg-[linear-gradient(180deg,rgba(5,14,27,0.6)_0%,rgba(5,14,27,0)_18%,rgba(5,14,27,0.1)_34%,rgba(5,14,27,0.82)_52%,rgba(5,14,27,0.96)_100%)] lg:hidden" />
      <div className="absolute inset-0 -z-10 hidden bg-[linear-gradient(90deg,rgba(5,14,27,0.86)_0%,rgba(5,14,27,0.6)_45%,rgba(5,14,27,0.12)_100%)] lg:block" />
      <div className="absolute inset-0 -z-10 hidden bg-[linear-gradient(0deg,rgba(5,14,27,0.9)_0%,rgba(5,14,27,0)_45%)] lg:block" />

      <div className="shell relative w-full pb-9 sm:pb-16 lg:pb-24">
        <div className="max-w-[46rem]">
          <p className="eyebrow text-brand-300 lg:text-white/75"><span className="sm:hidden">Seattle, WA Contractor</span><span className="hidden sm:inline">Construction &amp; Home Improvement · Seattle, WA</span></p>
          <h1 id="hero-title" className="mt-4 text-balance font-display text-[2.55rem] font-semibold leading-[1] tracking-[-0.035em] sm:mt-6 sm:text-6xl lg:text-[5.25rem] lg:leading-[0.98]">
            Built With Precision.{" "}
            <span className="block text-brand-300">Designed to Last.</span>
          </h1>
          <p className="mt-5 max-w-xl text-pretty text-base leading-relaxed text-white/80 sm:mt-7 sm:text-lg">
            Professional construction and home improvement services focused on quality craftsmanship and results you can trust.
          </p>
          <div className="mt-7 flex flex-col gap-3 sm:mt-9 sm:flex-row">
            <EstimateLink location="hero" size="lg">Get a Free Estimate</EstimateLink>
            <span className="hidden sm:contents">
              <Link to="/services" onClick={() => trackCta("Explore Our Services", "hero")} className={btn("outline-light", "lg")}>
                Explore Our Services
              </Link>
            </span>
          </div>
          <div className="mt-5 flex items-center justify-between gap-4 text-sm text-white/75 sm:mt-8 sm:flex-wrap sm:justify-start sm:gap-x-7 sm:gap-y-3">
            <PhoneLink location="hero" className="inline-flex shrink-0 items-center gap-2 whitespace-nowrap font-semibold text-white underline-offset-4 hover:underline">
              <span>Call <span className="tabular">(425) 269-9024</span></span>
            </PhoneLink>
            <Link to="/services" onClick={() => trackCta("Explore Our Services", "hero_mobile")} className="inline-flex items-center gap-1.5 text-[0.72rem] font-semibold uppercase tracking-[0.14em] text-white/85 underline-offset-4 hover:underline sm:hidden">
              Our services <span aria-hidden>→</span>
            </Link>
            <ul className="hidden flex-wrap gap-x-6 gap-y-2 sm:flex" aria-label="Highlights">
              {PROOF.map((p) => (
                <li key={p} className="inline-flex items-center gap-2"><Check size={15} className="text-brand-300" aria-hidden />{p}</li>
              ))}
            </ul>
          </div>
        </div>
      </div>

      {choice && (
        <button
          type="button"
          onClick={() => setPaused((p) => !p)}
          className="absolute right-5 top-[88px] z-10 inline-flex h-10 w-10 lg:bottom-8 lg:right-8 lg:top-auto items-center justify-center rounded-full border border-white/25 bg-navy-950/40 text-white/80 backdrop-blur transition hover:text-white"
          aria-label={paused ? "Play background video" : "Pause background video"}
        >
          {paused ? <Play size={15} /> : <Pause size={15} />}
        </button>
      )}
    </section>
  );
}
