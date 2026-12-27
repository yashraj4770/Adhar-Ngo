import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { Plus } from "lucide-react";
import { EASE, Reveal } from "./Reveal";

const items = [
  {
    n: "01",
    title: "Brief History",
    body: [
      "ADHAR — the Association for Awareness Development & Human Rights — was founded to stand with underserved and vulnerable communities, working where access to education, healthcare and opportunity falls short.",
      "ADHAR is a non-governmental, non-profit organization established in 1990 and registered under the Societies Registration Act, XXI of 1860, in Patna, Bihar. ADHAR is listed on the Government of India's NGO Darpan portal and holds valid 12A, 80G, and CSR registrations.",
    ],
  },
  {
    n: "02",
    title: "Vision and Mission",
    body: [
      "Our vision: to envision a society where every individual lives with dignity, equality, and opportunity.",
      "Our mission: to empower underserved and vulnerable children, youth, and communities through equitable access to quality education, essential healthcare, and leadership development, fostering awareness, engagement, advocacy, and collective action.",
    ],
  },
  {
    n: "03",
    title: "Aims and Objectives",
    body: [
      "I. To promote equitable access to quality education and learning opportunities for underserved and vulnerable children and youth, with a focus on improving educational participation, learning outcomes, and lifelong learning.",
      "II. To improve access to essential healthcare and promote health awareness among underserved and vulnerable communities, particularly children, youth, women, and other marginalized groups, through preventive, promotive, and community-based initiatives.",
      "III. To strengthen leadership, awareness, participation, and collective action among youth and communities by developing their skills, promoting scientific temper and humanism, and encouraging meaningful participation in development processes and decision-making.",
    ],
  },
  {
    n: "04",
    title: "Governing Board",
    body: [
      "The organization is governed by a nine-member Governing Board. The minutes of all Governing Board meetings are properly documented and signed by the Board members in the Governing Board meeting register.",
      "The organization has an operating manual and management procedures covering staff selection, staff appraisal, procurement, financial management and audit, program management, and various organizational policies.",
    ],
    table: [
      { sno: "1.", name: "Mr. M.M. Thakur", role: "President" },
      { sno: "2.", name: "Mrs. Dipmala Devi", role: "Vice President" },
      { sno: "3.", name: "Mr. Nandlal Prasad", role: "Secretary / Co-ordinator" },
      { sno: "4.", name: "Mr. G. J Gonsalves", role: "Member" },
      { sno: "5.", name: "Mr. A. Majeed", role: "Member" },
      { sno: "6.", name: "Mr. Rajiv Ranjan Jha", role: "Member" },
      { sno: "7.", name: "Mrs. Sangeeta Devi", role: "Member" },
      { sno: "8.", name: "Mrs. Indu Devi", role: "Member" },
      { sno: "9.", name: "Mr. Raju Mahar", role: "Member" },
    ],
  },
  {
    n: "05",
    title: "Team",
    body: "The core team behind ADHAR's work.",
    team: [
      {
        name: "Nandlal Prasad",
        img: "https://customer-assets-cm19k8pv.emergentagent.net/job_nonprofit-pro-4/artifacts/cus1u6j5_Nandlal.jpeg",
        role: "Chief Functionary / Coordinator, ADHAR",
        bio: "Nandlal has more than three decades of experience as a Social Scientist and social development professional in the management of Voluntary/Civil Society Organizations and working with socially excluded and marginalized communities. A Master Trainer and resource person in the social development sector — especially non-formal & adult education, community health, hygiene and nutrition, women empowerment & leadership, PRIs, human rights and livelihood — he holds a Bachelor of Education (B.Ed), a P.G. Diploma in Rural Development (PGDRD) and a Graduation in Ayurvedic Medical Science (GAMS). He has worked with RDP-Bettiah, Delhi & Agra Diocese, PGSS-Gorakhpur, as Key Resource Person and member of the education committee of Bihar Education Project (BEP) West Champaran, as Majhauliya Block Coordinator of the Total Literacy Campaign, as District Secretary in the Peoples Union for Civil Liberty (PUCL), and in monitoring & consultancy of VOs supported by the Dalit Foundation in Bihar.",
      },
      {
        name: "Rajeev Kumar",
        img: "https://customer-assets-cm19k8pv.emergentagent.net/job_nonprofit-pro-4/artifacts/ibt465jb_Rajeev.jpeg",
        role: "Accounts Manager",
        bio: "Rajeev is MBA (Finance) with more than 15 years of experience in finance and accounting management in the social development and NGO sectors. He worked as an account assistant in the Mission Convergence & Gender Resource Centres with Delhi Govt., and is well versed in accounting packages including Taxation (Direct Tax, Indirect Tax), FCRA and PFMS.",
      },
      {
        name: "Mahender Singh Rawat",
        img: "https://customer-assets-cm19k8pv.emergentagent.net/job_nonprofit-pro-4/artifacts/lm9ewfgi_Mahendra.jpeg",
        role: "Project Manager, TI Project, North Delhi",
        bio: "Mahender is a Master of Social Work (MSW) with 14 years of experience in development sector program management, capacity building, M&E and stakeholder management. He has worked as Program Coordinator — IBBA-NH Program with the Centre for Operation Research and Training (CORT), and as IPC coordinator with PSI.",
      },
      {
        name: "Raja Singh",
        img: "https://customer-assets-cm19k8pv.emergentagent.net/job_nonprofit-pro-4/artifacts/46ud1jrd_Raja.jpeg",
        role: "Project Manager, TI Project (Migrants + PWID), South East Delhi",
        bio: "Raja is a Master of Social Work (MSW) with 15 years of experience in development sector program management, capacity building, M&E, outreach and community mobilization. He worked as a Research Assistant with the Centre for Community Medicine on an HIV sentinel behavior surveillance survey (BSS lite) at AIIMS, New Delhi, and as a community mobilizer and volunteer with ETASHA (Enabling Training Adolescent Successful Healthy Adulthood).",
      },
    ],
  },
  {
    n: "06",
    title: "Infrastructure",
    body: [
      "Field Office: Village Ahwar, Mauja Tola, Majhulia Block, District Paschim (West) Champaran, State Bihar (India).",
      "Project Offices: H. No. 102/3, Street No. 14-A, Wazirabad Village, Delhi-110084 · T-115, Chhuriya Muhalla, Okhla Phase-I, Delhi-110020.",
      "Assets — General/FC (land, building etc.): ₹9,99,940/-",
    ],
  },
];

export default function AboutAccordion() {
  const [open, setOpen] = useState(0);

  useEffect(() => {
    const handler = (e) => setOpen(e.detail.index);
    window.addEventListener("adhar:about-open", handler);
    return () => window.removeEventListener("adhar:about-open", handler);
  }, []);

  return (
    <section id="about" data-testid="about-section" className="border-t border-border">
      <div className="mx-auto max-w-[1600px] px-6 py-24 md:px-12 md:py-32">
        <Reveal>
          <p className="flex items-center gap-4 text-[11px] font-semibold uppercase tracking-[0.28em] text-muted-foreground">
            <span className="h-px w-10 bg-primary" />
            About ADHAR
          </p>
          <h2 className="mt-8 max-w-4xl font-serif text-5xl font-light leading-[1.02] tracking-tight md:text-7xl">
            The organisation, <em className="italic text-primary">in brief</em>.
          </h2>
        </Reveal>

        <div className="mt-16 border-b border-border md:mt-20">
          {items.map((it, i) => {
            const isOpen = open === i;
            return (
              <div
                key={it.title}
                data-testid={`about-item-${i}`}
                className="border-t border-border"
              >
                <button
                  onClick={() => setOpen(isOpen ? -1 : i)}
                  data-testid={`about-toggle-${i}`}
                  className="group flex w-full items-center gap-6 py-7 text-left md:gap-10 md:py-9"
                >
                  <span className="font-serif text-lg text-primary md:text-2xl">
                    {it.n}
                  </span>
                  <span className="flex-1 font-serif text-2xl font-light tracking-tight transition-colors duration-300 group-hover:text-primary md:text-4xl">
                    {it.title}
                  </span>
                  <span
                    className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-full border transition-all duration-500 ${
                      isOpen
                        ? "rotate-45 border-primary text-primary"
                        : "border-border text-foreground/60 group-hover:border-foreground/50"
                    }`}
                  >
                    <Plus className="h-4 w-4" />
                  </span>
                </button>
                <motion.div
                  initial={false}
                  animate={{ height: isOpen ? "auto" : 0, opacity: isOpen ? 1 : 0 }}
                  transition={{ duration: 0.6, ease: EASE }}
                  className="overflow-hidden"
                  data-testid={`about-content-${i}`}
                >
                  <div className="pb-10 md:pb-12 md:pl-16">
                    {it.body && (
                      <div className="max-w-2xl space-y-4">
                        {(Array.isArray(it.body) ? it.body : [it.body]).map((p, k) => (
                          <p
                            key={k}
                            className="text-base font-normal leading-relaxed text-muted-foreground md:text-lg"
                          >
                            {p}
                          </p>
                        ))}
                      </div>
                    )}
                    {it.list && (
                      <ul className="max-w-2xl space-y-3">
                        {it.list.map((li) => (
                          <li
                            key={li}
                            className="flex gap-3 text-base font-light text-muted-foreground md:text-lg"
                          >
                            <Plus className="mt-1 h-4 w-4 shrink-0 text-primary" />
                            {li}
                          </li>
                        ))}
                      </ul>
                    )}
                    {it.table && (
                      <div
                        className="mt-8 max-w-2xl border-y border-border"
                        data-testid={`about-table-${i}`}
                      >
                        <div className="grid grid-cols-[2.5rem_1fr_1fr] gap-4 border-b border-border py-3 text-[10px] font-semibold uppercase tracking-[0.2em] text-muted-foreground">
                          <span>S.No.</span>
                          <span>Name</span>
                          <span>Designation</span>
                        </div>
                        {it.table.map((m) => (
                          <div
                            key={m.sno}
                            className="grid grid-cols-[2.5rem_1fr_1fr] gap-4 border-b border-border py-3 text-sm font-light last:border-b-0 md:text-base"
                          >
                            <span className="text-muted-foreground">{m.sno}</span>
                            <span>{m.name}</span>
                            <span className="text-muted-foreground">{m.role}</span>
                          </div>
                        ))}
                      </div>
                    )}
                    {it.team && (
                      <div
                        className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-2"
                        data-testid={`about-team-${i}`}
                      >
                        {it.team.map((m, mi) => (
                          <div
                            key={m.name}
                            className="group flex h-full flex-col border border-border bg-muted/30 p-7 transition-all duration-500 hover:-translate-y-1.5 hover:border-primary/50 hover:shadow-[0_28px_60px_-32px_rgba(21,20,19,0.45)] md:p-9"
                            data-testid="about-team-card"
                          >
                            {m.img && (
                              <div
                                className="relative overflow-hidden border border-border"
                                data-testid="about-team-photo-frame"
                              >
                                <img
                                  src={m.img}
                                  alt={m.name}
                                  loading="lazy"
                                  data-testid="about-team-photo"
                                  className="aspect-[4/5] w-full object-cover transition-transform duration-700 group-hover:scale-[1.05]"
                                />
                                <span className="absolute left-4 top-4 bg-background/85 px-3 py-1.5 text-[9px] font-semibold uppercase tracking-[0.24em] text-foreground backdrop-blur-sm">
                                  {String(mi + 1).padStart(2, "0")}
                                </span>
                              </div>
                            )}
                            <p className="mt-7 font-serif text-2xl font-light tracking-tight transition-colors duration-300 group-hover:text-primary">
                              {m.name}
                            </p>
                            <span className="mt-4 h-px w-10 bg-primary/60 transition-all duration-500 group-hover:w-16 group-hover:bg-primary" />
                            <p className="mt-3 text-[10px] font-semibold uppercase tracking-[0.2em] text-primary">
                              {m.role}
                            </p>
                            <p className="mt-4 text-sm font-light leading-relaxed text-muted-foreground">
                              {m.bio}
                            </p>
                          </div>
                        ))}
                      </div>
                    )}
                  </div>
                </motion.div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
