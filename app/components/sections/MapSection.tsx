"use client";

import { motion } from "framer-motion";
import { MapPin, ExternalLink, Navigation } from "lucide-react";
import SectionHeader from "@/app/components/ui/SectionHeader";

export default function MapSection() {
  return (
    <section className="py-24 lg:py-32 bg-stone-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <SectionHeader
            eyebrow="Mūsų lokacija"
            title="Vilniaus centras"
            subtitle="Patogiausiai pasiekiama vieta – pačiame miesto širdyje."
          />
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.2, duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
          className="mt-14"
        >
          {/* Map container */}
          <div className="relative rounded-3xl overflow-hidden shadow-2xl border border-stone-200">
            <iframe
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d2306.0!2d25.2801!3d54.6892!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x46dd9417b7f5a3bd%3A0x4b40b1dcb9b30007!2sVilniaus%20g.%2016%2C%20Vilnius!5e0!3m2!1slt!2slt!4v1700000000000!5m2!1slt!2slt"
              width="100%"
              height="450"
              style={{ border: 0, display: "block" }}
              allowFullScreen
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              title="Augus PRO lokacija"
            />

            {/* Info overlay */}
            <div className="absolute top-4 left-4 bg-white rounded-2xl shadow-lg p-4 max-w-xs border border-stone-100">
              <div className="flex items-start gap-3">
                <div className="w-9 h-9 bg-amber-500 rounded-xl flex items-center justify-center flex-shrink-0">
                  <MapPin className="w-5 h-5 text-stone-900" />
                </div>
                <div>
                  <p className="font-bold text-stone-900 text-sm">Augus PRO</p>
                  <p className="text-stone-500 text-xs mt-0.5">Vilniaus g. 16, Vilnius</p>
                </div>
              </div>
            </div>
          </div>

          {/* Map CTA */}
          <div className="mt-6 flex flex-col sm:flex-row gap-4 justify-center items-center">
            <div className="flex items-center gap-2 text-stone-600 text-sm">
              <Navigation className="w-4 h-4 text-amber-600" />
              <span>Vilniaus g. 16, Vilnius</span>
            </div>
            <a
              href="https://maps.google.com/?q=Vilniaus+g.+16,+Vilnius"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-stone-900 hover:bg-stone-800 text-white text-sm font-semibold transition-all duration-300 hover:-translate-y-0.5 active:translate-y-0 shadow-md"
            >
              <MapPin className="w-4 h-4" />
              Gauti nuorodą
              <ExternalLink className="w-4 h-4 opacity-60" />
            </a>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
