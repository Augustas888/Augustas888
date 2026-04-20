"use client";

import { Building2, Phone, Mail, MapPin } from "lucide-react";
import { contactInfo } from "@/app/lib/data";

const quickLinks = [
  { href: "#objektai", label: "Objektai" },
  { href: "#apie-mus", label: "Apie mus" },
  { href: "#kontaktai", label: "Kontaktai" },
];

export default function Footer() {
  const scrollTo = (href: string) => {
    const el = document.querySelector(href);
    if (el) {
      const top = el.getBoundingClientRect().top + window.scrollY - 80;
      window.scrollTo({ top, behavior: "smooth" });
    }
  };

  return (
    <footer className="bg-stone-950 text-stone-400">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
          {/* Brand */}
          <div>
            <div className="flex items-center gap-2.5 mb-4">
              <div className="w-9 h-9 bg-amber-500 rounded-xl flex items-center justify-center">
                <Building2 className="w-5 h-5 text-stone-900" />
              </div>
              <div className="flex flex-col leading-none">
                <span className="font-bold text-lg tracking-tight text-white">AUGUS</span>
                <span className="font-light text-xs tracking-[0.2em] uppercase text-amber-500 -mt-0.5">
                  PRO
                </span>
              </div>
            </div>
            <p className="text-sm leading-relaxed max-w-xs">
              MB Augus projektai – modernūs biurai ir kabinetai nuomai Vilniaus centre.
              Jūsų profesionali darbo erdvė jau laukia.
            </p>
          </div>

          {/* Quick links */}
          <div>
            <h3 className="text-white font-semibold mb-4 text-sm tracking-wide uppercase">
              Navigacija
            </h3>
            <ul className="space-y-2.5">
              {quickLinks.map((link) => (
                <li key={link.href}>
                  <button
                    onClick={() => scrollTo(link.href)}
                    className="text-sm hover:text-amber-400 transition-colors duration-200"
                  >
                    {link.label}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h3 className="text-white font-semibold mb-4 text-sm tracking-wide uppercase">
              Kontaktai
            </h3>
            <ul className="space-y-3">
              <li>
                <a
                  href={`tel:${contactInfo.phone.replace(/\s/g, "")}`}
                  className="flex items-center gap-2.5 text-sm hover:text-amber-400 transition-colors duration-200"
                >
                  <Phone className="w-4 h-4 text-amber-500 flex-shrink-0" />
                  {contactInfo.phone}
                </a>
              </li>
              <li>
                <a
                  href={`mailto:${contactInfo.email}`}
                  className="flex items-center gap-2.5 text-sm hover:text-amber-400 transition-colors duration-200"
                >
                  <Mail className="w-4 h-4 text-amber-500 flex-shrink-0" />
                  {contactInfo.email}
                </a>
              </li>
              <li className="flex items-center gap-2.5 text-sm">
                <MapPin className="w-4 h-4 text-amber-500 flex-shrink-0" />
                {contactInfo.address}
              </li>
            </ul>
          </div>
        </div>
      </div>

      {/* Bottom bar */}
      <div className="border-t border-stone-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-5 flex flex-col sm:flex-row items-center justify-between gap-2">
          <p className="text-xs text-stone-500">
            © 2025 Augus Pro. Visos teisės saugomos.
          </p>
          <p className="text-xs text-stone-600">
            MB Augus projektai · Vilnius, Lietuva
          </p>
        </div>
      </div>
    </footer>
  );
}
