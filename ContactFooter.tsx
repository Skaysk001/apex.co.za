import { useState } from "react";
import { motion } from "framer-motion";
import { ArrowUpRight, CheckCircle2, Globe, AtSign, Share2, Mail, Phone, MapPin } from "lucide-react";
import { Logo } from "./Navbar";
import { Eyebrow } from "./About";

const ease = [0.22, 1, 0.36, 1] as const;

const CONTACT_IMG =
  "https://images.pexels.com/photos/20602216/pexels-photo-20602216.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=627&w=1200";

export function Contact() {
  const [sent, setSent] = useState(false);
  const [form, setForm] = useState({ name: "", email: "", type: "Commercial Development", message: "" });

  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    setSent(true);
  };

  const field =
    "w-full border border-white/20 bg-midnight/60 px-4 py-3.5 text-[14px] text-white placeholder:text-silver/40 backdrop-blur transition";

  return (
    <section id="contact" className="noise relative overflow-hidden bg-midnight">
      <div className="absolute inset-0">
        <img src={CONTACT_IMG} alt="Modern towers at sunset" className="h-full w-full object-cover opacity-35" />
        <div className="absolute inset-0 bg-gradient-to-b from-midnight via-midnight/70 to-midnight" />
        <div className="absolute inset-0 bg-gradient-to-r from-midnight/90 via-transparent to-midnight/60" />
      </div>

      <div className="relative mx-auto grid max-w-[1500px] gap-14 px-5 py-24 md:px-10 lg:grid-cols-2 lg:gap-20 lg:px-14 lg:py-32">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 1, ease }}
        >
          <Eyebrow>CONTACT — DISCUSS A PROJECT</Eyebrow>
          <h2 className="mt-6 font-display text-[clamp(2.4rem,5vw,4.4rem)] font-black uppercase leading-[0.95] tracking-tight text-white">
            Let's Build{" "}
            <span className="font-serif-display font-medium normal-case italic tracking-normal text-gold">Together.</span>
          </h2>
          <p className="mt-6 max-w-md text-[15px] font-light leading-relaxed text-silver/90">
            Tell us about your site, your ambition, or the structure you imagine on the skyline.
            Our engineering team responds personally — no portals, no ticket queues.
          </p>

          <ul className="mt-10 space-y-5">
            {[
              { icon: Mail, label: "ENQUIRIES", value: "hello@apexgroupandco.com" },
              { icon: Phone, label: "TELEPHONE", value: "+44 (0)20 7946 0000" },
              { icon: MapPin, label: "HEAD OFFICE", value: "London, United Kingdom" },
            ].map(({ icon: Icon, label, value }) => (
              <li key={label} className="flex items-center gap-5">
                <span className="flex h-12 w-12 items-center justify-center border border-gold/40 bg-midnight/60 text-gold backdrop-blur">
                  <Icon className="h-5 w-5" />
                </span>
                <span>
                  <span className="block text-[9px] font-bold tracking-[0.35em] text-silver/60">{label}</span>
                  <span className="mt-0.5 block text-[15px] font-medium text-white">{value}</span>
                </span>
              </li>
            ))}
          </ul>

          <div className="mt-10 flex gap-3">
            {[Globe, AtSign, Share2].map((Icon, i) => (
              <a
                key={i}
                href="#contact"
                aria-label="Social link"
                className="flex h-11 w-11 items-center justify-center border border-white/20 text-white/80 transition hover:border-gold hover:bg-gold hover:text-midnight"
              >
                <Icon className="h-4.5 w-4.5" />
              </a>
            ))}
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 1, delay: 0.15, ease }}
          className="glass-dark relative p-7 md:p-10"
        >
          <span className="absolute -top-px left-0 h-[3px] w-full bg-gradient-to-r from-gold via-gold-light to-transparent" />
          {sent ? (
            <motion.div
              initial={{ opacity: 0, scale: 0.96 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.6, ease }}
              className="flex min-h-[420px] flex-col items-center justify-center text-center"
            >
              <span className="flex h-20 w-20 items-center justify-center rounded-full border border-gold/50 bg-gold/10">
                <CheckCircle2 className="h-10 w-10 text-gold" />
              </span>
              <h3 className="mt-7 font-display text-2xl font-extrabold tracking-wide text-white">ENQUIRY RECEIVED</h3>
              <p className="mt-3 max-w-sm text-[14px] font-light leading-relaxed text-silver/85">
                Thank you, {form.name || "friend"}. Your project brief is with our engineering
                team — expect a personal response shortly.
              </p>
              <button
                onClick={() => { setSent(false); setForm({ name: "", email: "", type: "Commercial Development", message: "" }); }}
                className="mt-8 border border-white/25 px-6 py-3 text-[11px] font-extrabold tracking-[0.2em] text-white transition hover:border-gold hover:text-gold"
              >
                SEND ANOTHER ENQUIRY
              </button>
            </motion.div>
          ) : (
            <form onSubmit={submit} className="space-y-5">
              <div className="grid gap-5 sm:grid-cols-2">
                <div>
                  <label className="mb-2 block text-[10px] font-bold tracking-[0.3em] text-silver/70">FULL NAME *</label>
                  <input required value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} placeholder="Your name" className={field} />
                </div>
                <div>
                  <label className="mb-2 block text-[10px] font-bold tracking-[0.3em] text-silver/70">EMAIL ADDRESS *</label>
                  <input required type="email" value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} placeholder="you@company.com" className={field} />
                </div>
              </div>
              <div>
                <label className="mb-2 block text-[10px] font-bold tracking-[0.3em] text-silver/70">PROJECT TYPE</label>
                <select value={form.type} onChange={(e) => setForm({ ...form, type: e.target.value })} className={`${field} appearance-none`}>
                  {[
                    "Commercial Development",
                    "High-Rise / Skyscraper",
                    "Civil Engineering",
                    "Structural Engineering",
                    "Infrastructure Development",
                    "Design & Engineering Solutions",
                    "Project Management",
                    "Other / Not Sure Yet",
                  ].map((o) => (
                    <option key={o} className="bg-charcoal">{o}</option>
                  ))}
                </select>
              </div>
              <div>
                <label className="mb-2 block text-[10px] font-bold tracking-[0.3em] text-silver/70">PROJECT BRIEF *</label>
                <textarea required rows={5} value={form.message} onChange={(e) => setForm({ ...form, message: e.target.value })} placeholder="Location, scale, timeline — tell us the ambition." className={`${field} resize-none`} />
              </div>
              <button
                type="submit"
                className="btn-shine group flex w-full items-center justify-center gap-3 bg-gold py-4 text-[12px] font-extrabold tracking-[0.2em] text-midnight transition hover:bg-gold-light"
              >
                DISCUSS A PROJECT
                <ArrowUpRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </button>
              <p className="text-center text-[10px] tracking-wide text-silver/45">
                Your details are used only to respond to this enquiry.
              </p>
            </form>
          )}
        </motion.div>
      </div>
    </section>
  );
}

export function Footer() {
  const cols = [
    {
      title: "COMPANY",
      links: ["About Us", "Our Expertise", "Our Services", "Contact"],
      hrefs: ["#about", "#expertise", "#services", "#contact"],
    },
    {
      title: "SERVICES",
      links: ["Construction", "Civil Engineering", "Structural Engineering", "Infrastructure"],
      hrefs: ["#services", "#services", "#services", "#services"],
    },
    {
      title: "EXPLORE",
      links: ["Featured Projects", "Why Apex", "Discuss a Project", "Back to Top"],
      hrefs: ["#projects", "#expertise", "#contact", "#home"],
    },
  ];

  return (
    <footer className="relative border-t border-white/10 bg-midnight">
      <div className="mx-auto max-w-[1500px] px-5 py-16 md:px-10 lg:px-14">
        <div className="grid gap-12 md:grid-cols-[1.4fr_1fr_1fr_1fr]">
          <div>
            <Logo />
            <p className="mt-6 max-w-xs text-[13px] font-light leading-relaxed text-silver/70">
              Construction, engineering and infrastructure development — building the future
              with precision, purpose and uncompromising quality.
            </p>
            <p className="mt-6 font-serif-display text-xl italic text-gold">Building the Future. Engineering Excellence.</p>
          </div>
          {cols.map((c) => (
            <div key={c.title}>
              <p className="text-[10px] font-bold tracking-[0.35em] text-gold">{c.title}</p>
              <ul className="mt-5 space-y-3">
                {c.links.map((l, i) => (
                  <li key={l}>
                    <a href={c.hrefs[i]} className="text-[13px] text-silver/75 transition hover:text-white">
                      {l}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="mt-14 flex flex-col gap-4 border-t border-white/10 pt-7 md:flex-row md:items-center md:justify-between">
          <p className="text-[11px] text-silver/50">
            © {new Date().getFullYear()} APEX GROUP &amp; CO. All rights reserved.
          </p>
          <p className="text-[10px] tracking-[0.2em] text-silver/40">
            PROJECT IMAGERY SHOWN AS CONCEPT RENDERS FOR DEMONSTRATION.
          </p>
        </div>
      </div>
      <div className="overflow-hidden">
        <p className="text-stroke select-none whitespace-nowrap text-center font-display text-[13.5vw] font-black leading-[0.8] tracking-tight opacity-70">
          APEX GROUP
        </p>
      </div>
    </footer>
  );
}
