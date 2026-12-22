import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import About, { Marquee } from "./components/About";
import Services from "./components/Services";
import Projects from "./components/Projects";
import { Why, Expertise } from "./components/WhyExpertise";
import { Contact, Footer } from "./components/ContactFooter";

function Loader() {
  return (
    <motion.div
      exit={{ opacity: 0, y: -30 }}
      transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
      className="fixed inset-0 z-[100] flex flex-col items-center justify-center bg-midnight"
    >
      <motion.div
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
        className="flex flex-col items-center"
      >
        <div className="relative flex h-20 w-20 items-center justify-center">
          <motion.div
            initial={{ rotate: 45, opacity: 0 }}
            animate={{ rotate: 45, opacity: 1 }}
            transition={{ duration: 0.8 }}
            className="absolute inset-0 border border-gold/70"
          />
          <motion.div
            initial={{ rotate: 45, opacity: 0 }}
            animate={{ rotate: 45, opacity: 1 }}
            transition={{ duration: 0.8, delay: 0.15 }}
            className="absolute inset-2 border border-white/20"
          />
          <span className="font-display text-3xl font-black text-white">A</span>
        </div>
        <p className="mt-7 font-display text-sm font-extrabold tracking-[0.45em] text-white">
          APEX <span className="text-gold">GROUP</span> &amp; CO
        </p>
        <p className="mt-2 text-[9px] tracking-[0.4em] text-silver/60">BUILDING THE FUTURE</p>
        <div className="mt-8 h-px w-48 overflow-hidden bg-white/15">
          <motion.div
            initial={{ x: "-100%" }}
            animate={{ x: "100%" }}
            transition={{ duration: 1.1, repeat: Infinity, ease: "easeInOut" }}
            className="h-full w-1/2 bg-gold"
          />
        </div>
      </motion.div>
    </motion.div>
  );
}

export default function App() {
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const t = setTimeout(() => setLoading(false), 1400);
    return () => clearTimeout(t);
  }, []);

  useEffect(() => {
    document.body.style.overflow = loading ? "hidden" : "";
    return () => { document.body.style.overflow = ""; };
  }, [loading]);

  return (
    <div className="min-h-screen bg-midnight font-body text-arch antialiased">
      <AnimatePresence>{loading && <Loader />}</AnimatePresence>

      <Navbar />
      <main>
        <Hero />
        <Marquee />
        <About />
        <Services />
        <Projects />
        <Why />
        <Expertise />
        <Contact />
      </main>
      <Footer />
    </div>
  );
}
