import { useEffect, useState } from "react";
import { Download, ExternalLink, FileText } from "lucide-react";
import API from "@/lib/api";
import { Reveal } from "./Reveal";

const reports = [
  {
    title: "Annual Report 2025–26",
    size: "2.6 MB",
    url: "https://customer-assets-cm19k8pv.emergentagent.net/job_nonprofit-pro-4/artifacts/etuel0x4_ADHAR%20Annual%20Report%202025-26_R.pdf",
  },
  {
    title: "ADHAR–BTH Bihar Initiative",
    size: "463 KB",
    url: "https://customer-assets-cm19k8pv.emergentagent.net/job_nonprofit-pro-4/artifacts/rm5rn1mj_ADHAR-BTH%20Bihar%20initiative.pdf",
  },
  {
    title: "Media Coverage",
    size: "1.1 MB",
    url: "https://customer-assets-cm19k8pv.emergentagent.net/job_nonprofit-pro-4/artifacts/ttp0625b_Media%20Coverage.pdf",
  },
  {
    title: "Case Study — Small Changes Make a Big Difference",
    size: "4.0 MB",
    url: "https://customer-assets-cm19k8pv.emergentagent.net/job_nonprofit-pro-4/artifacts/0qzjgb2i_Small%20changes%20make%20a%20big%20difference.pdf",
  },
  {
    title: "Souvenir — ADHAR 25 Years Journey",
    size: "1.3 MB",
    url: "https://customer-assets-cm19k8pv.emergentagent.net/job_nonprofit-pro-4/artifacts/b1kgoihe_Souvenir-ADHAR%20_25%20Years%20Journey.pdf",
  },
];

const stories = [
  {
    img: "https://customer-assets-cm19k8pv.emergentagent.net/job_nonprofit-pro-4/artifacts/98yypkoz_1dba448686d8782948bb8f298563d8c74789b63ff71811b398e9846102fc2dea.webp",
    quote: "New school kits on young shoulders — small things, carried proudly.",
    role: "NLC, Okhla — Delhi",
  },
  {
    img: "https://customer-assets-cm19k8pv.emergentagent.net/job_nonprofit-pro-4/artifacts/zc64xx8t_100_3440.webp",
    quote: "Learning walks with you here — all the way home.",
    role: "West Champaran — Bihar",
  },
  {
    img: "https://customer-assets-cm19k8pv.emergentagent.net/job_nonprofit-pro-4/artifacts/n01x8ka9_IMG_0796.jpg",
    quote: "The circle holds everyone. That is where learning starts.",
    role: "Community session",
  },
  {
    img: "https://customer-assets-cm19k8pv.emergentagent.net/job_nonprofit-pro-4/artifacts/mqbqsbzn_IMG_0793.jpg",
    quote: "Together, our voices carry further than any one of ours alone.",
    role: "Women's collective",
  },
  {
    img: "https://customer-assets-cm19k8pv.emergentagent.net/job_nonprofit-pro-4/artifacts/spu8rbhq_WhatsApp%20Image%202025-04-20%20at%2016.08.02.jpeg",
    quote: "Questions about health, answered without judgment.",
    role: "Health education session",
  },
  {
    img: "https://customer-assets-cm19k8pv.emergentagent.net/job_nonprofit-pro-4/artifacts/27s3tgsn_WhatsApp%20Image%202025-05-10%20at%2020.15.17.jpeg",
    quote: "Every plan for us begins with us in the room.",
    role: "Community meeting",
  },
];

const Card = ({ s }) => (
  <figure
    data-testid="story-card"
    className="group w-[300px] shrink-0 border-r border-border px-8 md:w-[400px]"
  >
    <div className="frame border border-border">
      <img
        src={s.img}
        alt={s.role}
        loading="lazy"
        className="aspect-[4/3] w-full object-cover transition-transform duration-700 group-hover:scale-[1.03]"
      />
    </div>
    <blockquote className="mt-6 font-serif text-xl font-light italic leading-snug text-foreground/90">
      "{s.quote}"
    </blockquote>
    <figcaption className="mt-4 text-[10px] font-semibold uppercase tracking-[0.24em] text-primary">
      {s.role}
    </figcaption>
  </figure>
);

export default function Stories() {
  const [uploaded, setUploaded] = useState([]);

  useEffect(() => {
    API.get("/reports")
      .then((r) => setUploaded(r.data))
      .catch(() => {});
  }, []);

  const allReports = [...reports, ...uploaded];

  return (
    <section
      id="stories"
      data-testid="stories-section"
      className="overflow-hidden border-t border-border"
    >
      <div className="mx-auto max-w-[1600px] px-6 pb-16 pt-24 md:px-12 md:pt-32">
        <Reveal>
          <p className="flex items-center gap-4 text-[11px] font-semibold uppercase tracking-[0.28em] text-muted-foreground">
            <span className="h-px w-10 bg-primary" />
            Field notes
          </p>
          <h2 className="mt-8 max-w-4xl font-serif text-5xl font-light leading-[1.02] tracking-tight md:text-7xl">
            Voices from <em className="italic text-primary">the work</em>.
          </h2>
        </Reveal>
      </div>

      <div className="pb-24 md:pb-32">
        <div
          className="marquee-track flex w-max"
          style={{ "--marquee-duration": "120s" }}
        >
          {stories.map((s, i) => (
            <Card key={i} s={s} />
          ))}
          {stories.map((s, i) => (
            <Card key={`b-${i}`} s={s} />
          ))}
        </div>
        <p className="mx-auto mt-12 max-w-[1600px] px-6 text-[10px] font-light uppercase tracking-[0.2em] text-muted-foreground/60 md:px-12">
          Real photographs from ADHAR's field work — quotes are illustrative
          composites; swap in actual testimonials before launch.
        </p>

        <div
          id="reports"
          className="mx-auto mt-20 max-w-[1600px] px-6 md:mt-24 md:px-0"
          data-testid="reports-grid"
        >
          <Reveal>
            <p className="flex items-center gap-4 text-[11px] font-semibold uppercase tracking-[0.28em] text-muted-foreground">
              <span className="h-px w-10 bg-primary" />
              Documents
            </p>
            <h3 className="mt-6 font-serif text-4xl font-light tracking-tight md:text-5xl">
              Read the <em className="italic text-primary">reports</em>.
            </h3>
          </Reveal>
          <div className="mt-10 grid grid-cols-1 gap-5 md:grid-cols-2 md:gap-6">
            {allReports.map((r, i) => (
              <Reveal key={`${r.title}-${i}`} delay={i * 0.06}>
                <div
                  data-testid={`report-card-${i}`}
                  className="group flex h-full flex-col justify-between gap-6 border border-border bg-muted/30 p-7 transition-colors duration-300 hover:border-primary/50 md:flex-row md:items-start md:p-8"
                >
                  <div className="flex items-start gap-5">
                    <span className="flex h-12 w-12 shrink-0 items-center justify-center border border-border text-primary transition-colors duration-300 group-hover:border-primary">
                      <FileText className="h-5 w-5" />
                    </span>
                    <div>
                      <p className="font-serif text-2xl font-light tracking-tight">
                        {r.title}
                      </p>
                      <p className="mt-2 text-[10px] font-light uppercase tracking-[0.2em] text-muted-foreground">
                        PDF ·{" "}
                        {typeof r.size === "number"
                          ? r.size > 1048576
                            ? `${(r.size / 1048576).toFixed(1)} MB`
                            : `${Math.max(1, Math.round(r.size / 1024))} KB`
                          : r.size}
                      </p>
                    </div>
                  </div>
                  <div className="flex shrink-0 items-center gap-4 md:flex-col md:items-end md:gap-3">
                    <a
                      href={r.url || `${API.defaults.baseURL}/reports/${r.id}/download`}
                      target="_blank"
                      rel="noopener noreferrer"
                      data-testid={`report-view-${i}`}
                      className="inline-flex items-center gap-2 rounded-full bg-primary px-5 py-2.5 text-[10px] font-semibold uppercase tracking-[0.2em] text-primary-foreground transition-transform duration-300 hover:scale-105"
                    >
                      View
                      <ExternalLink className="h-3.5 w-3.5" />
                    </a>
                    <a
                      href={r.url || `${API.defaults.baseURL}/reports/${r.id}/download`}
                      download
                      data-testid={`report-download-${i}`}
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
      </div>
    </section>
  );
}
