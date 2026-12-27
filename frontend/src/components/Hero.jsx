import { useEffect, useRef, useState } from "react";
import {
  AnimatePresence,
  motion,
  useScroll,
  useTransform,
} from "framer-motion";
import { ArrowUpRight, ChevronLeft, ChevronRight, MoveDown } from "lucide-react";
import { EASE, scrollToSection } from "./Reveal";

const SLIDES = [
  {
    src: "https://customer-assets-cm19k8pv.emergentagent.net/job_nonprofit-pro-4/artifacts/fbc65c9l_01%20Group.jpeg",
    alt: "A day with the community",
    caption: "A day with the community",
  },
  {
    src: "https://customer-assets-cm19k8pv.emergentagent.net/job_nonprofit-pro-4/artifacts/7w247885_002.jpg",
    alt: "An awareness session in progress",
    caption: "An awareness session in progress",
  },
  {
    src: "https://customer-assets-cm19k8pv.emergentagent.net/job_nonprofit-pro-4/artifacts/8spy97ct_ADHAR%20NGO%20forum%20meeting%2017th%20March%202024.jpeg",
    alt: "NGOs Forum, West Champaran",
    caption: "NGOs Forum, West Champaran",
  },
  {
    src: "https://customer-assets-cm19k8pv.emergentagent.net/job_nonprofit-pro-4/artifacts/hjx8nk91_WhatsApp%20Image%202023-12-01%20at%2018.05.30%20%281%29.jpeg",
    alt: "Outreach with workers, World AIDS Day",
    caption: "Outreach with workers — World AIDS Day",
  },
  {
    src: "https://customer-assets-cm19k8pv.emergentagent.net/job_nonprofit-pro-4/artifacts/5b4b4udt_WhatsApp%20Image%202025-03-26%20at%2018.15.16.jpeg",
    alt: "A meeting at the village centre",
    caption: "A meeting at the village centre",
  },
  {
    src: "https://customer-assets-cm19k8pv.emergentagent.net/job_nonprofit-pro-4/artifacts/k09wqldq_00.jpeg",
    alt: "A StopSTIGMA awareness session in progress",
    caption: "A #StopSTIGMA session in progress",
  },
  {
    src: "https://customer-assets-cm19k8pv.emergentagent.net/job_nonprofit-pro-4/artifacts/zo68kqrj_WhatsApp%20Image%202026-08-31%20at%2013.50.49%20%282%29.jpeg",
    alt: "An outreach camp for HIV awareness",
    caption: "An outreach camp — HIV awareness",
  },
];

const Line = ({ children, delay }) => (
  <span className="block overflow-hidden pb-[0.06em]">
    <motion.span
      className="block"
      initial={{ y: "112%" }}
      animate={{ y: 0 }}
      transition={{ duration: 1.2, ease: EASE, delay }}
    >
      {children}
    </motion.span>
  </span>
);

export default function Hero() {
  const [idx, setIdx] = useState(0);
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start start", "end start"],
  });
  const imgY = useTransform(scrollYProgress, [0, 1], ["0%", "14%"]);
  const textY = useTransform(scrollYProgress, [0, 1], ["0%", "28%"]);

  useEffect(() => {
    const t = setInterval(() => setIdx((i) => (i + 1) % SLIDES.length), 4500);
    return () => clearInterval(t);
  }, []);

  return (
    <section
      ref={ref}
      id="top"
      data-testid="hero-section"
      className="relative flex min-h-screen flex-col justify-end overflow-hidden"
    >
      <div className="mx-auto grid w-full max-w-[1600px] grid-cols-1 items-center gap-12 px-6 pb-16 pt-28 md:px-12 lg:grid-cols-12 lg:gap-10 lg:pb-24">
        <motion.div style={{ y: textY }} className="lg:col-span-7">
          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 1, delay: 0.1 }}
            className="mb-8 flex items-center gap-4 text-[11px] font-bold uppercase tracking-[0.12em] text-[#1B2C6E] md:text-sm md:whitespace-nowrap md:tracking-[0.14em]"
          >
            <span className="h-px w-12 shrink-0 bg-[#1B2C6E]" />
            ADHAR — Association for Awareness Development & Human Rights
          </motion.p>

          <h1 className="max-w-4xl font-serif text-[clamp(1.7rem,3.4vw,3.6rem)] font-light leading-[1.18] tracking-tight">
            <Line delay={0.25}>
              Every child has access to{" "}
              <em className="italic text-primary">quality education</em>.
            </Line>
            <Line delay={0.38}>
              Every vulnerable community has access to{" "}
              <em className="italic text-primary">quality essential healthcare services</em>.
            </Line>
            <Line delay={0.51}>
              Every underserved community has opportunities to develop and
              strengthen <em className="italic text-primary">leadership skills</em>.
            </Line>
          </h1>

          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, ease: EASE, delay: 1.05 }}
            className="mt-10 flex flex-wrap items-center gap-6"
          >
            <a
              href="#donate"
              data-testid="hero-donate-button"
              onClick={(e) => scrollToSection(e, "#donate")}
              className="group inline-flex items-center gap-3 rounded-full bg-primary px-8 py-4 text-[11px] font-semibold uppercase tracking-[0.22em] text-primary-foreground transition-transform duration-300 hover:scale-[1.04]"
            >
              Fuel the work
              <ArrowUpRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </a>
            <a
              href="#about"
              data-testid="hero-about-link"
              onClick={(e) => scrollToSection(e, "#about")}
              className="group relative text-[11px] font-semibold uppercase tracking-[0.22em] text-foreground"
            >
              About ADHAR
              <span className="absolute -bottom-1.5 left-0 h-px w-full origin-left scale-x-100 bg-foreground transition-transform duration-500 group-hover:scale-x-50" />
            </a>
          </motion.div>
        </motion.div>

        <motion.div
          style={{ y: imgY }}
          className="w-full lg:col-span-5"
          data-testid="hero-slideshow"
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.97 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1.4, ease: EASE, delay: 0.6 }}
            className="group relative mx-auto w-full max-w-md overflow-hidden border border-border bg-muted/40 shadow-[0_35px_70px_-30px_rgba(29,26,22,0.4)] lg:ml-auto lg:max-w-none"
          >
            <div className="relative aspect-[4/3] overflow-hidden">
              <AnimatePresence mode="sync">
                <motion.img
                  key={idx}
                  src={SLIDES[idx].src}
                  alt={SLIDES[idx].alt}
                  data-testid="hero-slide-image"
                  initial={{ opacity: 0, scale: 1.07 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0 }}
                  transition={{
                    opacity: { duration: 1, ease: "easeOut" },
                    scale: { duration: 6, ease: "linear" },
                  }}
                  className="absolute inset-0 h-full w-full object-cover"
                />
              </AnimatePresence>

              <span className="absolute left-4 top-4 z-10 bg-background/85 px-3 py-1.5 text-[10px] font-semibold uppercase tracking-[0.24em] text-foreground backdrop-blur-sm">
                From the field
              </span>

              <button
                onClick={() => setIdx((idx - 1 + SLIDES.length) % SLIDES.length)}
                aria-label="Previous photo"
                data-testid="hero-slide-prev"
                className="absolute left-3 top-1/2 z-10 flex h-10 w-10 -translate-y-1/2 items-center justify-center rounded-full border border-border bg-background/85 text-foreground opacity-100 backdrop-blur-sm transition-all duration-300 hover:scale-110 hover:bg-background md:opacity-0 md:group-hover:opacity-100"
              >
                <ChevronLeft className="h-4 w-4" />
              </button>
              <button
                onClick={() => setIdx((idx + 1) % SLIDES.length)}
                aria-label="Next photo"
                data-testid="hero-slide-next"
                className="absolute right-3 top-1/2 z-10 flex h-10 w-10 -translate-y-1/2 items-center justify-center rounded-full border border-border bg-background/85 text-foreground opacity-100 backdrop-blur-sm transition-all duration-300 hover:scale-110 hover:bg-background md:opacity-0 md:group-hover:opacity-100"
              >
                <ChevronRight className="h-4 w-4" />
              </button>

              <div className="absolute inset-x-0 bottom-0 z-10 flex items-end justify-between gap-4 bg-gradient-to-t from-black/80 via-black/35 to-transparent px-4 pb-4 pt-10">
                <AnimatePresence mode="wait">
                  <motion.p
                    key={idx}
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -8 }}
                    transition={{ duration: 0.45, ease: "easeOut" }}
                    data-testid="hero-slide-caption"
                    className="font-serif text-lg italic text-white md:text-xl"
                  >
                    {SLIDES[idx].caption}
                  </motion.p>
                </AnimatePresence>
                <div className="flex shrink-0 items-center gap-1.5 pb-1">
                  {SLIDES.map((_, i) => (
                    <button
                      key={i}
                      onClick={() => setIdx(i)}
                      aria-label={`Go to photo ${i + 1}`}
                      data-testid={`hero-slide-dot-${i}`}
                      className={`h-1.5 rounded-full transition-all duration-500 ${
                        i === idx
                          ? "w-7 bg-white"
                          : "w-1.5 bg-white/50 hover:bg-white/90"
                      }`}
                    />
                  ))}
                </div>
              </div>
            </div>
          </motion.div>
          <p className="mt-3 text-right text-[10px] font-light uppercase tracking-[0.2em] text-muted-foreground/70 lg:mr-1">
            {String(idx + 1).padStart(2, "0")} / {String(SLIDES.length).padStart(2, "0")} — real
            moments from our work
          </p>
        </motion.div>
      </div>

      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 1, delay: 1.3 }}
        className="mx-auto mt-14 flex w-full max-w-[1600px] items-center justify-between border-t border-border px-6 py-5 text-[10px] font-semibold uppercase tracking-[0.24em] text-muted-foreground md:px-12"
      >
        <span>Quality education</span>
        <span className="hidden md:inline">Essential healthcare</span>
        <span className="hidden md:inline">Leadership development</span>
        <span className="flex items-center gap-2">
          Scroll
          <MoveDown className="h-3.5 w-3.5 animate-bounce" />
        </span>
      </motion.div>
    </section>
  );
}
