"use client";

import { motion, type Variants } from "framer-motion";
import { ArrowRight, Phone, ChevronDown } from "lucide-react";


const fadeUp: Variants = {
  hidden: { opacity: 0, y: 30 },
  visible: (i: number) => ({
    opacity: 1,
    y: 0,
    transition: { delay: i * 0.12, duration: 0.7, ease: "easeOut" },
  }),
};

export default function Hero() {
  const scrollToProperties = () => {
    const el = document.querySelector("#objektai");
    if (el) {
      const top = el.getBoundingClientRect().top + window.scrollY - 80;
      window.scrollTo({ top, behavior: "smooth" });
    }
  };

  const scrollToContact = () => {
    const el = document.querySelector("#kontaktai");
    if (el) {
      const top = el.getBoundingClientRect().top + window.scrollY - 80;
      window.scrollTo({ top, behavior: "smooth" });
    }
  };

  return (
    <section className="relative min-h-screen flex items-center overflow-hidden">
      {/* Background image with overlay */}
      <div className="absolute inset-0">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src="https://images.unsplash.com/photo-1497366754035-f200968a6e72?w=1920&q=85"
          alt="Modernus biuras Vilniuje"
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-br from-stone-950/90 via-stone-900/75 to-stone-800/60" />
        <div className="absolute inset-0 bg-gradient-to-t from-stone-950/40 via-transparent to-transparent" />
      </div>

      {/* Decorative elements */}
      <div className="absolute top-1/3 right-0 w-96 h-96 bg-amber-500/10 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-1/4 left-0 w-64 h-64 bg-amber-400/5 rounded-full blur-3xl pointer-events-none" />

      {/* Content */}
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-24 pb-20">
        <div className="max-w-3xl">
          {/* Eyebrow */}
          <motion.div
            custom={0}
            initial="hidden"
            animate="visible"
            variants={fadeUp}
            className="flex items-center gap-2 mb-6"
          >
            <span className="w-8 h-px bg-amber-400" />
            <span className="text-amber-400 text-sm font-semibold tracking-[0.2em] uppercase">
              Augus PRO – tavo augimo pradžia
            </span>
          </motion.div>

          {/* Main headline */}
          <motion.h1
            custom={1}
            initial="hidden"
            animate="visible"
            variants={fadeUp}
            className="text-5xl sm:text-6xl lg:text-7xl font-bold text-white leading-[1.05] tracking-tight"
          >
            Mūsų kabinetai –
            <br />
            <span className="text-amber-400">Jūsų vieta</span>
            <br />
            augti
          </motion.h1>

          {/* Supporting text */}
          <motion.p
            custom={2}
            initial="hidden"
            animate="visible"
            variants={fadeUp}
            className="mt-6 text-lg sm:text-xl text-stone-300 leading-relaxed max-w-xl"
          >
            Modernūs, pilnai įrengti kabinetai ir biurai Vilniaus centre. Lankstus nuomos
            laikotarpis, fiksuoti mokėjimai, rami ir produktyvi aplinka.
          </motion.p>

          {/* CTAs */}
          <motion.div
            custom={3}
            initial="hidden"
            animate="visible"
            variants={fadeUp}
            className="mt-10 flex flex-wrap gap-4"
          >
            <button
              onClick={scrollToProperties}
              className="inline-flex items-center gap-2.5 px-7 py-4 rounded-xl bg-amber-500 hover:bg-amber-400 text-stone-900 text-base font-semibold transition-all duration-300 shadow-xl shadow-amber-500/30 hover:shadow-amber-400/40 hover:-translate-y-0.5 active:translate-y-0"
            >
              Peržiūrėti objektus
              <ArrowRight className="w-5 h-5" />
            </button>
            <button
              onClick={scrollToContact}
              className="inline-flex items-center gap-2.5 px-7 py-4 rounded-xl border-2 border-white/30 hover:border-white/60 text-white text-base font-semibold transition-all duration-300 hover:bg-white/10 hover:-translate-y-0.5 active:translate-y-0"
            >
              <Phone className="w-5 h-5" />
              Susisiekti
            </button>
          </motion.div>

          {/* Quick stats */}
          <motion.div
            custom={4}
            initial="hidden"
            animate="visible"
            variants={fadeUp}
            className="mt-16 grid grid-cols-3 gap-6 max-w-md"
          >
            {[
              { value: "4+", label: "Objektai" },
              { value: "100+", label: "Klientų" },
              { value: "2019", label: "Nuo metų" },
            ].map((stat) => (
              <div key={stat.label} className="text-center">
                <div className="text-3xl font-bold text-white">{stat.value}</div>
                <div className="text-sm text-stone-400 mt-0.5">{stat.label}</div>
              </div>
            ))}
          </motion.div>
        </div>
      </div>

      {/* Scroll indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.5, duration: 0.8 }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-1 text-white/40"
      >
        <span className="text-xs tracking-widest uppercase">Slinkti žemyn</span>
        <motion.div
          animate={{ y: [0, 6, 0] }}
          transition={{ duration: 1.6, repeat: Infinity, ease: "easeInOut" }}
        >
          <ChevronDown className="w-5 h-5" />
        </motion.div>
      </motion.div>
    </section>
  );
}
