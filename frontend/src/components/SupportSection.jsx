import { Download, ExternalLink, FileText, Image as ImageIcon } from "lucide-react";
import { Reveal } from "./Reveal";

const docs = [
  {
    title: "Neighbourhood Learning Centre — Concept Note",
    size: "728 KB",
    img: "https://customer-assets-cm19k8pv.emergentagent.net/job_nonprofit-pro-4/artifacts/zzpzqvpf_WhatsApp%20Image%202026-10-01%20at%2019.12.18.jpeg",
    url: "https://customer-assets-cm19k8pv.emergentagent.net/job_nonprofit-pro-4/artifacts/2dn2padz_Support-Neighbourhood%20Learning%20Centre%20Concept%20Note.pdf",
  },
  {
    title: "Prospective Planning Meeting Report — ADHAR–BTH Bihar 2025",
    size: "850 KB",
    img: "https://customer-assets-cm19k8pv.emergentagent.net/job_nonprofit-pro-4/artifacts/qklqkv6g_WhatsApp%20Image%202025-05-10%20at%2020.15.17.jpeg",
    url: "https://customer-assets-cm19k8pv.emergentagent.net/job_nonprofit-pro-4/artifacts/9t9s4gj4_Support-Prospective%20planning%20meeting%20Report%20ADHAR-BTH%20Bihar%202025.pdf",
  },
];

export default function SupportSection() {
  return (
    <section
      id="support"
      data-testid="support-section"
      className="border-t border-border"
    >
      <div className="mx-auto max-w-[1600px] px-6 py-24 md:px-12 md:py-32">
        <Reveal>
          <p className="flex items-center gap-4 text-[11px] font-semibold uppercase tracking-[0.28em] text-muted-foreground">
            <span className="h-px w-10 bg-primary" />
            Support
          </p>
          <h2 className="mt-8 max-w-5xl font-serif text-4xl font-light leading-[1.05] tracking-tight md:text-6xl">
            Support is required to strengthen{" "}
            <em className="italic text-primary">community-led initiatives</em>{" "}
            and create sustainable impact.
          </h2>
        </Reveal>
        <div
          data-testid="support-docs-grid"
          className="mt-14 grid grid-cols-1 gap-5 md:grid-cols-2 md:gap-6"
        >
          {docs.map((d, i) => (
            <Reveal key={d.title} delay={i * 0.06}>
              <div
                data-testid={`support-doc-card-${i}`}
                className="group flex h-full flex-col justify-between gap-6 border border-border bg-muted/30 p-7 transition-colors duration-300 hover:border-primary/50 md:flex-row md:items-start md:p-8"
              >
                <div className="flex items-start gap-5">
                  <span className="relative flex h-20 w-28 shrink-0 items-center justify-center overflow-hidden border border-border transition-colors duration-300 group-hover:border-primary">
                    {d.img ? (
                      <>
                        <img
                          src={d.img}
                          alt={d.title}
                          loading="lazy"
                          data-testid={`support-doc-thumb-${i}`}
                          className="h-full w-full object-cover"
                        />
                        <span className="absolute bottom-1 right-1 flex h-5 w-5 items-center justify-center rounded-full border border-border bg-background/90">
                          <ImageIcon className="h-3 w-3 text-foreground/70" />
                        </span>
                      </>
                    ) : (
                      <FileText className="h-5 w-5 text-primary" />
                    )}
                  </span>
                  <div>
                    <p className="font-serif text-2xl font-light tracking-tight">
                      {d.title}
                    </p>
                    <p className="mt-2 text-[10px] font-light uppercase tracking-[0.2em] text-muted-foreground">
                      PDF · {d.size}
                    </p>
                  </div>
                </div>
                <div className="flex shrink-0 items-center gap-4 md:flex-col md:items-end md:gap-3">
                  <a
                    href={d.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    data-testid={`support-doc-view-${i}`}
                    className="inline-flex items-center gap-2 rounded-full bg-primary px-5 py-2.5 text-[10px] font-semibold uppercase tracking-[0.2em] text-primary-foreground transition-transform duration-300 hover:scale-105"
                  >
                    View
                    <ExternalLink className="h-3.5 w-3.5" />
                  </a>
                  <a
                    href={d.url}
                    download
                    data-testid={`support-doc-download-${i}`}
                    className="inline-flex items-center gap-2 text-[10px] font-semibold uppercase tracking-[0.2em] text-muted-foreground transition-colors duration-300 hover:text-primary"
                  >
                    <Download className="h-3.5 w-3.5" />
                    Download
                  </a>
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
