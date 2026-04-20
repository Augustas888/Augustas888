"use client";

import { motion } from "framer-motion";
import { CheckCircle2, ArrowRight } from "lucide-react";
import SectionHeader from "@/app/components/ui/SectionHeader";

const highlights = [
  "Pilnai įrengti kabinetai, paruošti darbui",
  "Vilniaus centras – puikiai pasiekiama vieta",
  "Lankstus nuomos laikotarpis nuo 1 mėnesio",
  "Fiksuoti mokėjimai – jokių netikėtumų",
  "Profesionali ir maloni aplinka",
];

export default function ApieMusSection() {
  const scrollToContact = () => {
    const el = document.querySelector("#kontaktai");
    if (el) {
      const top = el.getBoundingClientRect().top + window.scrollY - 80;
      window.scrollTo({ top, behavior: "smooth" });
    }
  };

  return (
    <section id="apie-mus" className="py-24 lg:py-32 bg-white overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-16 lg:gap-24 items-center">
          {/* Image side */}
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
            className="relative"
          >
            <div className="relative rounded-3xl overflow-hidden aspect-[4/5] shadow-2xl">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src="https://images.unsplash.com/photo-1497366811353-6870744d04b2?w=800&q=80"
                alt="Augus PRO biuro erdvė"
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-stone-900/20 to-transparent" />
            </div>

            {/* Floating stat card */}
            <motion.div
              initial={{ opacity: 0, scale: 0.9, y: 20 }}
              whileInView={{ opacity: 1, scale: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.4, duration: 0.6 }}
              className="absolute -bottom-6 -right-6 lg:-right-10 bg-white rounded-2xl p-6 shadow-xl border border-stone-100 max-w-[200px]"
            >
              <div className="text-4xl font-bold text-stone-900">5+</div>
              <div className="text-sm text-stone-500 mt-1 leading-tight">
                metų patirtis komercinės nuomos srityje
              </div>
            </motion.div>

            {/* Decorative accent */}
            <div className="absolute -top-6 -left-6 w-32 h-32 bg-amber-100 rounded-3xl -z-10" />
          </motion.div>

          {/* Text side */}
          <motion.div
            initial={{ opacity: 0, x: 40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
          >
            <SectionHeader
              eyebrow="Apie mus"
              title="MB Augus projektai"
              align="left"
              className="mb-6"
            />

            <div className="space-y-4 text-stone-600 leading-relaxed">
              <p>
                Esame Vilniuje veikianti įmonė, specializuojantis mažų biurų ir kabinetų
                nuomoje Vilniaus centro lokacijoje. Teikiame kokybiškas, jaukias ir
                funkcionalias darbo erdves specialistams, konsultantams ir nedidelėms komandoms.
              </p>
              <p>
                Mūsų kabinetai – tai ne tik darbo vieta, bet ir aplinka, kurioje Jūsų
                verslas gali augti. Rūpinamės kiekvienu detaliu: nuo interjero iki patogios
                infrastruktūros, kad galėtumėte susikoncentruoti į tai, kas svarbiausia –
                savo darbą.
              </p>
            </div>

            {/* Highlight list */}
            <ul className="mt-8 space-y-3">
              {highlights.map((item, i) => (
                <motion.li
                  key={item}
                  initial={{ opacity: 0, x: 20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: 0.1 + i * 0.07, duration: 0.5 }}
                  className="flex items-start gap-3"
                >
                  <CheckCircle2 className="w-5 h-5 text-amber-500 flex-shrink-0 mt-0.5" />
                  <span className="text-stone-700 text-sm">{item}</span>
                </motion.li>
              ))}
            </ul>

            {/* CTA */}
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.5, duration: 0.5 }}
              className="mt-10"
            >
              <button
                onClick={scrollToContact}
                className="inline-flex items-center gap-2.5 px-7 py-3.5 rounded-xl bg-stone-900 hover:bg-amber-500 text-white hover:text-stone-900 font-semibold transition-all duration-300 shadow-md hover:-translate-y-0.5 active:translate-y-0"
              >
                Susisiekite su mumis
                <ArrowRight className="w-5 h-5" />
              </button>
            </motion.div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
