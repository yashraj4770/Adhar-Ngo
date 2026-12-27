import { Reveal } from "./Reveal";

const chapters = [
  {
    num: "01",
    title: "Access is not equal.",
    body: "In too many communities, the distance between a child and a classroom, a family and a clinic, a young person and their own potential is measured by things that should never matter — income, geography, circumstance. We refuse to accept that distance.",
  },
  {
    num: "02",
    title: "Communities already hold the answers.",
    body: "Lasting change is never delivered; it is built. We work alongside local leaders, parents, teachers and health workers — resourcing the people who know their communities best, and staying long after the ribbon is cut.",
  },
  {
    num: "03",
    title: "Three fronts. One mission.",
    body: "Quality education that opens futures. Essential healthcare that protects them. Leadership development that multiplies both — turning a single opportunity into generational change.",
  },
];

export default function Manifesto() {
  return (
    <section id="mission" data-testid="manifesto-section" className="relative">
      <div className="mx-auto max-w-[1600px] px-6 py-24 md:px-12 md:py-32">
        <Reveal>
          <p className="flex items-center gap-4 text-[11px] font-semibold uppercase tracking-[0.28em] text-muted-foreground">
            <span className="h-px w-10 bg-primary" />
            The manifesto
          </p>
          <h2 className="mt-8 max-w-4xl font-serif text-5xl font-light leading-[1.02] tracking-tight md:text-7xl">
            We believe access is <em className="italic text-primary">everything</em>.
          </h2>
        </Reveal>

        <div className="mt-20 md:mt-28">
          {chapters.map((c, i) => (
            <div
              key={c.num}
              data-testid={`manifesto-chapter-${c.num}`}
              className="grid grid-cols-1 gap-8 border-t border-border py-16 md:grid-cols-12 md:py-24"
            >
              <div className="md:col-span-4">
                <Reveal>
                  <span className="font-serif text-[6rem] font-light leading-none text-primary md:text-[9rem]">
                    {c.num}
                  </span>
                </Reveal>
              </div>
              <div className="md:col-span-7">
                <Reveal delay={0.08}>
                  <h3 className="font-serif text-3xl font-light tracking-tight md:text-5xl">
                    {c.title}
                  </h3>
                </Reveal>
                <Reveal delay={0.16}>
                  <p className="mt-8 max-w-xl text-base font-light leading-relaxed text-muted-foreground md:text-lg">
                    {c.body}
                  </p>
                </Reveal>
                {i === 2 && (
                  <Reveal delay={0.24}>
                    <p className="mt-8 text-[11px] font-semibold uppercase tracking-[0.24em] text-foreground/70">
                      Education — Healthcare — Leadership
                    </p>
                  </Reveal>
                )}
              </div>
            </div>
          ))}
        </div>

        <div className="mt-8 grid grid-cols-1 items-center gap-10 border-t border-border pt-16 md:mt-12 md:grid-cols-12 md:pt-24" data-testid="manifesto-seal">
          <div className="md:col-span-4">
            <Reveal>
              <div className="frame border border-border bg-[#EFEAE2] p-8 md:p-10">
                <img
                  src="https://customer-assets-cm19k8pv.emergentagent.net/job_nonprofit-pro-4/artifacts/rndmy3h7_354851311_102387639570881_2179467133150810740_n.jpg"
                  alt="The original ADHAR seal"
                  loading="lazy"
                  className="mx-auto w-full max-w-[200px] mix-blend-multiply"
                  data-testid="manifesto-seal-image"
                />
              </div>
            </Reveal>
          </div>
          <div className="md:col-span-7 md:col-start-6">
            <Reveal delay={0.1}>
              <p className="text-[11px] font-semibold uppercase tracking-[0.28em] text-primary">
                The seal
              </p>
              <h3 className="mt-6 font-serif text-3xl font-light tracking-tight md:text-5xl">
                Drawn by hand, carried <em className="italic text-primary">everywhere</em>.
              </h3>
              <p className="mt-8 max-w-xl text-base font-light leading-relaxed text-muted-foreground md:text-lg">
                Hands cradle an open book beneath a rising sun — knowledge held
                safely, and a dawn that belongs to everyone. The original ADHAR
                seal.
              </p>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}
