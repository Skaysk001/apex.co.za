import { useRef } from "react";
import { motion, useScroll, useTransform, useMotionValue, useSpring } from "framer-motion";
import { ArrowRight, ArrowUpRight, ChevronDown, Building2, Compass } from "lucide-react";

const HERO_IMG =
  "https://images.pexels.com/photos/29791462/pexels-photo-29791462.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=1200&w=2000";
const HERO_IMG_2 =
  "https://images.pexels.com/photos/13798918/pexels-photo-13798918.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=627&w=1200";

const ease = [0.22, 1, 0.36, 1] as const;

function WordReveal({ text, delay = 0, className = "" }: { text: string; delay?: number; className?: string }) {
  return (
    <span className={`inline-block overflow-hidden pb-1 align-bottom ${className}`}>
      <motion.span
        initial={{ y: "110%" }}
        animate={{ y: 0 }}
        transition={{ duration: 1, delay, ease }}
        className="inline-block"
      >
        {text}
      </motion.span>
    </span>
  );
}

export default function Hero() {
  const ref = useRef<HTMLElement>(null);
  const mx = useMotionValue(0);
  const my = useMotionValue(0);
  const sx = useSpring(mx, { stiffness: 60, damping: 20 });
  const sy = useSpring(my, { stiffness: 60, damping: 20 });

  const bgX = useTransform(sx, [-0.5, 0.5], [-18, 18]);
  const bgY = useTransform(sy, [-0.5, 0.5], [-10, 10]);
  const fgX = useTransform(sx, [-0.5, 0.5], [22, -22]);
  const fgY = useTransform(sy, [-0.5, 0.5], [12, -12]);
  const textX = useTransform(sx, [-0.5, 0.5], [8, -8]);

  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });
  const scrollY = useTransform(scrollYProgress, [0, 1], [0, 140]);
  const scrollOpacity = useTransform(scrollYProgress, [0, 0.75], [1, 0]);
  const scrollScale = useTransform(scrollYProgress, [0, 1], [1, 1.12]);

  const onMouse = (e: React.MouseEvent) => {
    const r = ref.current?.getBoundingClientRect();
    if (!r) return;
    mx.set((e.clientX - r.left) / r.width - 0.5);
    my.set((e.clientY - r.top) / r.height - 0.5);
  };

  return (
    <section
      id="home"
      ref={ref}
      onMouseMove={onMouse}
      onMouseLeave={() => { mx.set(0); my.set(0); }}
      className="noise relative flex min-h-[100svh] flex-col overflow-hidden bg-midnight"
    >
      {/* --- Cinematic background layers --- */}
      <motion.div style={{ scale: scrollScale }} className="absolute inset-0">
        <motion.div style={{ x: bgX, y: bgY }} className="absolute -inset-8">
          <img src={HERO_IMG} alt="Futuristic glass skyscraper skyline at dusk" className="h-full w-full object-cover" />
        </motion.div>
      </motion.div>

      {/* Sunrise / sunset volumetric glow */}
      <div className="absolute inset-0 bg-gradient-to-b from-midnight/80 via-midnight/25 to-midnight" />
      <div className="absolute inset-0 bg-gradient-to-r from-midnight/85 via-midnight/30 to-transparent" />
      <div className="pointer-events-none absolute bottom-0 left-1/2 h-[55vh] w-[120%] -translate-x-1/2 bg-[radial-gradient(ellipse_at_center,rgba(198,166,107,0.28),transparent_62%)] blur-2xl" />
      <div className="pointer-events-none absolute right-[8%] top-[18%] h-72 w-72 rounded-full bg-gold/15 blur-[100px]" />

      {/* Blueprint grid */}
      <div className="blueprint-grid pointer-events-none absolute inset-0 opacity-60" />

      {/* Fog */}
      <div className="animate-fog pointer-events-none absolute bottom-[8%] left-0 h-56 w-[70%] bg-[radial-gradient(ellipse_at_center,rgba(245,245,242,0.14),transparent_65%)] blur-2xl" />
      <div className="animate-fog-2 pointer-events-none absolute bottom-[22%] right-0 h-64 w-[60%] bg-[radial-gradient(ellipse_at_center,rgba(191,197,204,0.12),transparent_65%)] blur-3xl" />

      {/* Foreground parallax card — reflective glass tower */}
      <motion.div style={{ x: fgX, y: fgY }} className="pointer-events-none absolute right-[4%] top-[16%] z-[2] hidden xl:block">
        <motion.div
          initial={{ opacity: 0, y: 40, rotateY: -12 }}
          animate={{ opacity: 1, y: 0, rotateY: 0 }}
          transition={{ duration: 1.4, delay: 0.9, ease }}
          className="preserve-3d relative w-[300px]"
        >
          <div className="relative overflow-hidden border border-white/20 shadow-[0_40px_120px_rgba(0,0,0,0.6)]">
            <img src={HERO_IMG_2} alt="Reflective glass tower at sunset" className="h-[380px] w-full object-cover" />
            <div className="absolute inset-0 bg-gradient-to-t from-midnight/80 via-transparent to-white/10" />
            <div className="absolute inset-x-0 top-0 h-1/2 bg-gradient-to-b from-white/15 to-transparent" />
            <div className="absolute bottom-0 left-0 right-0 p-5">
              <p className="text-[9px] font-bold tracking-[0.35em] text-gold">APEX TOWER — 01</p>
              <p className="mt-1 font-display text-lg font-extrabold tracking-wide text-white">GLASS &amp; LIGHT</p>
              <p className="mt-1 text-[11px] text-silver/80">Concept render · Commercial high-rise</p>
            </div>
            <span className="absolute right-4 top-4 border border-gold/70 bg-midnight/60 px-2 py-1 text-[8px] font-bold tracking-[0.25em] text-gold backdrop-blur">CONCEPT RENDER</span>
          </div>
          <div className="absolute -bottom-4 -left-4 -z-10 h-full w-full border border-gold/30" />
        </motion.div>
      </motion.div>

      {/* HUD corners */}
      <div className="pointer-events-none absolute left-5 top-24 z-[3] hidden flex-col gap-2 md:flex lg:left-10">
        <span className="flex items-center gap-2 text-[9px] font-semibold tracking-[0.3em] text-silver/60">
          <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-gold" /> LIVE — ARCHITECTURAL FILM
        </span>
        <span className="text-[9px] tracking-[0.3em] text-silver/40">51.5074° N / 0.1278° W</span>
      </div>
      <div className="pointer-events-none absolute right-5 top-24 z-[3] hidden text-right md:flex lg:right-10 flex-col gap-2">
        <span className="text-[9px] font-semibold tracking-[0.3em] text-silver/60">SUNRISE — VOLUMETRIC LIGHT</span>
        <span className="text-[9px] tracking-[0.3em] text-silver/40">CAM 01 · DRONE ORBIT</span>
      </div>

      {/* --- Content --- */}
      <motion.div
        style={{ x: textX, y: scrollY, opacity: scrollOpacity }}
        className="relative z-10 mx-auto flex w-full max-w-[1500px] flex-1 flex-col justify-center px-5 pb-36 pt-36 md:px-10 lg:px-14"
      >
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, delay: 0.35, ease }}
          className="flex items-center gap-4"
        >
          <span className="h-px w-12 bg-gold" />
          <span className="text-[10px] font-bold tracking-[0.42em] text-gold md:text-[11px]">
            CONSTRUCTION — ENGINEERING — INFRASTRUCTURE
          </span>
        </motion.div>

        <h1 className="mt-7 font-display font-black uppercase leading-[0.92] tracking-[-0.02em] text-white">
          <span className="block text-[clamp(2.6rem,7.5vw,6.8rem)]">
            <WordReveal text="Building" delay={0.45} /> <WordReveal text="The" delay={0.55} />{" "}
            <span className="font-serif-display font-medium normal-case italic tracking-normal text-gold">
              <WordReveal text="Future." delay={0.65} />
            </span>
          </span>
          <span className="mt-1 block text-[clamp(2.6rem,7.5vw,6.8rem)]">
            <WordReveal text="Engineering" delay={0.75} />
          </span>
          <span className="block text-[clamp(2.6rem,7.5vw,6.8rem)]">
            <WordReveal text="Excellence." delay={0.85} />
          </span>
        </h1>

        <motion.p
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, delay: 1.05, ease }}
          className="mt-7 max-w-xl text-[15px] font-light leading-relaxed text-silver md:text-base"
        >
          Transforming ambitious visions into extraordinary structures through innovative
          construction, precision engineering, and uncompromising quality.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, delay: 1.2, ease }}
          className="mt-10 flex flex-wrap items-center gap-4"
        >
          <a
            href="#services"
            className="btn-shine group flex items-center gap-3 bg-gold px-7 py-4 text-[12px] font-extrabold tracking-[0.18em] text-midnight transition hover:bg-gold-light"
          >
            EXPLORE OUR CAPABILITIES
            <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
          </a>
          <a
            href="#contact"
            className="glass group flex items-center gap-3 px-7 py-4 text-[12px] font-extrabold tracking-[0.18em] text-white transition hover:border-gold/60 hover:text-gold"
          >
            DISCUSS A PROJECT
            <ArrowUpRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
          </a>
        </motion.div>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1, delay: 1.45 }}
          className="mt-12 flex flex-wrap gap-x-10 gap-y-4"
        >
          {[
            { icon: Building2, label: "High-Rise & Commercial" },
            { icon: Compass, label: "Design-Led Delivery" },
          ].map(({ icon: Icon, label }) => (
            <span key={label} className="flex items-center gap-2.5 text-[11px] font-semibold tracking-[0.2em] text-white/70">
              <Icon className="h-4 w-4 text-gold" /> {label.toUpperCase()}
            </span>
          ))}
        </motion.div>
      </motion.div>

      {/* Bottom bar */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 1, delay: 1.6 }}
        className="relative z-10 border-t border-white/10 bg-midnight/40 backdrop-blur-md"
      >
        <div className="mx-auto flex max-w-[1500px] items-center justify-between px-5 py-4 md:px-10 lg:px-14">
          <div className="flex items-center gap-3">
            <div className="flex h-9 w-9 flex-col items-center justify-center gap-1.5 border border-white/25">
              <span className="animate-scroll-dot h-1.5 w-1.5 rounded-full bg-gold" />
            </div>
            <span className="text-[10px] font-bold tracking-[0.32em] text-white/80">SCROLL TO EXPLORE</span>
            <ChevronDown className="h-4 w-4 animate-bounce text-gold" />
          </div>
          <p className="hidden text-[10px] tracking-[0.3em] text-silver/50 md:block">
            EST. MMXXIV — LONDON · DUBAI · SINGAPORE
          </p>
          <p className="text-[10px] tracking-[0.3em] text-silver/50">APEX GROUP &amp; CO</p>
        </div>
      </motion.div>

      {/* Vertical side text */}
      <div className="pointer-events-none absolute left-4 top-1/2 z-[3] hidden -translate-y-1/2 -rotate-90 xl:block">
        <span className="text-[9px] font-semibold tracking-[0.5em] text-white/35">PRECISION — PURPOSE — LEGACY</span>
      </div>
    </section>
  );
}
