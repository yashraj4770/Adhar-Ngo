import { Facebook, Mail, MapPin, Phone } from "lucide-react";
import { scrollToSection } from "./Reveal";

const cols = [
  {
    title: "Explore",
    links: [
      { label: "About", href: "#about" },
      { label: "Programs", href: "#programs" },
      { label: "Stories", href: "#stories" },
    ],
  },
  {
    title: "Act",
    links: [
      { label: "Donate", href: "#donate" },
      { label: "Volunteer", href: "#volunteer" },
      { label: "Contact", href: "#contact" },
    ],
  },
];

export default function Footer() {
  return (
    <footer data-testid="site-footer" className="border-t border-border">
      <div className="mx-auto max-w-[1600px] px-6 pt-20 md:px-12 md:pt-28">
        <div
          className="grid grid-cols-1 gap-10 border-b border-border pb-14 md:grid-cols-3 md:gap-12"
          data-testid="footer-contact"
        >
          <div>
            <p className="flex items-center gap-3 text-[11px] font-semibold uppercase tracking-[0.28em] text-muted-foreground">
              <MapPin className="h-4 w-4 text-primary" />
              Reach us
            </p>
            <p className="mt-5 font-serif text-xl font-light leading-snug tracking-tight md:text-2xl">
              Association for Awareness Development and Human Rights (ADHAR)
            </p>
            <p className="mt-4 text-sm font-light leading-relaxed text-muted-foreground">
              Rajguru Chowk, Bettiah,
              <br />
              District — West Champaran, Bihar (India) — 845438
            </p>
          </div>

          <div>
            <p className="flex items-center gap-3 text-[11px] font-semibold uppercase tracking-[0.28em] text-muted-foreground">
              <Phone className="h-4 w-4 text-primary" />
              Call us
            </p>
            <div className="mt-5 space-y-2">
              <a
                href="tel:+919304455215"
                data-testid="footer-phone-1"
                className="block font-serif text-xl font-light tracking-tight transition-colors duration-300 hover:text-primary md:text-2xl"
              >
                +91 9304455215
              </a>
              <a
                href="tel:+919810627557"
                data-testid="footer-phone-2"
                className="block font-serif text-xl font-light tracking-tight transition-colors duration-300 hover:text-primary md:text-2xl"
              >
                +91 9810627557
              </a>
            </div>
          </div>

          <div>
            <p className="flex items-center gap-3 text-[11px] font-semibold uppercase tracking-[0.28em] text-muted-foreground">
              <Mail className="h-4 w-4 text-primary" />
              Write to us
            </p>
            <a
              href="mailto:adharbth@gmail.com"
              data-testid="footer-email-link"
              className="mt-5 block font-serif text-xl font-light tracking-tight transition-colors duration-300 hover:text-primary md:text-2xl"
            >
              adharbth@gmail.com
            </a>
            <a
              href="https://www.facebook.com/profile.php?id=100093989344151"
              target="_blank"
              rel="noopener noreferrer"
              data-testid="footer-facebook-link"
              className="group mt-6 inline-flex items-center gap-3 rounded-full border border-border px-5 py-2.5 text-[10px] font-semibold uppercase tracking-[0.22em] transition-colors duration-300 hover:border-primary hover:text-primary"
            >
              <Facebook className="h-4 w-4 transition-transform duration-300 group-hover:scale-110" />
              Follow on Facebook
            </a>
          </div>
        </div>

        <div className="grid grid-cols-1 gap-12 pb-20 pt-14 md:grid-cols-12 md:pb-28">
          {cols.map((c, i) => (
            <div
              key={c.title}
              className={i === 0 ? "md:col-span-3 md:col-start-7" : "md:col-span-3"}
            >
              <p className="text-[11px] font-semibold uppercase tracking-[0.28em] text-muted-foreground">
                {c.title}
              </p>
              <ul className="mt-6 space-y-3">
                {c.links.map((l) => (
                  <li key={l.label}>
                    <a
                      href={l.href}
                      data-testid={`footer-link-${l.label.toLowerCase()}`}
                      onClick={(e) => scrollToSection(e, l.href)}
                      className="text-sm font-light text-foreground/80 transition-colors duration-300 hover:text-primary"
                    >
                      {l.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>

      <div className="border-t border-border py-6 text-center text-[10px] font-light uppercase tracking-[0.2em] text-muted-foreground/70">
        © {new Date().getFullYear()} Association for Awareness Development &
        Human Rights (ADHAR)
      </div>
    </footer>
  );
}
