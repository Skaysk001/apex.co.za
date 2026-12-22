import { useRef } from "react";
import { motion, useScroll, useTransform, useSpring } from "framer-motion";
import { ArrowRight, ArrowUpRight, MapPin } from "lucide-react";
import { Eyebrow } from "./About";

const ease = [0.22, 1, 0.36, 1] as const;

const PROJECTS = [
  {
    title: "APEX TOWER",
    category: "Commercial Skyscraper",
    location: "Financial District",
    img: "https://images.pexels.com/photos/13798918/pexels-photo-13798918.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=627&w=1200",
    desc: "A reflective glass high-rise engineered for light, efficiency and presence on the skyline.",
  },
  {
    title: "MERIDIAN COMMERCE HUB",
    category: "Commercial Development",
    location: "City Centre",
    img: "https://images.pexels.com/photos/11478169/pexels-photo-11478169.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=627&w=1200",
    desc: "Integrated office and retail architecture designed around movement, daylight and flow.",
  },
  {
    title: "NORTHLINE INDUSTRIAL PARK",
    category: "Industrial Facility",
    location: "Logistics Corridor",
    img: "https://images.pexels.com/photos/20019216/pexels-photo-20019216.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=627&w=1200",
    desc: "Large-span industrial structures delivered with programme certainty and operational precision.",
  },
  {
    title: "THE AURELIA RESIDENCES",
    category: "Contemporary Residential",
    location: "Waterfront District",
    img: "https://images.pexels.com/photos/20602216/pexels-photo-20602216.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=627&w=1200",
    desc: "Residential towers composed for sunset, privacy and a new standard of urban living.",
  },
  {
    title: "HARBOUR LINK BRIDGE",
    category: "Infrastructure & Civil",
    location: "Harbour Crossing",
    img: "https://images.pexels.com/photos/28855196/pexels-photo-28855196.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=627&w=1200",
    desc: "A steel-arch crossing engineered as both critical infrastructure and civic landmark.",
  },
  {
    title: "SKYLINE DISTRICT",
    category: "Mixed-Use Development",
    location: "Future Quarter",
    img: "https://images.pexels.com/photos/29791462/pexels-photo-29791462.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=627&w=1200",
    desc: "A next-generation mixed-use quarter — towers, streets and public realm conceived as one system.",
  },
];

function ProjectCard({ p, i }: { p: (typeof PROJECTS)[number]; i: number }) {
  return (
    <article className="group relative w-[82vw] shrink-0 overflow-hidden border border-white/10 bg-charcoal sm:w-[520px] lg:w-[580px]">
      <div className="relative h-[380px] overflow-hidden md:h-[440px]">
        <img
          src={p.img}
          alt={p.title}
          className="h-full w-full object-cover transition-transform duration-[1.4s] ease-out group-hover:scale-110"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-midnight via-midnight/25 to-transparent" />
        <div className="absolute inset-0 bg-gradient-to-r from-midnight/40 to-transparent opacity-60" />
        <span className="absolute left-5 top-5 border border-gold/70 bg-midnight/70 px-3 py-1.5 text-[8px] font-bold tracking-[0.28em] text-gold backdrop-blur">
          CONCEPT RENDER
        </span>
        <span className="absolute right-5 top-5 font-display text-sm font-black text-white/60">
          {String(i + 1).padStart(2, "0")} — {String(PROJECTS.length).padStart(2, "0")}
        </span>
        <div className="absolute inset-x-0 bottom-0 p-6 md:p-8">
          <p className="flex items-center gap-2 text-[10px] font-bold tracking-[0.3em] text-gold">
            <MapPin className="h-3.5 w-3.5" /> {p.location.toUpperCase()}
          </p>
          <h3 className="mt-2 font-display text-2xl font-extrabold tracking-wide text-white md:text-3xl">{p.title}</h3>
          <p className="mt-1 text-[11px] font-semibold tracking-[0.22em] text-silver/80">{p.category.toUpperCase()}</p>
        </div>
      </div>
      <div className="flex items-center justify-between gap-4 p-6 md:p-7">
        <p className="max-w-[340px] text-[13px] font-light leading-relaxed text-silver/85">{p.desc}</p>
        <a
          href="#contact"
          className="flex shrink-0 items-center gap-2 border border-white/20 px-4 py-3 text-[10px] font-extrabold tracking-[0.2em] text-white transition group-hover:border-gold group-hover:bg-gold group-hover:text-midnight"
        >
          VIEW PROJECT <ArrowUpRight className="h-4 w-4" />
        </a>
      </div>
      <span className="absolute bottom-0 left-0 h-[3px] w-0 bg-gold transition-all duration-700 group-hover:w-full" />
    </article>
  );
}

export default function Projects() {
  const sectionRef = useRef<HTMLElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);

  const { scrollYProgress } = useScroll({ target: sectionRef });
  const rawX = useTransform(scrollYProgress, [0, 1], ["1%", "-72%"]);
  const x = useSpring(rawX, { stiffness: 90, damping: 26, mass: 0.5 });
  const progress = useSpring(scrollYProgress, { stiffness: 120, damping: 30 });

  return (
    <section id="projects" ref={sectionRef} className="relative bg-charcoal">
      <div className="relative h-[340vh]">
        <div className="sticky top-0 flex h-screen flex-col justify-center overflow-hidden bg-midnight">
          <div className="blueprint-grid pointer-events-none absolute inset-0 opacity-40" />
          <div className="pointer-events-none absolute left-0 top-0 h-72 w-72 bg-gold/10 blur-[110px]" />

          <div className="relative mx-auto w-full max-w-[1500px] px-5 md:px-10 lg:px-14">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.9, ease }}
              className="flex flex-col gap-5 md:flex-row md:items-end md:justify-between"
            >
              <div>
                <Eyebrow>FEATURED PROJECTS — PORTFOLIO</Eyebrow>
                <h2 className="mt-5 font-display text-[clamp(2.2rem,4.5vw,4rem)] font-black uppercase leading-[0.95] tracking-tight text-white">
                  A Vision Made{" "}
                  <span className="font-serif-display font-medium normal-case italic tracking-normal text-gold">Concrete.</span>
                </h2>
              </div>
              <div className="flex items-center gap-4">
                <p className="hidden max-w-xs text-[13px] font-light leading-relaxed text-silver/80 md:block">
                  Keep scrolling — the portfolio moves sideways, like a camera tracking through the city.
                </p>
                <span className="flex items-center gap-2 text-[10px] font-bold tracking-[0.3em] text-gold">
                  SCROLL <ArrowRight className="h-4 w-4 animate-pulse" />
                </span>
              </div>
            </motion.div>
          </div>

          <motion.div ref={trackRef} style={{ x }} className="relative mt-10 flex gap-6 px-5 md:px-10 lg:px-14">
            {PROJECTS.map((p, i) => (
              <ProjectCard key={p.title} p={p} i={i} />
            ))}

            {/* End card */}
            <div className="flex w-[70vw] shrink-0 flex-col items-start justify-center border border-gold/30 bg-midnight p-8 sm:w-[420px]">
              <p className="font-serif-display text-3xl italic leading-tight text-white">
                “Your vision, engineered into reality.”
              </p>
              <p className="mt-4 text-[13px] font-light leading-relaxed text-silver/85">
                Every project above is a concept render shown for demonstration. Share your
                brief and our team will shape the first sketch of yours.
              </p>
              <a
                href="#contact"
                className="btn-shine mt-7 flex items-center gap-3 bg-gold px-6 py-4 text-[11px] font-extrabold tracking-[0.18em] text-midnight hover:bg-gold-light"
              >
                START YOUR PROJECT <ArrowUpRight className="h-4 w-4" />
              </a>
              <p className="mt-6 text-[9px] tracking-[0.25em] text-silver/40">
                CONCEPT RENDERS — FOR DEMONSTRATION ONLY
              </p>
            </div>
          </motion.div>

          {/* Progress */}
          <div className="relative mx-auto mt-10 w-full max-w-[1500px] px-5 md:px-10 lg:px-14">
            <div className="h-px w-full bg-white/15">
              <motion.div style={{ scaleX: progress }} className="h-px origin-left bg-gold" />
            </div>
            <div className="mt-3 flex justify-between text-[9px] font-bold tracking-[0.3em] text-silver/50">
              <span>01 — APEX TOWER</span>
              <span>06 — SKYLINE DISTRICT</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
