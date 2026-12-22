import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Award, ShieldCheck, Lightbulb, ClipboardCheck, Plus, ArrowUpRight } from "lucide-react";
import { Eyebrow } from "./About";

const ease = [0.22, 1, 0.36, 1] as const;

const STRENGTHS = [
  {
    icon: Award,
    title: "Engineering Excellence",
    desc: "Chartered-level rigour in every calculation, model and connection. We engineer first — and build second — so nothing is left to chance on site.",
  },
  {
    icon: ShieldCheck,
    title: "Quality & Reliability",
    desc: "Quality gates, independent checks and documented assurance at every stage. Structures that perform on day one — and for decades after.",
  },
  {
    icon: Lightbulb,
    title: "Innovative Solutions",
    desc: "BIM coordination, digital twins and value engineering applied where they matter: fewer clashes, less waste, bolder architecture.",
  },
  {
    icon: ClipboardCheck,
    title: "Professional Project Delivery",
    desc: "One accountable team, transparent reporting and programme control you can trust. Commitments made are commitments kept.",
  },
];

export function Why() {
  return (
    <section className="noise relative overflow-hidden bg-arch py-24 text-midnight lg:py-32">
      <div className="blueprint-grid-dark pointer-events-none absolute inset-0" />
      <div className="relative mx-auto max-w-[1500px] px-5 md:px-10 lg:px-14">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.9, ease }}
          className="mx-auto max-w-3xl text-center"
        >
          <div className="flex justify-center">
            <Eyebrow dark>WHY CHOOSE APEX GROUP &amp; CO</Eyebrow>
          </div>
          <h2 className="mt-6 font-display text-[clamp(2.2rem,4.5vw,4rem)] font-black uppercase leading-[0.95] tracking-tight">
            Built on Precision.{" "}
            <span className="font-serif-display font-medium normal-case italic tracking-normal text-gold">Driven by Purpose.</span>
          </h2>
          <p className="mx-auto mt-6 max-w-xl text-[15px] font-light leading-relaxed text-midnight/65">
            Four principles govern every Apex project — from first feasibility study to final handover.
          </p>
        </motion.div>

        <div className="mt-16 grid gap-px overflow-hidden border border-midnight/10 bg-midnight/10 sm:grid-cols-2 lg:grid-cols-4">
          {STRENGTHS.map((s, i) => {
            const Icon = s.icon;
            return (
              <motion.div
                key={s.title}
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-60px" }}
                transition={{ duration: 0.9, delay: i * 0.12, ease }}
                className="group relative bg-arch p-8 transition-colors duration-500 hover:bg-midnight md:p-9"
              >
                <span className="absolute right-6 top-6 font-display text-sm font-black text-midnight/15 transition group-hover:text-gold/40">
                  0{i + 1}
                </span>
                <span className="flex h-14 w-14 items-center justify-center border border-midnight/15 transition group-hover:border-gold group-hover:bg-gold group-hover:text-midnight">
                  <Icon className="h-6 w-6" />
                </span>
                <h3 className="mt-7 font-display text-lg font-extrabold leading-snug tracking-wide transition group-hover:text-white">
                  {s.title}
                </h3>
                <p className="mt-3 text-[13px] font-light leading-relaxed text-midnight/60 transition group-hover:text-silver/85">
                  {s.desc}
                </p>
                <span className="mt-7 block h-[3px] w-10 bg-gold transition-all duration-500 group-hover:w-full" />
              </motion.div>
            );
          })}
        </div>

        <motion.blockquote
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 1, ease }}
          className="mx-auto mt-20 max-w-4xl text-center"
        >
          <p className="font-serif-display text-[clamp(1.6rem,3.2vw,2.6rem)] font-medium italic leading-snug text-midnight/85">
            “We don’t measure success in structures completed. We measure it in value created,
            communities strengthened, and legacies that outlive us all.”
          </p>
          <footer className="mt-6 text-[10px] font-bold tracking-[0.35em] text-midnight/45">
            THE APEX GROUP &amp; CO — PRINCIPLE OF PRACTICE
          </footer>
        </motion.blockquote>
      </div>
    </section>
  );
}

const EXPERTISE = [
  {
    title: "Pre-Construction & Feasibility",
    body: "Site appraisal, ground investigation, planning strategy and cost modelling. We de-risk the project before a single machine arrives — so budgets are honest and programmes are achievable from day one.",
    points: ["Site & ground appraisal", "Planning & approvals strategy", "Cost & programme modelling"],
  },
  {
    title: "Design & Engineering",
    body: "Integrated architectural and structural design, coordinated in BIM. Every discipline works from one model — eliminating clashes before they become delays, and protecting design intent through to construction.",
    points: ["BIM-coordinated design", "Structural analysis & optimisation", "Value engineering"],
  },
  {
    title: "Construction Delivery",
    body: "Self-managed site teams, rigorous quality gates and live programme control. From deep foundations to façade completion, we build with the precision the drawings promise.",
    points: ["Groundworks & structures", "Façade & envelope systems", "Quality assurance & snagging"],
  },
  {
    title: "Handover & Aftercare",
    body: "Commissioning, documentation and structured aftercare. We hand over buildings that are understood, documented and ready to perform — with support long after completion.",
    points: ["Commissioning & testing", "Digital handover packs", "Structured aftercare"],
  },
];

const PROCESS = [
  { n: "01", t: "Discover", d: "Vision, site and ambition — understood in depth." },
  { n: "02", t: "Design", d: "Concept and engineering developed as one." },
  { n: "03", t: "Engineer", d: "Analysis, modelling and buildability proven." },
  { n: "04", t: "Build", d: "Precision construction under live control." },
  { n: "05", t: "Deliver", d: "Handover, documentation and lasting value." },
];

export function Expertise() {
  const [open, setOpen] = useState(0);

  return (
    <section id="expertise" className="noise relative overflow-hidden bg-midnight py-24 lg:py-32">
      <div className="pointer-events-none absolute bottom-0 right-0 h-96 w-96 bg-gold/8 blur-[120px]" />
      <div className="relative mx-auto max-w-[1500px] px-5 md:px-10 lg:px-14">
        <div className="grid gap-14 lg:grid-cols-[1fr_1.15fr] lg:gap-20">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.9, ease }}
          >
            <Eyebrow>OUR EXPERTISE — HOW WE WORK</Eyebrow>
            <h2 className="mt-6 font-display text-[clamp(2.2rem,4.5vw,4rem)] font-black uppercase leading-[0.95] tracking-tight text-white">
              From Vision to{" "}
              <span className="font-serif-display font-medium normal-case italic tracking-normal text-gold">Reality.</span>
            </h2>
            <p className="mt-6 max-w-md text-[15px] font-light leading-relaxed text-silver/85">
              Expertise is not a department at Apex — it is the way the whole company works.
              Four stages, one integrated team, zero hand-offs lost between disciplines.
            </p>

            <div className="relative mt-12">
              <span className="absolute left-[27px] top-2 bottom-2 w-px bg-white/12" />
              <motion.span
                initial={{ scaleY: 0 }}
                whileInView={{ scaleY: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 1.6, ease }}
                className="absolute left-[27px] top-2 bottom-2 w-px origin-top bg-gold"
              />
              <ol className="space-y-7">
                {PROCESS.map((p, i) => (
                  <motion.li
                    key={p.n}
                    initial={{ opacity: 0, x: -24 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.7, delay: i * 0.1, ease }}
                    className="relative flex gap-5"
                  >
                    <span className="relative z-10 flex h-14 w-14 shrink-0 items-center justify-center border border-gold/50 bg-midnight font-display text-sm font-black text-gold">
                      {p.n}
                    </span>
                    <div className="pt-1">
                      <p className="font-display text-base font-extrabold tracking-wide text-white">{p.t}</p>
                      <p className="mt-1 text-[13px] font-light text-silver/75">{p.d}</p>
                    </div>
                  </motion.li>
                ))}
              </ol>
            </div>
          </motion.div>

          {/* Accordion */}
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-60px" }}
            transition={{ duration: 1, delay: 0.15, ease }}
            className="flex flex-col justify-center"
          >
            <div className="border border-white/10 bg-charcoal">
              {EXPERTISE.map((e, i) => {
                const isOpen = open === i;
                return (
                  <div key={e.title} className="border-b border-white/10 last:border-b-0">
                    <button
                      onClick={() => setOpen(isOpen ? -1 : i)}
                      className="flex w-full items-center gap-5 px-6 py-6 text-left transition hover:bg-white/5 md:px-8"
                    >
                      <span className={`font-display text-sm font-black ${isOpen ? "text-gold" : "text-silver/40"}`}>
                        0{i + 1}
                      </span>
                      <span className={`flex-1 font-display text-base font-extrabold tracking-wide md:text-lg ${isOpen ? "text-white" : "text-silver/85"}`}>
                        {e.title}
                      </span>
                      <span className={`flex h-9 w-9 items-center justify-center border transition ${isOpen ? "rotate-45 border-gold bg-gold text-midnight" : "border-white/20 text-white"}`}>
                        <Plus className="h-4 w-4" />
                      </span>
                    </button>
                    <AnimatePresence initial={false}>
                      {isOpen && (
                        <motion.div
                          initial={{ height: 0, opacity: 0 }}
                          animate={{ height: "auto", opacity: 1 }}
                          exit={{ height: 0, opacity: 0 }}
                          transition={{ duration: 0.5, ease }}
                          className="overflow-hidden"
                        >
                          <div className="px-6 pb-7 pl-[52px] md:px-8 md:pl-[60px]">
                            <p className="max-w-lg text-[14px] font-light leading-relaxed text-silver/85">{e.body}</p>
                            <ul className="mt-5 flex flex-wrap gap-2">
                              {e.points.map((pt) => (
                                <li key={pt} className="border border-gold/35 bg-gold/8 px-3 py-1.5 text-[10px] font-bold tracking-[0.15em] text-gold-light">
                                  {pt.toUpperCase()}
                                </li>
                              ))}
                            </ul>
                          </div>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </div>
                );
              })}
            </div>

            <a
              href="#contact"
              className="group mt-8 flex items-center justify-between border border-gold/40 bg-gold/8 px-7 py-6 transition hover:bg-gold hover:text-midnight"
            >
              <span>
                <span className="block font-display text-base font-extrabold tracking-wide">Have a site, a sketch, or just an ambition?</span>
                <span className="mt-1 block text-[12px] font-light opacity-75">Talk to our engineering team — no obligation.</span>
              </span>
              <ArrowUpRight className="h-6 w-6 shrink-0 transition-transform group-hover:translate-x-1 group-hover:-translate-y-1" />
            </a>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
