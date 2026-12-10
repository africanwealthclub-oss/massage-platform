export type Gender = "Female" | "Male";

export interface ServicePrice {
  service: string;
  price: number; // GHS per session
}

export interface Verification {
  phone: boolean;
  identity: boolean;
  profile: boolean;
}

export interface Provider {
  id: string;
  firstName: string;
  gender: Gender;
  area: string;
  services: ServicePrice[];
  availability: string;
  verified: boolean;
  verification: Verification;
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

/**
 * Arrangements, as a provider-preference filter. A customer picks the
 * arrangement they want; the platform maps it to the provider gender(s)
 * that fit. Group arrangements need two therapists, so they show every
 * provider with a note to pick one of each gender.
 */
export interface Arrangement {
  id: string;
  label: string;
  gender: "Female" | "Male" | "Any";
  group: boolean;
}

export const ARRANGEMENTS: Arrangement[] = [
  { id: "m-to-f", label: "Male → Female", gender: "Female", group: false },
  { id: "f-to-m", label: "Female → Male", gender: "Male", group: false },
  { id: "m-to-m", label: "Male → Male", gender: "Male", group: false },
  { id: "f-to-f", label: "Female → Female", gender: "Female", group: false },
  { id: "1m-1f", label: "1 male + 1 female", gender: "Any", group: true },
  { id: "2m", label: "2 males", gender: "Male", group: true },
  { id: "2f", label: "2 females", gender: "Female", group: true },
  { id: "group-other", label: "Other group booking", gender: "Any", group: true },
];

export function getArrangement(id: string): Arrangement | undefined {
  return ARRANGEMENTS.find((a) => a.id === id);
}

/**
 * Wellness ambiance imagery. Remote Unsplash URLs, each checked to return
 * 200 and visually checked to be tasteful and professional: spa still life,
 * calm rooms, empty pool settings, and close-ups of hands at work with NO
 * face visible. Nothing explicit, nothing suggestive.
 *
 * Provider cover photos are SAMPLE placeholders, always labelled as such —
 * they are never presented as a real named person. The monogram avatar is
 * the provider's identity mark; the photo shows the kind of session, not
 * the person. Real provider photos replace these placeholders at launch.
 */
export const IMAGES = {
  spaStillLife: {
    src: "https://images.unsplash.com/photo-1540555700478-4be289fbecef?auto=format&fit=crop&w=1200&q=80",
    alt: "Rolled towels, massage lotion, a lit candle and fresh flowers on a spa table",
  },
  calmPool: {
    src: "https://images.unsplash.com/photo-1596178065887-1198b6148b2b?auto=format&fit=crop&w=1200&q=80",
    alt: "A calm outdoor pool lined with palm trees",
  },
  hotStones: {
    src: "https://images.unsplash.com/photo-1600334129128-685c5582fd35?auto=format&fit=crop&w=1200&q=80",
    alt: "Warm stones resting on a back during a hot stone massage, face not shown",
  },
  backHands: {
    src: "https://images.unsplash.com/photo-1519823551278-64ac92734fb1?auto=format&fit=crop&w=1200&q=80",
    alt: "A therapist's hands working on a back, faces not shown",
  },
  oilHands: {
    src: "https://images.unsplash.com/photo-1515377905703-c4788e51af15?auto=format&fit=crop&w=1200&q=80",
    alt: "Hands pouring massage oil from a small amber bottle",
  },
  neckHands: {
    src: "https://images.unsplash.com/photo-1519824145371-296894a0daa9?auto=format&fit=crop&w=1200&q=80",
    alt: "A therapist's hands massaging shoulders and neck, face not shown",
  },
  gym: {
    src: "https://images.unsplash.com/photo-1571902943202-507ec2618e8f?auto=format&fit=crop&w=1200&q=80",
    alt: "An empty, calm gym with treadmills and weights",
  },
  calmRoom: {
    src: "https://images.unsplash.com/photo-1584132915807-fd1f5fbc078f?auto=format&fit=crop&w=1200&q=80",
    alt: "A calm, sunlit bedroom set for a home massage session",
  },
  poolTerrace: {
    src: "https://images.unsplash.com/photo-1576013551627-0cc20b96c2a7?auto=format&fit=crop&w=1200&q=80",
    alt: "A quiet pool terrace with sun loungers and greenery",
  },
};

/** Sample cover photo per provider, matched to their main service. */
export const PROVIDER_COVERS: Record<string, { src: string; alt: string }> = {
  ama: IMAGES.backHands,
  kofi: IMAGES.gym,
  akosua: IMAGES.hotStones,
  yaw: IMAGES.neckHands,
  efua: IMAGES.oilHands,
  kwame: IMAGES.calmPool,
  abena: IMAGES.spaStillLife,
};

/** Sample photo per service, used on the services guide and story chips. */
export const SERVICE_IMAGES: Record<string, { src: string; alt: string }> = {
  Swedish: IMAGES.backHands,
  "Deep Tissue": IMAGES.neckHands,
  Sports: IMAGES.gym,
  Aromatherapy: IMAGES.oilHands,
  Reflexology: IMAGES.calmRoom,
  "Hot Stone": IMAGES.hotStones,
  Prenatal: IMAGES.spaStillLife,
};

export interface ServiceGuide {
  service: string;
  group: "Relaxation" | "Recovery";
  blurb: string;
  bestFor: string;
}

export const SERVICE_GUIDE: ServiceGuide[] = [
  {
    service: "Swedish",
    group: "Relaxation",
    blurb:
      "Long, gentle strokes that help the whole body unwind. The classic relaxation massage.",
    bestFor: "First-timers, stress relief, a calm hour after a long week.",
  },
  {
    service: "Aromatherapy",
    group: "Relaxation",
    blurb:
      "Swedish-style massage with calming essential oils chosen for relaxation.",
    bestFor: "Sleep, stress and anyone who likes scented oils.",
  },
  {
    service: "Hot Stone",
    group: "Relaxation",
    blurb:
      "Warm, smooth stones placed and glided along the back to melt tension away.",
    bestFor: "Deep relaxation and stiff muscles that need warmth.",
  },
  {
    service: "Prenatal",
    group: "Relaxation",
    blurb:
      "Gentle, safe massage for expectant mothers, always at a pace you are comfortable with.",
    bestFor: "Pregnancy aches, swollen feet and rest.",
  },
  {
    service: "Deep Tissue",
    group: "Recovery",
    blurb:
      "Slow, firm pressure that reaches the deeper layers of muscle.",
    bestFor: "Knots, chronic stiffness and long-standing aches.",
  },
  {
    service: "Sports",
    group: "Recovery",
    blurb:
      "Targeted work for muscles that train hard — before or after sport.",
    bestFor: "Gym-goers, footballers and anyone recovering from training.",
  },
  {
    service: "Reflexology",
    group: "Recovery",
    blurb:
      "Focused pressure on the feet, based on the idea that foot points connect to the rest of the body.",
    bestFor: "Tired feet, long days standing and gentle recovery.",
  },
];

export interface Faq {
  q: string;
  a: string;
}

export const FAQS: Faq[] = [
  {
    q: "Is Asomdwoe free for customers?",
    a: "Yes. Customers browse, search and send contact requests for free. Massage payments are arranged directly between you and the therapist, never on the platform.",
  },
  {
    q: "What does the Verified badge mean?",
    a: "A verified therapist has passed all three checks: phone verified, identity verified (Ghana Card, passport or driving licence reviewed by our team) and profile verified. Profiles without the badge are clearly marked 'Verification pending'.",
  },
  {
    q: "Will the therapist see my phone number?",
    a: "No. Your number is never shown. The therapist sees only your first name, your message and your preferred time, and replies through the platform.",
  },
  {
    q: "What is an arrangement?",
    a: "An arrangement is the combination you want for your session — for example Male → Female, or a group booking with two therapists. Pick it in the search filters and we only show providers who fit.",
  },
  {
    q: "Can I book a session for two people?",
    a: "Yes. Choose a group arrangement such as '1 male + 1 female' or '2 females' in the filters, then send a contact request to each therapist and agree a shared time.",
  },
  {
    q: "How much does a massage cost?",
    a: "Every provider lists their own prices in Ghana cedis on their profile. Agree the price with the therapist before the session — the listed price is what they charge.",
  },
  {
    q: "How do I become a provider?",
    a: "Register, verify your phone and ID, pay the $10/month subscription and create your profile. Your listing appears once your ID is approved.",
  },
  {
    q: "How do I report a problem?",
    a: "Every profile has a Report button. Reports are reviewed by a person, reporters stay anonymous, and serious reports may be shared with the police where the law requires it.",
  },
  {
    q: "Can I cancel a request?",
    a: "Yes, at any time before it is confirmed. Once a session is agreed, please cancel at least 3 hours before the start time.",
  },
  {
    q: "Is this a real booking site?",
    a: "No — this is a demo. All providers, prices and content here are samples. No real bookings or payments are made.",
  },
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
    verification: { phone: true, identity: true, profile: true },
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
    verification: { phone: true, identity: true, profile: true },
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
    verification: { phone: true, identity: true, profile: true },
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
    verification: { phone: true, identity: false, profile: false },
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
    verification: { phone: true, identity: true, profile: true },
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
    verification: { phone: true, identity: true, profile: true },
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
    verification: { phone: true, identity: false, profile: false },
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

/** Lowest session price — the single "from" price shown on feed cards. */
export function startingPrice(p: Provider): string {
  return `GH₵${Math.min(...p.services.map((s) => s.price))}`;
}

export function formatGHS(n: number): string {
  return `GH₵${n}`;
}

/** Customer account storage (demo, browser localStorage only). */
export const CUSTOMER_KEY = "asomdwoe-customer-account";

export interface CustomerAccount {
  firstName: string;
  area: string;
  phone: string;
  createdAt: string;
}

/** Sample price range for a service across the sample providers. */
export function servicePriceRange(service: string): string | null {
  const prices = PROVIDERS.flatMap((p) =>
    p.services.filter((s) => s.service === service).map((s) => s.price)
  );
  if (prices.length === 0) return null;
  const min = Math.min(...prices);
  const max = Math.max(...prices);
  return min === max ? `GH₵${min}` : `GH₵${min} - GH₵${max}`;
}
