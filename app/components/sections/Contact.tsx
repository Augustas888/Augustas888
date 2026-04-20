"use client";

import { motion } from "framer-motion";
import { Phone, Mail, ArrowRight, Clock, MapPin } from "lucide-react";
import SectionHeader from "@/app/components/ui/SectionHeader";
import { contactInfo } from "@/app/lib/data";

export default function Contact() {
  return (
    <section id="kontaktai" className="py-24 lg:py-32 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <SectionHeader
            eyebrow="Kontaktai"
            title="Ieškote darbo erdvės Vilniaus centre?"
            subtitle="Susisiekite su mumis ir aptarsime tinkamiausią sprendimą Jūsų verslui."
          />
        </motion.div>

        <div className="mt-16 grid lg:grid-cols-2 gap-10 lg:gap-16">
          {/* Contact cards */}
          <div className="space-y-5">
            {/* Phone */}
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.1, duration: 0.6 }}
              className="group flex items-center gap-5 bg-stone-50 border border-stone-100 rounded-2xl p-6 hover:border-amber-200 hover:bg-amber-50/30 transition-all duration-300"
            >
              <div className="w-14 h-14 rounded-2xl bg-amber-500 flex items-center justify-center shadow-md shadow-amber-500/20 flex-shrink-0">
                <Phone className="w-6 h-6 text-stone-900" />
              </div>
              <div>
                <p className="text-xs text-stone-400 font-medium uppercase tracking-wide mb-1">
                  Telefonas
                </p>
                <a
                  href={`tel:${contactInfo.phone.replace(/\s/g, "")}`}
                  className="text-xl font-bold text-stone-900 hover:text-amber-700 transition-colors duration-200"
                >
                  {contactInfo.phone}
                </a>
                <p className="text-xs text-stone-400 mt-1">Paskambinkite bet kuriuo metu</p>
              </div>
              <ArrowRight className="w-5 h-5 text-stone-300 group-hover:text-amber-500 ml-auto transition-colors duration-300" />
            </motion.div>

            {/* Email */}
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.15, duration: 0.6 }}
              className="group flex items-center gap-5 bg-stone-50 border border-stone-100 rounded-2xl p-6 hover:border-amber-200 hover:bg-amber-50/30 transition-all duration-300"
            >
              <div className="w-14 h-14 rounded-2xl bg-stone-900 flex items-center justify-center shadow-md flex-shrink-0">
                <Mail className="w-6 h-6 text-white" />
              </div>
              <div>
                <p className="text-xs text-stone-400 font-medium uppercase tracking-wide mb-1">
                  El. paštas
                </p>
                <a
                  href={`mailto:${contactInfo.email}`}
                  className="text-xl font-bold text-stone-900 hover:text-amber-700 transition-colors duration-200"
                >
                  {contactInfo.email}
                </a>
                <p className="text-xs text-stone-400 mt-1">Atsakome per 24 val.</p>
              </div>
              <ArrowRight className="w-5 h-5 text-stone-300 group-hover:text-amber-500 ml-auto transition-colors duration-300" />
            </motion.div>

            {/* Address */}
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.2, duration: 0.6 }}
              className="flex items-center gap-5 bg-stone-50 border border-stone-100 rounded-2xl p-6"
            >
              <div className="w-14 h-14 rounded-2xl bg-stone-100 flex items-center justify-center flex-shrink-0">
                <MapPin className="w-6 h-6 text-stone-600" />
              </div>
              <div>
                <p className="text-xs text-stone-400 font-medium uppercase tracking-wide mb-1">
                  Adresas
                </p>
                <p className="text-lg font-bold text-stone-900">{contactInfo.address}</p>
                <p className="text-xs text-stone-400 mt-1">Vilniaus centras</p>
              </div>
            </motion.div>
          </div>

          {/* Working hours + CTA */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2, duration: 0.7 }}
            className="flex flex-col gap-6"
          >
            {/* Working hours card */}
            <div className="bg-stone-900 rounded-2xl p-8 text-white">
              <div className="flex items-center gap-3 mb-6">
                <div className="w-10 h-10 rounded-xl bg-amber-500 flex items-center justify-center">
                  <Clock className="w-5 h-5 text-stone-900" />
                </div>
                <h3 className="text-lg font-bold">Darbo laikas</h3>
              </div>

              <div className="space-y-4">
                <div className="flex justify-between items-center py-3 border-b border-stone-700/60">
                  <div>
                    <p className="font-semibold text-sm">{contactInfo.workdays}</p>
                    <p className="text-stone-400 text-xs mt-0.5">Darbo dienos</p>
                  </div>
                  <span className="text-amber-400 font-bold text-sm">
                    {contactInfo.workhours}
                  </span>
                </div>
                <div className="flex justify-between items-center py-3">
                  <div>
                    <p className="font-semibold text-sm">Šeštadienis – Sekmadienis</p>
                    <p className="text-stone-400 text-xs mt-0.5">Apžiūros galimos iš anksto susitarus</p>
                  </div>
                  <span className="text-stone-300 font-medium text-sm whitespace-nowrap ml-4">
                    Pagal susitarimą
                  </span>
                </div>
              </div>
            </div>

            {/* CTA block */}
            <div className="bg-amber-50 border border-amber-100 rounded-2xl p-8">
              <h3 className="text-xl font-bold text-stone-900 mb-2">
                Pasirinkite patogų būdą susisiekti
              </h3>
              <p className="text-stone-500 text-sm mb-6">
                Atsakome greitai ir mielai aptarsime visus klausimus.
              </p>
              <div className="flex flex-col sm:flex-row gap-3">
                <a
                  href={`mailto:${contactInfo.email}`}
                  className="flex-1 inline-flex items-center justify-center gap-2 px-5 py-3 rounded-xl bg-stone-900 hover:bg-stone-800 text-white text-sm font-semibold transition-all duration-300 hover:-translate-y-0.5 active:translate-y-0 shadow-md"
                >
                  <Mail className="w-4 h-4" />
                  Parašykite mums
                </a>
                <a
                  href={`tel:${contactInfo.phone.replace(/\s/g, "")}`}
                  className="flex-1 inline-flex items-center justify-center gap-2 px-5 py-3 rounded-xl bg-amber-500 hover:bg-amber-400 text-stone-900 text-sm font-semibold transition-all duration-300 hover:-translate-y-0.5 active:translate-y-0 shadow-md shadow-amber-500/25"
                >
                  <Phone className="w-4 h-4" />
                  Paskambinkite
                </a>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
