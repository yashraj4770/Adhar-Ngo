import { Plus } from "lucide-react";
import { Reveal } from "./Reveal";

const EDU_IMG =
  "https://customer-assets-cm19k8pv.emergentagent.net/job_nonprofit-pro-4/artifacts/8bziydkj_WhatsApp%20Image%202026-09-07%20at%2019.56.53.jpeg";
const HEALTH_IMG =
  "https://customer-assets-cm19k8pv.emergentagent.net/job_nonprofit-pro-4/artifacts/2bnsu57h_WhatsApp%20Image%202026-04-11%20at%2012.22.06%20%285%29.jpeg";
const LEAD_IMG =
  "https://customer-assets-cm19k8pv.emergentagent.net/job_nonprofit-pro-4/artifacts/prji7mei_100_1474.webp";

const programs = [
  {
    num: "01",
    title: "Education",
    tag: "Classrooms that open futures",
    img: EDU_IMG,
    alt: "An education session in progress at the community centre",
    initiatives: [
      {
        t: "Neighbourhood Learning Centre (NLC) Initiative",
        d: "To respond to this need, ADHAR has established a Neighbourhood Learning Centre (NLC) at its Drop-in Centre in JJ Colony, near Harkesh Nagar, Okhla, Delhi. The Centre currently provides remedial education, tuition, and homework support to approximately 45 children aged 6–14 years during evening hours from 6:00 PM to 8:30 PM. Most participating children belong to families whose parents work in factories, construction, plumbing, and other daily-wage occupations. The NLC provides more than academic support: it offers children a safe, structured and supportive learning environment after school hours, where they receive individual attention, complete homework, strengthen foundational learning, and develop confidence and positive learning habits. The initiative is currently sustained through ADHAR's own resources, demonstrating the organization's commitment to the children and the community.",
      },
      {
        t: "Informal Learning in Rural Areas",
        d: "The organization provides informal learning opportunities to approximately 80 children to enhance their learning outcomes, performance, efficiency, and participation in extracurricular activities in the Majhulia block of West Champaran district, Bihar. Various activities are organized for rural children and adolescents to promote learning beyond the traditional classroom setting — facilitating discussions and brainstorming on informal learning approaches, and developing recommendations for programmes and activities that can improve children's performance, learning efficiency, and participation in extracurricular activities.",
      },
    ],
  },
  {
    num: "02",
    title: "Healthcare",
    tag: "Care that reaches the last mile",
    img: HEALTH_IMG,
    alt: "A World AIDS Day health awareness event",
    initiatives: [
      {
        t: "Targeted Intervention (TI) Projects",
        d: "The organization has been implementing a Targeted Intervention (TI) project, supported by the Delhi State AIDS Control Society (DSACS), since July 2011. The project aims to reach approximately 40,000 high-risk migrants and 500 People Who Inject Drugs (PWID) across districts of Delhi each year — enhancing health-seeking behaviour by identifying migrant congregation points and providing information and awareness on HIV/AIDS, sexually transmitted infections (STIs), Hepatitis C (HCV), tuberculosis (TB), and safe migration practices. ADHAR also facilitates linkages between the target population and public health services, including STI services, Integrated Counselling and Testing Centres (ICTCs), and Antiretroviral Therapy (ART) services. Over the last three years, the TI project has identified 60,164 high-risk migrants through Interpersonal Communication (IPC) sessions and risk assessments, and 519 PWIDs have been reached through harm-reduction services.",
      },
      {
        t: "Beauty Parlours as a Platform for On-Ground Activation",
        d: "In FY 2019–20, the organization implemented the 'Beauty Parlours as a Platform for On-Ground Activation' project, supported by Abt Associates Inc. The project aimed to sensitize young women and adolescent girls on the importance of family planning and generate demand for Short-Acting Methods (SAMs). It was implemented in four cities: Delhi, Raipur, Dehradun, and Ranchi.",
      },
      {
        t: "Social Mobilization for the Measles-Rubella (MR) Campaign",
        d: "In FY 2018–19, with support from UNICEF-BVHA, the organization implemented Social Mobilization for the Measles-Rubella (MR) Campaign in Patna, Bihar. The project focused on social mobilization and awareness among schools, Panchayati Raj Institution (PRI) members, and rural communities — particularly women — to promote participation in the Measles-Rubella vaccination campaign.",
      },
    ],
  },
  {
    num: "03",
    title: "Leadership",
    tag: "Communities that lead themselves",
    img: LEAD_IMG,
    alt: "A community literacy circle in session",
    initiatives: [
      {
        t: "Adolescents' (Girls/Kishori) and Women's Empowerment Program",
        d: "As part of one of its organizational objectives, the organization works with women and 30 girls from marginalized and Dalit/SC communities — strengthening their leadership capacities, enabling them to explore opportunities, pursue their aspirations, become future community leaders, and actively participate in the development process. It also works to address harmful gender norms and empower women and girls to create positive change in their communities. The organization promotes interest in education among rural children and youth through sports events, music programmes, short dramas, and local exposure programmes — initiatives that integrate art and culture into the learning process and encourage children and youth to develop their creativity, confidence, and interest in education.",
      },
      {
        t: "Networking & Liaison with Civil Society Organizations (CSOs)",
        d: "ADHAR leads a district-level grassroots NGO/CBO network, 'Sankalp Sangam', to advocate the development agenda for poor, marginalized and socially excluded communities. The organization has good liaison with many esteemed organizations that support field activities in kind — e.g. Migration & Asylum Project (MAP), GRI-Soulscale, AHF-Delhi (HIV screening/testing & free condom distribution support for HRGs), Delhi SACS, Preksha Foundation, HMD Foundation, AFCONS–Delhi Metro project, BVHA-Patna, Point of View–Tech Sakhi, Swadha Mahila Samakhya, the faith-based Sadkhat Foundation, and Panchsheel Budh Vihar, among others.",
      },
    ],
  },
];

export default function Programs() {
  return (
    <section
      id="programs"
      data-testid="programs-section"
      className="border-t border-border"
    >
      <div className="mx-auto max-w-[1600px] px-6 py-24 md:px-12 md:py-32">
        <Reveal>
          <p className="flex items-center gap-4 text-[11px] font-semibold uppercase tracking-[0.28em] text-muted-foreground">
            <span className="h-px w-10 bg-primary" />
            What we do
          </p>
          <h2 className="mt-8 max-w-4xl font-serif text-5xl font-light leading-[1.02] tracking-tight md:text-7xl">
            Three fronts, <em className="italic text-primary">one</em> mission.
          </h2>
        </Reveal>

        <div className="mt-20 space-y-24 md:mt-28 md:space-y-32">
          {programs.map((p, i) => (
            <div
              key={p.num}
              data-testid={`program-card-${p.title.toLowerCase()}`}
              className="grid grid-cols-1 items-center gap-10 md:grid-cols-12 md:gap-16"
            >
              <Reveal
                className={`md:col-span-5 ${i % 2 === 1 ? "md:order-2 md:col-start-8" : ""}`}
              >
                <div className="frame group border border-border">
                  <img
                    src={p.img}
                    alt={p.alt}
                    loading="lazy"
                    className="aspect-[4/3] w-full object-cover grayscale-[35%] transition-transform duration-700 group-hover:scale-[1.03] md:aspect-[5/4]"
                  />
                  <span className="absolute left-4 top-4 bg-background/80 px-3 py-1.5 text-[10px] font-semibold uppercase tracking-[0.24em] text-foreground backdrop-blur-sm">
                    {p.num}
                  </span>
                </div>
              </Reveal>

              <div
                className={`md:col-span-6 ${i % 2 === 1 ? "md:order-1 md:col-start-1" : "md:col-start-7"}`}
              >
                <Reveal delay={0.1}>
                  <p className="text-[11px] font-semibold uppercase tracking-[0.28em] text-primary">
                    {p.num} — {p.title}
                  </p>
                  <h3 className="mt-6 font-serif text-4xl font-light tracking-tight md:text-6xl">
                    {p.tag}
                  </h3>
                </Reveal>
                <Reveal delay={0.18}>
                  {p.initiatives ? (
                    <div className="mt-10 space-y-8" data-testid="education-initiatives">
                      {p.initiatives.map((ini) => (
                        <div key={ini.t} className="border-l-2 border-primary/50 pl-6">
                          <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-[#1D47A8]">
                            {ini.t}
                          </p>
                          <p className="mt-3 text-sm font-normal leading-relaxed text-black md:text-base">
                            {ini.d}
                          </p>
                        </div>
                      ))}
                    </div>
                  ) : (
                    <ul className="mt-10 divide-y divide-border border-y border-border">
                      {p.points.map((pt) => (
                        <li
                          key={pt}
                          className="group flex items-center gap-4 py-5 text-sm font-light text-muted-foreground transition-colors duration-300 hover:text-foreground md:text-base"
                        >
                          <Plus className="h-4 w-4 shrink-0 text-primary transition-transform duration-300 group-hover:rotate-90" />
                          {pt}
                        </li>
                      ))}
                    </ul>
                  )}
                </Reveal>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
