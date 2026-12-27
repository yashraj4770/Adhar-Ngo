import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ChevronDown, Menu, X } from "lucide-react";
import { scrollToSection } from "./Reveal";

const aboutItems = [
  "Brief History",
  "Vision and Mission",
  "Aims and Objectives",
  "Governing Board",
  "Team",
  "Infrastructure",
];

const supportItems = [
  { label: "Support required to strengthen initiatives", href: "#support" },
  { label: "Voices from the work", href: "#stories" },
  { label: "Reports", href: "#reports" },
];

const links = [
  { label: "Programs", href: "#programs" },
  { label: "Volunteer", href: "#volunteer" },
  { label: "Contact", href: "#contact" },
];

export default function Nav() {
  const [openMenu, setOpenMenu] = useState(null);
  const [mobileOpen, setMobileOpen] = useState(false);
  const aboutRef = useRef(null);
  const supportRef = useRef(null);

  useEffect(() => {
    document.body.style.overflow = mobileOpen ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [mobileOpen]);

  const mobileGo = (fn) => () => {
    setMobileOpen(false);
    setTimeout(fn, 260);
  };

  useEffect(() => {
    const onDoc = (e) => {
      if (aboutRef.current && !aboutRef.current.contains(e.target))
        setOpenMenu((m) => (m === "about" ? null : m));
      if (supportRef.current && !supportRef.current.contains(e.target))
        setOpenMenu((m) => (m === "support" ? null : m));
    };
    document.addEventListener("click", onDoc);
    return () => document.removeEventListener("click", onDoc);
  }, []);

  const smoothTo = (el) => {
    setTimeout(() => {
      if (window.__lenis) window.__lenis.scrollTo(el, { duration: 1.4 });
      else el.scrollIntoView({ behavior: "smooth" });
    }, 80);
  };

  const openAboutItem = (i) => {
    setOpenMenu(null);
    const el = document.querySelector("#about");
    if (!el) return;
    window.dispatchEvent(
      new CustomEvent("adhar:about-open", { detail: { index: i } })
    );
    smoothTo(el);
  };

  const goAnchor = (href) => {
    setOpenMenu(null);
    const el = document.querySelector(href);
    if (!el) return;
    smoothTo(el);
  };

  const menus = [
    {
      id: "about",
      label: "About",
      ref: aboutRef,
      items: aboutItems.map((t, i) => ({
        label: t,
        testid: `nav-about-item-${i}`,
        action: () => openAboutItem(i),
      })),
    },
    {
      id: "support",
      label: "Stories",
      ref: supportRef,
      items: supportItems.map((s, i) => ({
        label: s.label,
        testid: `nav-support-item-${i}`,
        action: () => goAnchor(s.href),
      })),
    },
  ];

  return (
    <>
      <header
      data-testid="site-nav"
      className="fixed inset-x-0 top-0 z-50 border-b border-border bg-[#EFEAE2]/95 backdrop-blur-xl"
    >
      <div className="mx-auto flex max-w-[1600px] items-center justify-between px-6 py-3 md:px-12">
        <a
          href="#top"
          data-testid="nav-logo"
          onClick={(e) => scrollToSection(e, "#top")}
          className="flex items-center gap-3"
        >
          <img
            src="https://customer-assets-cm19k8pv.emergentagent.net/job_nonprofit-pro-4/artifacts/1ji2oa3b_WhatsApp%20Image%202026-09-29%20at%2017.47.31.jpeg"
            alt="ADHAR logo"
            data-testid="nav-logo-image"
            className="h-20 w-20 object-contain mix-blend-multiply"
          />
          <span className="font-serif text-3xl font-semibold tracking-tight">
            ADHAR<span className="text-primary">.</span>
          </span>
        </a>

        <nav className="hidden items-center gap-8 md:flex lg:gap-10">
          {menus.map((m) => (
            <div className="relative" ref={m.ref} key={m.id}>
              <button
                data-testid={`nav-${m.id}-button`}
                onClick={() => setOpenMenu(openMenu === m.id ? null : m.id)}
                className={`flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-[0.18em] transition-colors duration-300 lg:text-sm ${
                  openMenu === m.id
                    ? "text-foreground"
                    : "text-muted-foreground hover:text-foreground"
                }`}
              >
                {m.label}
                <ChevronDown
                  className={`h-3.5 w-3.5 transition-transform duration-300 ${
                    openMenu === m.id ? "rotate-180" : ""
                  }`}
                />
              </button>
              {openMenu === m.id && (
                <div
                  data-testid={`nav-${m.id}-dropdown`}
                  className="absolute left-0 top-full mt-4 w-72 border border-border bg-background/95 py-2 shadow-xl backdrop-blur-xl"
                >
                  {m.items.map((it) => (
                    <button
                      key={it.label}
                      data-testid={it.testid}
                      onClick={it.action}
                      className="block w-full px-5 py-3 text-left text-base font-light text-foreground/80 transition-colors duration-200 hover:bg-muted hover:text-primary"
                    >
                      {it.label}
                    </button>
                  ))}
                </div>
              )}
            </div>
          ))}
          {links.map((l) => (
            <a
              key={l.href}
              href={l.href}
              data-testid={`nav-link-${l.label.toLowerCase()}`}
              onClick={(e) => scrollToSection(e, l.href)}
              className="group relative text-[11px] font-bold uppercase tracking-[0.18em] text-muted-foreground transition-colors duration-300 hover:text-foreground lg:text-sm"
            >
              {l.label}
              <span className="absolute -bottom-1.5 left-0 h-px w-0 bg-primary transition-all duration-300 group-hover:w-full" />
            </a>
          ))}
        </nav>

        <a
          href="#donate"
          data-testid="nav-donate-button"
          onClick={(e) => scrollToSection(e, "#donate")}
          className="hidden rounded-full bg-primary px-7 py-3 text-xs font-bold uppercase tracking-[0.2em] text-primary-foreground transition-transform duration-300 hover:scale-[1.05] sm:inline-block"
        >
          Donate
        </a>

        <button
          type="button"
          aria-label="Open menu"
          data-testid="nav-mobile-toggle"
          onClick={() => setMobileOpen(true)}
          className="flex h-11 w-11 items-center justify-center text-foreground md:hidden"
        >
          <Menu className="h-6 w-6" />
        </button>
      </div>
      </header>

      <AnimatePresence>
        {mobileOpen && (
          <div className="fixed inset-0 z-[60] md:hidden">
            <motion.div
              data-testid="nav-mobile-backdrop"
              className="absolute inset-0 bg-foreground/40 backdrop-blur-sm"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.25 }}
              onClick={() => setMobileOpen(false)}
            />
            <motion.div
              data-testid="nav-mobile-drawer"
              className="absolute inset-y-0 right-0 flex w-[86%] max-w-sm flex-col border-l border-border bg-[#EFEAE2] shadow-2xl"
              initial={{ x: "100%" }}
              animate={{ x: 0 }}
              exit={{ x: "100%" }}
              transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
            >
              <div className="flex items-center justify-between border-b border-border px-6 py-4">
                <span className="font-serif text-2xl font-semibold tracking-tight">
                  ADHAR<span className="text-primary">.</span>
                </span>
                <button
                  type="button"
                  aria-label="Close menu"
                  data-testid="nav-mobile-close"
                  onClick={() => setMobileOpen(false)}
                  className="flex h-11 w-11 items-center justify-center text-foreground"
                >
                  <X className="h-6 w-6" />
                </button>
              </div>

              <nav className="flex-1 overflow-y-auto px-6 py-6">
                <div className="space-y-0">
                  {links.map((l) => (
                    <button
                      key={l.href}
                      type="button"
                      data-testid={`nav-mobile-${l.label.toLowerCase()}`}
                      onClick={mobileGo(() => goAnchor(l.href))}
                      className="block w-full border-b border-border/60 py-4 text-left font-serif text-2xl font-light tracking-tight text-foreground"
                    >
                      {l.label}
                    </button>
                  ))}
                  <button
                    type="button"
                    data-testid="nav-mobile-stories"
                    onClick={mobileGo(() => goAnchor("#stories"))}
                    className="block w-full border-b border-border/60 py-4 text-left font-serif text-2xl font-light tracking-tight text-foreground"
                  >
                    Stories
                  </button>
                </div>

                <p className="mt-8 flex items-center gap-3 text-[10px] font-semibold uppercase tracking-[0.24em] text-muted-foreground">
                  <span className="h-px w-6 bg-primary" />
                  About
                </p>
                <div className="mt-2 space-y-0">
                  {aboutItems.map((t, i) => (
                    <button
                      key={t}
                      type="button"
                      data-testid={`nav-mobile-about-${i}`}
                      onClick={mobileGo(() => openAboutItem(i))}
                      className="block w-full border-b border-border/60 py-3 text-left text-base font-light text-foreground/80"
                    >
                      {t}
                    </button>
                  ))}
                </div>

                <p className="mt-8 flex items-center gap-3 text-[10px] font-semibold uppercase tracking-[0.24em] text-muted-foreground">
                  <span className="h-px w-6 bg-primary" />
                  Stories
                </p>
                <div className="mt-2 space-y-0">
                  {supportItems.map((s, i) => (
                    <button
                      key={s.label}
                      type="button"
                      data-testid={`nav-mobile-support-${i}`}
                      onClick={mobileGo(() => goAnchor(s.href))}
                      className="block w-full border-b border-border/60 py-3 text-left text-base font-light text-foreground/80"
                    >
                      {s.label}
                    </button>
                  ))}
                </div>
              </nav>

              <div className="border-t border-border p-6">
                <a
                  href="#donate"
                  data-testid="nav-mobile-donate"
                  onClick={(e) => {
                    e.preventDefault();
                    setMobileOpen(false);
                    setTimeout(() => goAnchor("#donate"), 260);
                  }}
                  className="block rounded-full bg-primary px-7 py-4 text-center text-xs font-bold uppercase tracking-[0.2em] text-primary-foreground"
                >
                  Donate
                </a>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </>
  );
}
