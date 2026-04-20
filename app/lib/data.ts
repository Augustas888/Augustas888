export type PropertyStatus = "laisva" | "uzimta";

export interface Property {
  id: string;
  title: string;
  status: PropertyStatus;
  statusLabel: string;
  location: string;
  size: string;
  price: string;
  image: string;
  description?: string;
  features?: string[];
}

export const properties: Property[] = [
  {
    id: "vilniaus-g-16",
    title: "Modernus biuras Vilniuje",
    status: "laisva",
    statusLabel: "Laisvų vietų yra",
    location: "Vilnius, Vilniaus g. 16",
    size: "1250 m²",
    price: "nuo 250 €/mėn",
    image: "https://images.unsplash.com/photo-1497366216548-37526070297c?w=800&q=80",
    description: "Reprezentatyvus modernus biuras Vilniaus centre, puikiai tinkantis tiek mažoms komandoms, tiek didelėms organizacijoms.",
    features: ["Modernus interjeras", "Greitas internetas", "Konferencijų salė"],
  },
  {
    id: "savanoriu-pr-15a",
    title: "Biuro, prekybinės paskirties patalpos nuomai",
    status: "laisva",
    statusLabel: "Laisvų vietų yra",
    location: "Vilnius, Naujamiestis, Savanorių pr. 15A",
    size: "nuo 8–1800 m²",
    price: "nuo 250 €/mėn",
    image: "https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?w=800&q=80",
    description: "Lankstaus ploto biuro ir prekybinės paskirties patalpos Naujamiestyje – idealios verslui bet kokio dydžio.",
    features: ["Lanksčios erdvės", "Prekybinė paskirtis", "Parkavimas"],
  },
  {
    id: "gedimino-pr-27",
    title: "Administracinis pastatas",
    status: "uzimta",
    statusLabel: "Užimta",
    location: "Vilnius, Gedimino pr. 27",
    size: "nuo 9 m²",
    price: "nuo 250 €/mėn",
    image: "https://images.unsplash.com/photo-1555636222-cae831e670b3?w=800&q=80",
    description: "Prestižinis administracinis pastatas pačiame Gedimino prospekto širdyje – reprezentatyvi adreso vertė.",
    features: ["Prestižinis adresas", "Gedimino pr.", "Pilnai įrengta"],
  },
  {
    id: "liejyklos-g-3",
    title: "Administracinis pastatas",
    status: "uzimta",
    statusLabel: "Užimta",
    location: "Vilnius, Liejyklos g. 3",
    size: "nuo 9 m²",
    price: "nuo 250 €/mėn",
    image: "https://images.unsplash.com/photo-1524758631624-e2822e304c36?w=800&q=80",
    description: "Jaukus administracinis kabinetas Senamiestyje – rami darbo aplinka su visais patogumais.",
    features: ["Senamiestis", "Rami aplinka", "Pilnai įrengta"],
  },
];

export const benefits = [
  {
    icon: "MapPin",
    title: "Patogi lokacija",
    description: "Pačiame Vilniaus centre – lengvai pasiekiama viešuoju transportu ir automobiliu.",
  },
  {
    icon: "Calendar",
    title: "Lankstus nuomos laikotarpis",
    description: "Nuomojame tiek trumpam, tiek ilgam laikotarpiui – pagal Jūsų verslo poreikius.",
  },
  {
    icon: "CheckCircle",
    title: "Pilnai įrengti kabinetai",
    description: "Visi kabinetai pilnai įrengti ir paruošti darbui – ateinate ir dirbate.",
  },
  {
    icon: "Sparkles",
    title: "Darbo efektyvumą skatinanti aplinka",
    description: "Maloni, moderni ir rami aplinka, kurioje norisi dirbti ir tobulėti.",
  },
  {
    icon: "ShieldCheck",
    title: "Fiksuoti mokėjimai",
    description: "Skaidri kainodara – visi mokesčiai įskaičiuoti, jokių netikėtų išlaidų.",
  },
];

export const testimonials = [
  {
    name: "Tomas Paulauskas",
    role: "Finansų konsultantas",
    text: "Augus PRO kabinetą nuomoju jau dvejus metus. Puiki lokacija, tvarkingas biuras ir atsakingas savininkas – nieko daugiau nereikia.",
    initials: "TP",
  },
  {
    name: "Rasa Jonauskienė",
    role: "Verslo plėtros vadovė",
    text: "Lankstus nuomos modelis leido mums pradėti verslą be didelių įsipareigojimų. Rekomenduoju visiems, kurie ieško kokybiškos darbo erdvės.",
    initials: "RJ",
  },
  {
    name: "Mindaugas Kazlauskas",
    role: "IT projekto vadovas",
    text: "Modernus biuras pačiame Vilniaus centre už prieinamą kainą. Visa infrastruktūra paruošta – tiesiog atėjau ir pradėjau dirbti.",
    initials: "MK",
  },
];

export const faqs = [
  {
    question: "Ar galima nuomotis kabinetą trumpam laikotarpiui?",
    answer: "Taip, siūlome lankstų nuomos laikotarpį – nuo vieno mėnesio. Sąlygos derinamos individualiai.",
  },
  {
    question: "Ar kabinetai pilnai įrengti?",
    answer: "Visi mūsų kabinetai yra pilnai įrengti ir paruošti darbui: baldai, internetas, visos komunalinės paslaugos įskaičiuotos.",
  },
  {
    question: "Ar yra parkavimo vietos?",
    answer: "Parkavimo galimybės priklauso nuo konkretaus objekto vietos. Dauguma mūsų biurų pasiekiami viešuoju transportu, o parkavimas galimas netoliese.",
  },
  {
    question: "Ar galima apžiūrėti kabinetą savaitgalį?",
    answer: "Taip, savaitgaliais apžiūros galimos iš anksto suderinus laiką telefonu arba el. paštu.",
  },
  {
    question: "Kokie mokesčiai įskaičiuoti į nuomos kainą?",
    answer: "Į nuomos kainą įskaičiuoti visi komunaliniai mokesčiai, internetas, ir biuro eksploatacijos išlaidos. Jokių papildomų mokesčių.",
  },
];

export const contactInfo = {
  phone: "+370 686 23 888",
  email: "info@augus.pro",
  address: "Vilniaus g. 16, Vilnius",
  workdays: "Pirmadienis – Penktadienis",
  workhours: "9:00 – 18:00",
  weekend: "Šeštadienis – Sekmadienis pagal susitarimą",
};
