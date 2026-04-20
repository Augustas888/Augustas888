"use client";

import { motion } from "framer-motion";
import {
  MapPin,
  Calendar,
  CheckCircle2,
  Sparkles,
  ShieldCheck,
} from "lucide-react";
import SectionHeader from "@/app/components/ui/SectionHeader";

const iconMap: Record<string, React.ComponentType<{ className?: string }>> = {
  MapPin,
  Calendar,
  CheckCircle: CheckCircle2,
  Sparkles,
  ShieldCheck,
};

const benefits = [
  {
    icon: "MapPin",
    title: "Patogi lokacija",
    description:
      "Pačiame Vilniaus centre – lengvai pasiekiama viešuoju transportu ir automobiliu. Puiki vieta susitikimams su klientais.",
    color: "bg-blue-50 text-blue-600",
    accent: "border-blue-100",
  },
  {
    icon: "Calendar",
    title: "Lankstus nuomos laikotarpis",
    description:
      "Nuomojame nuo vieno mėnesio be ilgalaikių įsipareigojimų. Galimybė ilginti ar keisti sąlygas pagal poreikį.",
    color: "bg-violet-50 text-violet-600",
    accent: "border-violet-100",
  },
  {
    icon: "CheckCircle",
    title: "Pilnai įrengti kabinetai",
    description:
      "Visi kabinetai pilnai įrengti ir paruošti darbui nuo pirmos dienos – baldai, internetas, priėmimo zona.",
    color: "bg-emerald-50 text-emerald-600",
    accent: "border-emerald-100",
  },
  {
    icon: "Sparkles",
    title: "Darbo efektyvumą skatinanti aplinka",
    description:
      "Moderni, šviesi ir rami aplinka, kurioje norisi dirbti. Tinkama tiek individualiam darbui, tiek susitikimams.",
    color: "bg-amber-50 text-amber-600",
    accent: "border-amber-100",
  },
  {
    icon: "ShieldCheck",
    title: "Fiksuoti mokėjimai su viskuo įskaičiuota",
    description:
      "Skaidri kainodara – visi komunaliniai mokesčiai, internetas ir eksploatacinės išlaidos įskaičiuotos į nuomą.",
    color: "bg-rose-50 text-rose-600",
    accent: "border-rose-100",
  },
];

export default function Privalumai() {
  return (
    <section className="py-24 lg:py-32 bg-stone-900 relative overflow-hidden">
      {/* Background decorations */}
      <div className="absolute top-0 right-0 w-96 h-96 bg-amber-500/5 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-0 left-0 w-64 h-64 bg-amber-400/5 rounded-full blur-3xl pointer-events-none" />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <SectionHeader
            eyebrow="Kodėl Augus PRO"
            title="Mūsų privalumai"
            subtitle="Viską suteikiame, kad galėtumėte susikoncentruoti į savo verslą."
            titleClassName="text-white"
            className="[&_span]:text-amber-400 [&_p]:text-stone-400"
          />
        </motion.div>

        <div className="mt-16 grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {benefits.map((benefit, i) => {
            const Icon = iconMap[benefit.icon] || MapPin;
            return (
              <motion.div
                key={benefit.title}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-40px" }}
                transition={{
                  delay: i * 0.09,
                  duration: 0.6,
                  ease: [0.22, 1, 0.36, 1],
                }}
                className={`group relative bg-stone-800/60 border border-stone-700/60 hover:border-stone-600 rounded-2xl p-7 transition-all duration-300 hover:-translate-y-1 hover:bg-stone-800/80 ${
                  i === 4 ? "sm:col-span-2 lg:col-span-1" : ""
                }`}
              >
                {/* Icon */}
                <div
                  className={`w-12 h-12 rounded-xl ${benefit.color} flex items-center justify-center mb-5 border ${benefit.accent}`}
                >
                  <Icon className="w-6 h-6" />
                </div>

                <h3 className="text-lg font-bold text-white mb-2.5">{benefit.title}</h3>
                <p className="text-stone-400 text-sm leading-relaxed">{benefit.description}</p>

                {/* Subtle hover accent line */}
                <div className="absolute bottom-0 left-7 right-7 h-px bg-gradient-to-r from-transparent via-amber-500/40 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
