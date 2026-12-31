import { lazy, Suspense, useEffect, useState } from "react";
import { useChat } from "../context/ChatContext";
import { Outlet, useLocation } from "react-router-dom";
import Header from "./Header";
import Footer, { MobileCta } from "./Footer";
import { initTracking, trackPageView } from "../lib/tracking";

const ChatWidget = lazy(() => import("../components/ChatWidget"));

export default function Layout() {
  const { pathname, hash } = useLocation();

  useEffect(() => { initTracking(); }, []);

  // The chat (and the Firebase SDK it needs) loads after the page settles,
  // on the first interaction, or immediately if something opens it.
  const { open } = useChat();
  const [chatReady, setChatReady] = useState(false);
  useEffect(() => {
    if (chatReady) return;
    if (open) return setChatReady(true);
    const go = () => setChatReady(true);
    const t = window.setTimeout(go, 6000);
    const evs = ["pointerdown", "keydown", "scroll", "touchstart"] as const;
    evs.forEach((e) => window.addEventListener(e, go, { once: true, passive: true }));
    return () => { window.clearTimeout(t); evs.forEach((e) => window.removeEventListener(e, go)); };
  }, [chatReady, open]);

  useEffect(() => {
    trackPageView(pathname); // ignores the landing page (gtag config already counted it)
    if (hash) {
      const id = decodeURIComponent(hash.slice(1));
      const t = window.setTimeout(() => document.getElementById(id)?.scrollIntoView({ behavior: "smooth", block: "start" }), 60);
      return () => window.clearTimeout(t);
    }
    window.scrollTo({ top: 0, behavior: "instant" as ScrollBehavior });
  }, [pathname, hash]);

  return (
    <>
      <Header />
      <main id="main" tabIndex={-1} className="outline-none">
        <Outlet />
      </main>
      <Footer />
      <MobileCta />
      {chatReady && <Suspense fallback={null}><ChatWidget /></Suspense>}
    </>
  );
}
