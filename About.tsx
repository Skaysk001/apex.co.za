import { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import { ArrowRight, Check } from "lucide-react";

const ABOUT_IMG =
  "https://images.pexels.com/photos/10176177/pexels-photo-10176177.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=627&w=1200";
const ABOUT_IMG_SMALL =
  "https://images.pexels.com/photos/8961146/pexels-photo-8961146.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=627&w=1200";

const ease = [0.22, 1, 0.36, 1] as const;

export function Marquee() {
  const items = [
    "CONSTRUCTION & BUILDING DEVELOPMENT",
    "CIVIL ENGINEERING",
    "STRUCTURAL ENGINEERING",
    "PROJECT MANAGEMENT",
    "INFRASTRUCTURE DEVELOPMENT",
    "DESIGN & ENGINEERING SOLUTIONS",
  ];
  const row = [...items, ...items];
  return (
    <div className="relative overflow-hidden border-y border-gold/25 bg-charcoal py-4">
      <div className="animate-marquee flex w-max items-center gap-10 pr-10">
        {row.map((t, i) => (
          <span key={i} className="flex items-center gap-10 whitespace-nowrap">
            <span className="font-display text-[12px] font-extrabold tracking-[0.3em] text-white/85">{t}</span>
            <span className="h-1.5 w-1.5 rotate-45 bg-gold" />
          </span>
        ))}
      </div>
    </div>
  );
}

export function Eyebrow({ children, dark = false }: { children: React.ReactNode; dark?: boolean }) {
  return (
    <div className="flex items-center gap-4">
      <span className="h-px w-10 bg-gold" />
      <span className={`text-[10px] font-bold tracking-[0.4em] ${dark ? "text-midnight/60" : "text-gold"}`}>{children}</span>
    </div>
  );
}

export default function About() {
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const imgY = useTransform(scrollYProgress, [0, 1], [50, -50]);
  const imgScale = useTransform(scrollYProgress, [0, 1], [1.15, 1]);

  return (
    <section id="about" ref={ref} className="noise relative overflow-hidden bg-arch text-midnight">
      <div className="blueprint-grid-dark pointer-events-none absolute inset-0" />
      <span className="text-stroke-dark pointer-events-none absolute -right-6 top-8 select-none font-display text-[22vw] font-black leading-none opacity-60">
        APEX
      </span>

      <div className="relative mx-auto grid max-w-[1500px] gap-14 px-5 py-24 md:px-10 lg:grid-cols-2 lg:gap-20 lg:px-14 lg:py-32">
        {/* Image side */}
        <motion.div
          initial={{ opacity: 0, x: -40 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 1, ease }}
          className="relative"
        >
          <div className="relative overflow-hidden">
            <motion.div style={{ y: imgY }} className="absolute inset-0">
              <motion.img
                style={{ scale: imgScale }}
                src={ABOUT_IMG}
                alt="Tower crane beside a modern skyscraper"
                className="h-full w-full object-cover"
              />
            </motion.div>
            <div className="relative h-[420px] md:h-[540px]" />
            <div className="absolute inset-0 bg-gradient-to-t from-midnight/35 via-transparent to-transparent" />
            <span className="absolute left-5 top-5 bg-midnight/80 px-3 py-1.5 text-[9px] font-bold tracking-[0.28em] text-gold backdrop-blur">
              ON SITE — URBAN DEVELOPMENT
            </span>
          </div>

          {/* Floating small image */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.9, delay: 0.25, ease }}
            className="absolute -bottom-8 -right-2 hidden w-56 border-[6px] border-arch shadow-2xl sm:block md:-right-8 md:w-64"
          >
            <img src={ABOUT_IMG_SMALL} alt="Engineers reviewing blueprints on site" className="h-40 w-full object-cover md:h-44" />
          </motion.div>

          {/* Gold frame */}
          <div className="pointer-events-none absolute -left-4 -top-4 -z-10 h-full w-full border border-gold/50" />

          {/* Glass badge */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.4, ease }}
            className="glass-dark absolute bottom-6 left-6 max-w-[240px] p-5"
          >
            <p className="font-serif-display text-2xl italic leading-tight text-white">“Every great structure begins with a bold vision.”</p>
            <p className="mt-2 text-[9px] font-bold tracking-[0.3em] text-gold">THE APEX PHILOSOPHY</p>
          </motion.div>
        </motion.div>

        {/* Copy side */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 1, delay: 0.15, ease }}
          className="flex flex-col justify-center pt-6 lg:pt-0"
        >
          <Eyebrow dark>ABOUT US — WHO WE ARE</Eyebrow>
          <h2 className="mt-6 font-display text-[clamp(2.2rem,4.5vw,4rem)] font-black uppercase leading-[0.95] tracking-tight">
            Engineering{" "}
            <span className="font-serif-display font-medium normal-case italic tracking-normal text-gold">Possibility.</span>
            <br />
            Building <span className="text-stroke-dark">Legacy.</span>
          </h2>

          <p className="mt-7 max-w-xl text-[15px] font-light leading-relaxed text-midnight/70">
            At Apex Group &amp; Co, we believe every great structure begins with a bold vision.
            Through strategic planning, engineering expertise, and quality-driven construction,
            we deliver solutions designed to stand the test of time.
          </p>
          <p className="mt-4 max-w-xl text-[15px] font-light leading-relaxed text-midnight/70">
            Our commitment is to build more than structures. We build lasting value, stronger
            communities, and the foundations of tomorrow.
          </p>

          <ul className="mt-8 space-y-3.5">
            {["Strategic planning & feasibility", "Engineering expertise at every stage", "Quality-driven construction, without compromise"].map((t) => (
              <li key={t} className="flex items-center gap-3 text-[13px] font-semibold tracking-wide text-midnight/85">
                <span className="flex h-6 w-6 items-center justify-center bg-midnight text-gold">
                  <Check className="h-3.5 w-3.5" />
                </span>
                {t}
              </li>
            ))}
          </ul>

          <div className="mt-10 flex flex-wrap items-center gap-5">
            <a
              href="#expertise"
              className="btn-shine group flex items-center gap-3 bg-midnight px-7 py-4 text-[12px] font-extrabold tracking-[0.18em] text-white transition hover:bg-charcoal"
            >
              DISCOVER OUR STORY
              <ArrowRight className="h-4 w-4 text-gold transition-transform group-hover:translate-x-1" />
            </a>
            <span className="font-serif-display text-xl italic text-midnight/50">— The Apex Standard</span>
          </div>

          <div className="mt-12 grid grid-cols-3 divide-x divide-midnight/10 border-y border-midnight/10">
            {[
              { n: "01", t: "Vision" },
              { n: "02", t: "Engineering" },
              { n: "03", t: "Delivery" },
            ].map((s) => (
              <div key={s.n} className="px-5 py-5 first:pl-0">
                <p className="font-display text-2xl font-black text-midnight">{s.n}</p>
                <p className="mt-1 text-[10px] font-bold tracking-[0.25em] text-midnight/50">{s.t.toUpperCase()}</p>
              </div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
