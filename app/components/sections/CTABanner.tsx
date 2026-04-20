"use client";

import { motion } from "framer-motion";
import { ArrowRight, Phone } from "lucide-react";
import { contactInfo } from "@/app/lib/data";

export default function CTABanner() {
  const scrollToProperties = () => {
    const el = document.querySelector("#objektai");
    if (el) {
      const top = el.getBoundingClientRect().top + window.scrollY - 80;
      window.scrollTo({ top, behavior: "smooth" });
    }
  };

  return (
    <section className="py-20 relative overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0 bg-gradient-to-br from-stone-900 via-stone-900 to-stone-800" />
      <div className="absolute inset-0 opacity-5">
        <div
          className="w-full h-full"
          style={{
            backgroundImage:
              "radial-gradient(circle at 2px 2px, white 1px, transparent 0)",
            backgroundSize: "32px 32px",
          }}
        />
      </div>
      <div className="absolute top-0 right-1/4 w-72 h-72 bg-amber-500/10 rounded-full blur-3xl pointer-events-none" />

      <div className="relative max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
        >
          <span className="inline-block text-amber-400 text-sm font-semibold tracking-[0.2em] uppercase mb-4">
            Pradėkite šiandien
          </span>
          <h2 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-white leading-tight tracking-tight">
            Jūsų vieta augti –
            <br />
            <span className="text-amber-400">laukia jūsų</span>
          </h2>
          <p className="mt-6 text-lg text-stone-300 max-w-xl mx-auto leading-relaxed">
            Peržiūrėkite mūsų laisvus objektus arba susisiekite telefonu –
            padėsime rasti tinkamiausią variantą.
          </p>

          <div className="mt-10 flex flex-wrap gap-4 justify-center">
            <button
              onClick={scrollToProperties}
              className="inline-flex items-center gap-2.5 px-8 py-4 rounded-xl bg-amber-500 hover:bg-amber-400 text-stone-900 text-base font-semibold transition-all duration-300 shadow-xl shadow-amber-500/25 hover:shadow-amber-400/40 hover:-translate-y-0.5 active:translate-y-0"
            >
              Peržiūrėti objektus
              <ArrowRight className="w-5 h-5" />
            </button>
            <a
              href={`tel:${contactInfo.phone.replace(/\s/g, "")}`}
              className="inline-flex items-center gap-2.5 px-8 py-4 rounded-xl border-2 border-white/20 hover:border-white/50 text-white text-base font-semibold transition-all duration-300 hover:bg-white/10 hover:-translate-y-0.5 active:translate-y-0"
            >
              <Phone className="w-5 h-5" />
              {contactInfo.phone}
            </a>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
