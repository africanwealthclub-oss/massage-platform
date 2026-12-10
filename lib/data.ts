export type Gender = "Female" | "Male";

export interface ServicePrice {
  service: string;
  price: number; // GHS per session
}

export interface Provider {
  id: string;
  firstName: string;
  gender: Gender;
  area: string;
  services: ServicePrice[];
  availability: string;
  verified: boolean;
  yearsExperience: number;
  about: string;
}

export const AREAS = [
  "Osu",
  "East Legon",
  "Cantonments",
  "Labone",
  "Airport Residential",
  "Spintex",
  "Tema",
  "Dansoman",
];

export const SERVICES = [
  "Swedish",
  "Deep Tissue",
  "Sports",
  "Aromatherapy",
  "Reflexology",
  "Hot Stone",
  "Prenatal",
];

export const PROVIDERS: Provider[] = [
  {
    id: "ama",
    firstName: "Ama",
    gender: "Female",
    area: "Osu",
    services: [
      { service: "Swedish", price: 180 },
      { service: "Deep Tissue", price: 250 },
      { service: "Aromatherapy", price: 220 },
    ],
    availability: "Today, 10:00 - 18:00",
    verified: true,
    yearsExperience: 6,
    about:
      "Certified massage therapist based in Osu. I offer calm, unhurried sessions at your home or hotel, with a focus on relaxation and stress relief.",
  },
  {
    id: "kofi",
    firstName: "Kofi",
    gender: "Male",
    area: "East Legon",
    services: [
      { service: "Sports", price: 300 },
      { service: "Deep Tissue", price: 280 },
      { service: "Swedish", price: 200 },
    ],
    availability: "Today, 09:00 - 20:00",
    verified: true,
    yearsExperience: 5,
    about:
      "Sports massage therapist working with gym-goers, footballers and office workers across East Legon. I help with muscle recovery, stiffness and back pain.",
  },
  {
    id: "akosua",
    firstName: "Akosua",
    gender: "Female",
    area: "Cantonments",
    services: [
      { service: "Hot Stone", price: 350 },
      { service: "Swedish", price: 200 },
      { service: "Prenatal", price: 250 },
    ],
    availability: "Tomorrow, 08:00 - 17:00",
    verified: true,
    yearsExperience: 8,
    about:
      "Experienced therapist in Cantonments specialising in hot stone and prenatal massage. Sessions are gentle, private and always at a pace you are comfortable with.",
  },
  {
    id: "yaw",
    firstName: "Yaw",
    gender: "Male",
    area: "Spintex",
    services: [
      { service: "Deep Tissue", price: 220 },
      { service: "Sports", price: 260 },
      { service: "Reflexology", price: 150 },
    ],
    availability: "Today, 12:00 - 21:00",
    verified: false,
    yearsExperience: 3,
    about:
      "Deep tissue and sports massage therapist based in Spintex. I work with clients recovering from training or long days on their feet.",
  },
  {
    id: "efua",
    firstName: "Efua",
    gender: "Female",
    area: "Labone",
    services: [
      { service: "Aromatherapy", price: 240 },
      { service: "Swedish", price: 180 },
      { service: "Reflexology", price: 160 },
    ],
    availability: "Today, 10:00 - 19:00",
    verified: true,
    yearsExperience: 4,
    about:
      "Aromatherapy and Swedish massage therapist in Labone. I use calming essential oils and a quiet, respectful approach for every session.",
  },
  {
    id: "kwame",
    firstName: "Kwame",
    gender: "Male",
    area: "Airport Residential",
    services: [
      { service: "Sports", price: 320 },
      { service: "Hot Stone", price: 380 },
      { service: "Deep Tissue", price: 300 },
    ],
    availability: "Tomorrow, 09:00 - 18:00",
    verified: true,
    yearsExperience: 7,
    about:
      "Senior therapist in Airport Residential offering sports, hot stone and deep tissue massage for professionals, athletes and travellers.",
  },
  {
    id: "abena",
    firstName: "Abena",
    gender: "Female",
    area: "Dansoman",
    services: [
      { service: "Prenatal", price: 230 },
      { service: "Swedish", price: 170 },
      { service: "Aromatherapy", price: 210 },
    ],
    availability: "Today, 11:00 - 17:00",
    verified: false,
    yearsExperience: 2,
    about:
      "Massage therapist in Dansoman with a focus on prenatal and relaxation massage. I take time to understand what each client needs before we begin.",
  },
];

export function getProvider(id: string): Provider | undefined {
  return PROVIDERS.find((p) => p.id === id);
}

export function priceRange(p: Provider): string {
  const prices = p.services.map((s) => s.price);
  const min = Math.min(...prices);
  const max = Math.max(...prices);
  return `GH₵${min} - GH₵${max}`;
}

export function formatGHS(n: number): string {
  return `GH₵${n}`;
}
