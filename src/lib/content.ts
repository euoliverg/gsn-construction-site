import { PROJECT_PHOTOS, type ProjectPhoto } from "./projects";

/**
 * Verified business information. Only facts already published by
 * GSN Construction are used here — no invented ratings, years, licenses or
 * guarantees. Add new claims only when the owner confirms them.
 */
export const COMPANY = {
  legalName: "GSN Construction LLC",
  name: "GSN Construction",
  owner: "Gilberto da Silva Neto",
  phones: [
    { label: "(425) 269-9024", href: "tel:+14252699024", e164: "+14252699024" },
    { label: "(425) 766-4127", href: "tel:+14257664127", e164: "+14257664127" },
  ],
  email: "dkgge@hotmail.com",
  city: "Seattle",
  region: "WA",
  serviceArea: "Seattle, Washington & surrounding areas",
};
export const PRIMARY_PHONE = COMPANY.phones[0];

export const photo = (id: string): ProjectPhoto => {
  const p = PROJECT_PHOTOS.find((x) => x.id === id);
  if (!p) throw new Error(`Unknown project photo: ${id}`);
  return p;
};

export type ServiceSlug =
  | "roofing"
  | "bathroom-remodeling"
  | "tile-installation"
  | "flooring"
  | "exterior-repairs"
  | "windows"
  | "doors"
  | "painting"
  | "landscaping";

export interface Service {
  slug: ServiceSlug;
  title: string;
  summary: string;
  body: string;
  points: string[];
  /** id from PROJECT_PHOTOS — only real GSN project photos are used */
  image?: string;
  gallery?: string[];
}

export const SERVICES: Service[] = [
  {
    slug: "roofing",
    title: "Roofing",
    summary: "Roof installation and repair built for Washington's demanding weather.",
    body: "From the deck up, roofing work is planned to keep your home dry and protected through the Pacific Northwest seasons. Old material is removed down to the deck, underlayment is installed, and the new roof is finished with clean ridge and valley details.",
    points: ["Tear-off down to the roof deck", "Synthetic underlayment installation", "Shingle installation with hip, ridge and valley detailing"],
    image: "roofing-03",
    gallery: ["roofing-03", "roofing-04", "roofing-01", "roofing-02"],
  },
  {
    slug: "bathroom-remodeling",
    title: "Bathroom Remodeling",
    summary: "Showers, tubs and full bathrooms remodeled around comfort and function.",
    body: "Bathroom remodels are handled from waterproofing to the final tile, with attention to the details that matter in a wet space — the shower pan, membranes, niches and clean grout lines.",
    points: ["Walk-in and tiled showers", "Tub surrounds and freestanding tubs", "Waterproofing and shower pan preparation"],
    image: "shower-31",
    gallery: ["shower-31", "bathroom-26", "shower-06", "shower-30"],
  },
  {
    slug: "tile-installation",
    title: "Tile Installation",
    summary: "Precise tile work for showers, backsplashes, fireplaces and floors.",
    body: "Tile is where craftsmanship shows. Layouts are planned before the first piece is set — subway, herringbone, mosaic, large-format and plank tile, finished with straight lines and consistent spacing.",
    points: ["Shower walls, niches and benches", "Kitchen backsplashes", "Fireplace surrounds and accent walls"],
    image: "kitchen-13",
    gallery: ["kitchen-13", "fireplace-17", "shower-20", "shower-21"],
  },
  {
    slug: "flooring",
    title: "Flooring",
    summary: "Professional flooring installation and upgrades for residential interiors.",
    body: "New flooring changes how a whole room feels. Surfaces are prepared properly before installation so the finished floor sits flat, looks clean and lasts.",
    points: ["Tile and large-format flooring", "Surface preparation before install", "Residential interiors"],
    image: "flooring-27",
  },
  {
    slug: "exterior-repairs",
    title: "Exterior Repairs & Siding",
    summary: "Structural wall repairs, framing and siding — fixed properly, not covered up.",
    body: "When old siding hides rotted sheathing or framing, the damaged section is cut out and the wall is rebuilt from the studs out, then finished with new siding and trim.",
    points: ["Rot and structural damage repair", "New framing and sheathing", "Siding and trim finishing"],
    image: "exterior-siding-03",
    gallery: ["exterior-siding-03", "exterior-siding-01", "exterior-framing-01", "exterior-damage-01"],
  },
  {
    slug: "windows",
    title: "Window Installation",
    summary: "Window installation and replacement for comfort, efficiency and curb appeal.",
    body: "Openings are prepared with a proper weather barrier before the new window is set, then trimmed for a finished look inside and out.",
    points: ["Window replacement", "Weather barrier preparation", "Interior and exterior trim"],
    image: "window-02",
    gallery: ["window-02", "window-01"],
  },
  {
    slug: "doors",
    title: "Door Installation",
    summary: "Door installation and replacement for security, function and appearance.",
    body: "Interior and exterior doors installed to open, close and seal the way they should — a simple upgrade that improves everyday use and the look of your home.",
    points: ["Interior doors", "Exterior doors", "Replacement and new installation"],
  },
  {
    slug: "painting",
    title: "Interior & Exterior Painting",
    summary: "Painting that refreshes, protects and transforms your property.",
    body: "Careful preparation is what makes paint last. Surfaces are prepped before painting for a clean, even finish on interior rooms and exterior walls.",
    points: ["Interior painting", "Exterior painting", "Surface preparation"],
  },
  {
    slug: "landscaping",
    title: "Landscaping",
    summary: "Outdoor improvements for cleaner, more functional and attractive spaces.",
    body: "Outdoor improvements that make your property easier to enjoy and better looking from the street.",
    points: ["Outdoor improvements", "Cleaner, more functional spaces", "Curb appeal"],
  },
];

export const SERVICE_OPTIONS = [
  ...SERVICES.map((s) => ({ value: s.slug, label: s.title })),
  { value: "multiple", label: "Multiple services" },
  { value: "other", label: "Something else" },
];

/** The four advantages already stated on the company's site. */
export const ADVANTAGES = [
  { title: "Direct Communication", text: "Work directly with the contractor responsible for your project." },
  { title: "One Team, Many Services", text: "One company for several home improvement needs." },
  { title: "Attention to Detail", text: "Every project is approached with care and attention to craftsmanship." },
  { title: "Clear Estimates", text: "Straightforward project discussions and estimates before work begins." },
];

export const PROCESS = [
  { title: "Contact Our Team", text: "Call us or send the estimate form with a few details about your project." },
  { title: "Discuss Your Project", text: "We talk through what you want to improve and review the scope together." },
  { title: "Receive Your Estimate", text: "You get a clear estimate so you know what to expect before work begins." },
  { title: "Move Forward", text: "When you're ready, we schedule the work and get started." },
];

/** Curated, real GSN project photos for the homepage portfolio. */
export const FEATURED_WORK = ["shower-31", "kitchen-13", "roofing-03", "bathroom-26", "exterior-siding-03", "shower-06", "shower-20", "window-02", "roofing-04"];

export const WORK_CATEGORIES = ["All", "Bathroom", "Kitchen", "Roofing", "Exterior", "Fireplace", "Flooring", "Windows"] as const;
