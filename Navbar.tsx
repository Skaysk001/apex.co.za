import { useEffect, useState } from "react";
import { motion, AnimatePresence, useScroll, useSpring } from "framer-motion";
import { Menu, X, ArrowUpRight } from "lucide-react";

const links = [
  { label: "Home", href: "#home" },
  { label: "About Us", href: "#about" },
  { label: "Our Services", href: "#services" },
  { label: "Projects", href: "#projects" },
  { label: "Our Expertise", href: "#expertise" },
  { label: "Contact", href: "#contact" },
];

export function Logo({ light = true }: { light?: boolean }) {
  return (
    <a href="#home" className="flex items-center gap-3 group shrink-0">
      <div className="relative flex h-11 w-11 items-center justify-center">
        <div className="absolute inset-0 border border-gold/60 rotate-45 group-hover:rotate-[135deg] transition-transform duration-700" />
        <div className="absolute inset-[5px] border border-white/15 rotate-45" />
        <span className={`font-display text-[17px] font-black tracking-tighter ${light ? "text-white" : "text-midnight"}`}>A</span>
        <span className="absolute -bottom-0.5 -right-0.5 h-2 w-2 bg-gold" />
      </div>
      <div className="leading-none">
        <p className={`font-display text-[15px] font-extrabold tracking-[0.22em] ${light ? "text-white" : "text-midnight"}`}>
          APEX <span className="text-gold">GROUP</span> <span className="font-light">&amp; CO</span>
        </p>
        <p className={`mt-1.5 text-[8px] font-medium tracking-[0.42em] ${light ? "text-silver/70" : "text-midnight/50"}`}>
          CONSTRUCTION — ENGINEERING
        </p>
      </div>
    </a>
  );
}

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, { stiffness: 120, damping: 28, mass: 0.4 });

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 50);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <>
      <motion.header
        initial={{ y: -80, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.9, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
        className={`fixed inset-x-0 top-0 z-50 transition-all duration-500 ${
          scrolled ? "bg-midnight/92 backdrop-blur-xl border-b border-white/10 shadow-[0_20px_60px_rgba(0,0,0,0.5)]" : "bg-transparent border-b border-white/0"
        }`}
      >
        <div className="mx-auto flex max-w-[1500px] items-center justify-between px-5 py-4 md:px-10 lg:px-14">
          <Logo />

          <nav className="hidden items-center gap-7 lg:flex xl:gap-9">
            {links.map((l) => (
              <a
                key={l.label}
                href={l.href}
                className="link-underline text-[11px] font-semibold tracking-[0.22em] text-white/80 transition hover:text-white"
              >
                {l.label.toUpperCase()}
              </a>
            ))}
          </nav>

          <div className="flex items-center gap-3">
            <a
              href="#contact"
              className="btn-shine group hidden items-center gap-2 bg-gold px-5 py-3 text-[11px] font-extrabold tracking-[0.18em] text-midnight transition hover:bg-gold-light sm:flex"
            >
              LET'S BUILD TOGETHER
              <ArrowUpRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </a>
            <button
              onClick={() => setOpen(true)}
              aria-label="Open menu"
              className="flex h-11 w-11 items-center justify-center border border-white/20 text-white lg:hidden"
            >
              <Menu className="h-5 w-5" />
            </button>
          </div>
        </div>
        <motion.div style={{ scaleX }} className="h-[2px] origin-left bg-gradient-to-r from-gold via-gold-light to-transparent" />
      </motion.header>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.35 }}
            className="fixed inset-0 z-[60] flex flex-col bg-midnight/[0.98] backdrop-blur-2xl lg:hidden"
          >
            <div className="flex items-center justify-between px-5 py-4">
              <Logo />
              <button onClick={() => setOpen(false)} aria-label="Close menu" className="flex h-11 w-11 items-center justify-center border border-white/20 text-white">
                <X className="h-5 w-5" />
              </button>
            </div>
            <nav className="flex flex-1 flex-col justify-center gap-2 px-8">
              {links.map((l, i) => (
                <motion.a
                  key={l.label}
                  href={l.href}
                  onClick={() => setOpen(false)}
                  initial={{ opacity: 0, x: -24 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.08 * i, duration: 0.5 }}
                  className="group flex items-baseline gap-4 border-b border-white/10 py-4"
                >
                  <span className="font-serif-display text-lg italic text-gold">0{i + 1}</span>
                  <span className="font-display text-2xl font-extrabold tracking-wide text-white group-hover:text-gold transition">{l.label}</span>
                </motion.a>
              ))}
              <motion.a
                href="#contact"
                onClick={() => setOpen(false)}
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.55 }}
                className="mt-8 flex items-center justify-center gap-2 bg-gold py-4 text-[12px] font-extrabold tracking-[0.2em] text-midnight"
              >
                LET'S BUILD TOGETHER <ArrowUpRight className="h-4 w-4" />
              </motion.a>
            </nav>
            <p className="px-8 pb-8 text-[10px] tracking-[0.3em] text-silver/50">APEX GROUP &amp; CO — BUILDING THE FUTURE</p>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
