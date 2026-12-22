import { useRef, useState } from "react";
import { motion, AnimatePresence, useMotionValue, useSpring, useTransform } from "framer-motion";
import { ArrowUpRight, Building2, Landmark, Boxes, ClipboardList, Route, PenTool } from "lucide-react";
import { Eyebrow } from "./About";

const ease = [0.22, 1, 0.36, 1] as const;

type Service = {
  id: string;
  num: string;
  title: string;
  short: string;
  desc: string;
  img: string;
  tags: string[];
  icon: React.ComponentType<{ className?: string }>;
};

const SERVICES: Service[] = [
  {
    id: "construction",
    num: "01",
    title: "Construction & Building Development",
    short: "End-to-end delivery of landmark buildings — from groundworks to final fit-out.",
    desc: "We deliver complex buildings with precision: advanced groundworks, structural frames, façade systems and interiors — managed as one integrated programme from first pour to final handover.",
    img: "https://images.pexels.com/photos/10176177/pexels-photo-10176177.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=627&w=1200",
    tags: ["High-Rise", "Commercial", "Fit-Out"],
    icon: Building2,
  },
  {
    id: "civil",
    num: "02",
    title: "Civil Engineering",
    short: "Foundations, earthworks and civil structures engineered for extreme loads and lifetimes.",
    desc: "Deep foundations, retaining structures, drainage and civil works designed through rigorous analysis — built to perform under the toughest ground and environmental conditions.",
    img: "https://images.pexels.com/photos/10320217/pexels-photo-10320217.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=627&w=1200",
    tags: ["Foundations", "Earthworks", "Structures"],
    icon: Landmark,
  },
  {
    id: "structural",
    num: "03",
    title: "Structural Engineering",
    short: "Steel, concrete and composite structures — modelled, tested and optimised for efficiency.",
    desc: "From slender towers to long-span roofs, our structural engineers model every load path and connection. The result: safer structures, less material, and architecture freed to take bold form.",
    img: "https://images.pexels.com/photos/880671/pexels-photo-880671.jpeg?auto=compress&cs=tinysrgb&dpr=2&h=650&w=940",
    tags: ["Steel & Concrete", "Analysis", "Optimisation"],
    icon: Boxes,
  },
  {
    id: "management",
    num: "04",
    title: "Project Management",
    short: "Single-point accountability for programme, budget, risk and quality — transparently reported.",
    desc: "One accountable team across design, procurement and construction. Live programme control, cost certainty and quality gates at every milestone — so clients always know exactly where their project stands.",
    img: "https://images.pexels.com/photos/8961146/pexels-photo-8961146.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=627&w=1200",
    tags: ["Programme Control", "Cost Certainty", "Risk"],
    icon: ClipboardList,
  },
  {
    id: "infrastructure",
    num: "05",
    title: "Infrastructure Development",
    short: "Bridges, transport links and utilities that connect cities and unlock growth.",
    desc: "Cable-stayed bridges, interchanges and utility networks delivered as permanent public assets — engineered for a century of service and designed as landmarks in their own right.",
    img: "https://images.pexels.com/photos/28855196/pexels-photo-28855196.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=627&w=1200",
    tags: ["Bridges", "Transport", "Utilities"],
    icon: Route,
  },
  {
    id: "design",
    num: "06",
    title: "Design & Engineering Solutions",
    short: "Concept to construction documents — integrated design, BIM and value engineering.",
    desc: "Architectural concept, engineering design and buildability in one studio. BIM-coordinated models, clash-free documentation and value engineering that protects design intent without inflating cost.",
    img: "https://images.pexels.com/photos/18111355/pexels-photo-18111355.jpeg?auto=compress&cs=tinysrgb&dpr=2&h=650&w=940",
    tags: ["Concept Design", "BIM", "Value Engineering"],
    icon: PenTool,
  },
];

function TiltCard({ service, index }: { service: Service; index: number }) {
  const ref = useRef<HTMLDivElement>(null);
  const rx = useMotionValue(0);
  const ry = useMotionValue(0);
  const srx = useSpring(rx, { stiffness: 180, damping: 22 });
  const sry = useSpring(ry, { stiffness: 180, damping: 22 });
  const glareX = useTransform(sry, [-10, 10], [20, 80]);
  const glareY = useTransform(srx, [-10, 10], [20, 80]);

  const onMove = (e: React.MouseEvent) => {
    const r = ref.current?.getBoundingClientRect();
    if (!r) return;
    const px = (e.clientX - r.left) / r.width - 0.5;
    const py = (e.clientY - r.top) / r.height - 0.5;
    ry.set(px * 14);
    rx.set(-py * 14);
  };
  const onLeave = () => { rx.set(0); ry.set(0); };

  const Icon = service.icon;

  return (
    <motion.article
      initial={{ opacity: 0, y: 50 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-60px" }}
      transition={{ duration: 0.9, delay: (index % 3) * 0.12, ease }}
      className="perspective-1200"
    >
      <motion.div
        ref={ref}
        onMouseMove={onMove}
        onMouseLeave={onLeave}
        style={{ rotateX: srx, rotateY: sry }}
        className="preserve-3d group relative overflow-hidden border border-white/10 bg-charcoal"
      >
        <div className="relative h-64 overflow-hidden md:h-72">
          <img
            src={service.img}
            alt={service.title}
            className="h-full w-full object-cover transition-transform duration-[1.2s] ease-out group-hover:scale-110"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-charcoal via-charcoal/20 to-transparent" />
          <motion.div
            style={{ x: glareX, y: glareY }}
            className="pointer-events-none absolute h-40 w-40 -translate-x-1/2 -translate-y-1/2 rounded-full bg-white/15 blur-3xl opacity-0 transition-opacity duration-500 group-hover:opacity-100"
          />
          <span className="absolute left-5 top-5 font-display text-sm font-black tracking-widest text-white/70">
            {service.num}
          </span>
          <span className="absolute right-5 top-5 flex h-10 w-10 items-center justify-center border border-white/25 bg-midnight/50 backdrop-blur transition group-hover:border-gold group-hover:bg-gold group-hover:text-midnight">
            <Icon className="h-4.5 w-4.5" />
          </span>
        </div>

        <div className="relative p-6 md:p-7">
          <h3 className="font-display text-lg font-extrabold leading-snug tracking-wide text-white md:text-xl">
            {service.title}
          </h3>
          <p className="mt-3 text-[13px] font-light leading-relaxed text-silver/85">{service.short}</p>
          <div className="mt-5 flex flex-wrap gap-2">
            {service.tags.map((t) => (
              <span key={t} className="border border-white/15 px-2.5 py-1 text-[9px] font-bold tracking-[0.18em] text-silver/80">
                {t.toUpperCase()}
              </span>
            ))}
          </div>
          <a
            href="#contact"
            className="mt-6 inline-flex items-center gap-2 text-[11px] font-extrabold tracking-[0.22em] text-gold transition hover:gap-3.5"
          >
            EXPLORE SERVICE <ArrowUpRight className="h-4 w-4" />
          </a>
          <span className="absolute bottom-0 left-0 h-[3px] w-0 bg-gold transition-all duration-700 group-hover:w-full" />
        </div>
      </motion.div>
    </motion.article>
  );
}

export default function Services() {
  const [active, setActive] = useState(SERVICES[0]);
  const ActiveIcon = active.icon;

  return (
    <section id="services" className="noise relative overflow-hidden bg-midnight py-24 lg:py-32">
      <div className="pointer-events-none absolute right-0 top-0 h-96 w-96 bg-gold/8 blur-[120px]" />
      <div className="relative mx-auto max-w-[1500px] px-5 md:px-10 lg:px-14">
        <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.9, ease }}
          >
            <Eyebrow>OUR SERVICES — CAPABILITIES</Eyebrow>
            <h2 className="mt-6 font-display text-[clamp(2.2rem,4.5vw,4rem)] font-black uppercase leading-[0.95] tracking-tight text-white">
              What We <span className="font-serif-display font-medium normal-case italic tracking-normal text-gold">Build.</span>
            </h2>
          </motion.div>
          <motion.p
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.9, delay: 0.15, ease }}
            className="max-w-sm text-[14px] font-light leading-relaxed text-silver/85"
          >
            Six integrated disciplines, one accountable team. Select a capability to explore
            how Apex delivers it — then see the full showcase below.
          </motion.p>
        </div>

        {/* Interactive showcase */}
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-60px" }}
          transition={{ duration: 1, ease }}
          className="mt-14 grid overflow-hidden border border-white/10 lg:grid-cols-[380px_1fr]"
        >
          {/* Selector list */}
          <div className="order-2 border-t border-white/10 bg-charcoal lg:order-1 lg:border-r lg:border-t-0">
            {SERVICES.map((s) => {
              const isActive = s.id === active.id;
              return (
                <button
                  key={s.id}
                  onClick={() => setActive(s)}
                  className={`group flex w-full items-center gap-4 border-b border-white/8 px-6 py-5 text-left transition-all duration-300 ${
                    isActive ? "bg-midnight pl-8" : "hover:bg-white/5"
                  }`}
                >
                  <span className={`font-display text-xs font-black ${isActive ? "text-gold" : "text-silver/40"}`}>{s.num}</span>
                  <span className={`flex-1 font-display text-[13px] font-bold leading-snug tracking-wide transition ${isActive ? "text-white" : "text-silver/70 group-hover:text-white"}`}>
                    {s.title}
                  </span>
                  <span className={`h-2 w-2 rotate-45 transition ${isActive ? "bg-gold" : "bg-white/20 group-hover:bg-gold/60"}`} />
                </button>
              );
            })}
          </div>

          {/* Stage */}
          <div className="relative order-1 min-h-[420px] lg:order-2 lg:min-h-[520px]">
            <AnimatePresence mode="wait">
              <motion.div
                key={active.id}
                initial={{ opacity: 0, scale: 1.06 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.7, ease }}
                className="absolute inset-0"
              >
                <img src={active.img} alt={active.title} className="h-full w-full object-cover" />
                <div className="absolute inset-0 bg-gradient-to-t from-midnight via-midnight/35 to-transparent" />
                <div className="absolute inset-x-0 bottom-0 p-7 md:p-10">
                  <div className="flex items-center gap-3">
                    <span className="flex h-11 w-11 items-center justify-center bg-gold text-midnight">
                      <ActiveIcon className="h-5 w-5" />
                    </span>
                    <span className="text-[10px] font-bold tracking-[0.35em] text-gold">CAPABILITY {active.num} / 06</span>
                  </div>
                  <h3 className="mt-4 max-w-xl font-display text-2xl font-extrabold leading-tight text-white md:text-4xl">
                    {active.title}
                  </h3>
                  <p className="mt-3 max-w-xl text-[14px] font-light leading-relaxed text-silver">{active.desc}</p>
                  <a href="#contact" className="mt-6 inline-flex items-center gap-2 text-[11px] font-extrabold tracking-[0.22em] text-gold hover:gap-3.5 transition-all">
                    EXPLORE SERVICE <ArrowUpRight className="h-4 w-4" />
                  </a>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>
        </motion.div>

        {/* Tilt cards grid */}
        <div className="mt-16 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {SERVICES.map((s, i) => (
            <TiltCard key={s.id} service={s} index={i} />
          ))}
        </div>
      </div>
    </section>
  );
}
