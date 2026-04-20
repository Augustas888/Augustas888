"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { MapPin, Maximize2, Tag, ArrowRight, Phone } from "lucide-react";
import Badge from "@/app/components/ui/Badge";
import SectionHeader from "@/app/components/ui/SectionHeader";
import { properties, type Property } from "@/app/lib/data";
import { contactInfo } from "@/app/lib/data";

type FilterType = "visi" | "laisva" | "uzimta";

const filterLabels: Record<FilterType, string> = {
  visi: "Visi objektai",
  laisva: "Laisvų vietų yra",
  uzimta: "Užimta",
};

function PropertyCard({ property, index }: { property: Property; index: number }) {
  const scrollToContact = () => {
    const el = document.querySelector("#kontaktai");
    if (el) {
      const top = el.getBoundingClientRect().top + window.scrollY - 80;
      window.scrollTo({ top, behavior: "smooth" });
    }
  };

  return (
    <motion.article
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-60px" }}
      transition={{ delay: index * 0.08, duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
      className="group bg-white rounded-2xl overflow-hidden shadow-md hover:shadow-xl transition-all duration-500 border border-stone-100 flex flex-col"
    >
      {/* Image */}
      <div className="relative overflow-hidden h-52 sm:h-56 flex-shrink-0">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={property.image}
          alt={property.title}
          className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-stone-900/30 to-transparent" />
        {/* Status badge */}
        <div className="absolute top-4 left-4">
          <Badge variant={property.status === "laisva" ? "available" : "occupied"}>
            {property.statusLabel}
          </Badge>
        </div>
      </div>

      {/* Content */}
      <div className="p-6 flex flex-col flex-1">
        <h3 className="text-lg font-bold text-stone-900 leading-snug group-hover:text-amber-700 transition-colors duration-300">
          {property.title}
        </h3>

        {property.description && (
          <p className="mt-2 text-sm text-stone-500 leading-relaxed line-clamp-2">
            {property.description}
          </p>
        )}

        <div className="mt-4 space-y-2.5 flex-1">
          <div className="flex items-center gap-2.5 text-stone-600">
            <div className="w-8 h-8 rounded-lg bg-stone-50 flex items-center justify-center flex-shrink-0">
              <MapPin className="w-4 h-4 text-amber-600" />
            </div>
            <span className="text-sm">{property.location}</span>
          </div>
          <div className="flex items-center gap-2.5 text-stone-600">
            <div className="w-8 h-8 rounded-lg bg-stone-50 flex items-center justify-center flex-shrink-0">
              <Maximize2 className="w-4 h-4 text-amber-600" />
            </div>
            <span className="text-sm">{property.size}</span>
          </div>
          <div className="flex items-center gap-2.5 text-stone-600">
            <div className="w-8 h-8 rounded-lg bg-stone-50 flex items-center justify-center flex-shrink-0">
              <Tag className="w-4 h-4 text-amber-600" />
            </div>
            <span className="text-sm font-semibold text-stone-800">{property.price}</span>
          </div>
        </div>

        {/* Features */}
        {property.features && property.features.length > 0 && (
          <div className="mt-4 flex flex-wrap gap-1.5">
            {property.features.map((f) => (
              <span
                key={f}
                className="px-2.5 py-1 text-xs font-medium bg-amber-50 text-amber-700 border border-amber-100 rounded-lg"
              >
                {f}
              </span>
            ))}
          </div>
        )}

        {/* CTA */}
        <div className="mt-5 pt-4 border-t border-stone-100">
          {property.status === "laisva" ? (
            <button
              onClick={scrollToContact}
              className="w-full inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-xl bg-stone-900 hover:bg-amber-500 text-white hover:text-stone-900 text-sm font-semibold transition-all duration-300 hover:-translate-y-0.5 active:translate-y-0 shadow-sm"
            >
              Domina šis objektas
              <ArrowRight className="w-4 h-4" />
            </button>
          ) : (
            <div className="flex items-center gap-2 text-sm text-stone-400 justify-center">
              <Phone className="w-4 h-4" />
              <a
                href={`tel:${contactInfo.phone.replace(/\s/g, "")}`}
                className="hover:text-stone-600 transition-colors"
              >
                Paskambinkite dėl galimybių
              </a>
            </div>
          )}
        </div>
      </div>
    </motion.article>
  );
}

export default function Objektai() {
  const [filter, setFilter] = useState<FilterType>("visi");

  const filtered =
    filter === "visi" ? properties : properties.filter((p) => p.status === filter);

  return (
    <section id="objektai" className="py-24 lg:py-32 bg-stone-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <SectionHeader
            eyebrow="Mūsų objektai"
            title="Raskite tinkamą erdvę"
            subtitle="Siūlome įvairaus ploto komercinės paskirties patalpas Vilniaus centre ir Naujamiestyje."
          />
        </motion.div>

        {/* Filter tabs */}
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.2, duration: 0.5 }}
          className="flex justify-center mt-10"
        >
          <div className="inline-flex items-center gap-1.5 bg-white rounded-2xl p-1.5 shadow-sm border border-stone-100">
            {(Object.keys(filterLabels) as FilterType[]).map((key) => (
              <button
                key={key}
                onClick={() => setFilter(key)}
                className={`px-5 py-2.5 rounded-xl text-sm font-semibold transition-all duration-300 ${
                  filter === key
                    ? "bg-stone-900 text-white shadow-sm"
                    : "text-stone-500 hover:text-stone-800 hover:bg-stone-50"
                }`}
              >
                {filterLabels[key]}
              </button>
            ))}
          </div>
        </motion.div>

        {/* Cards grid */}
        <div className="mt-12 grid sm:grid-cols-2 lg:grid-cols-2 xl:grid-cols-4 gap-6">
          {filtered.map((property, i) => (
            <PropertyCard key={property.id} property={property} index={i} />
          ))}
        </div>

        {filtered.length === 0 && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="text-center py-16 text-stone-400"
          >
            <p className="text-lg">Šiuo metu nėra atitinkančių objektų.</p>
          </motion.div>
        )}

        {/* Bottom CTA */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="mt-16 text-center"
        >
          <p className="text-stone-500 mb-4">
            Neradote tinkamo varianto? Susisiekite ir aptarsime Jūsų poreikius.
          </p>
          <a
            href={`tel:${contactInfo.phone.replace(/\s/g, "")}`}
            className="inline-flex items-center gap-2 text-amber-700 font-semibold hover:text-amber-600 transition-colors text-lg"
          >
            <Phone className="w-5 h-5" />
            {contactInfo.phone}
          </a>
        </motion.div>
      </div>
    </section>
  );
}
