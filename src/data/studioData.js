export const STUDIO_CONFIG = {
  name: "Forma Atelier",
  edition: "Architectural Pro Studio",
  tagline: "Bespoke Residential, Villa & Commercial Interiors",
  whatsappNumber: "919834009898",
  rawPhone: "9834009898",
  displayPhone: "+91 98340 09898",
  cities: "Pune • Mumbai • Lonavala",
  address: "Studio 402, Design Quarter, Koregaon Park, Pune",
  timings: "Mon – Sat: 10:00 AM – 7:30 PM",
  rating: "4.9",
  projectsDelivered: "120+",
  warranty: "10-Year",
};

export const PORTFOLIO_FILTERS = [
  "All",
  "Residential",
  "Villa",
  "Commercial",
  "Kitchen & Living",
];

export const PROJECTS = [
  {
    id: "sunday-house",
    title: "The Walnut Residence",
    location: "Koregaon Park, Pune",
    category: "Residential",
    area: "2,650 sq.ft",
    timeline: "14 Weeks",
    budgetTier: "₹28L – ₹34L",
    materials: "Burma Teak, Travertine Stone, Brushed Brass",
    summary:
      "A warm 4BHK sanctuary balancing fluted walnut panelling, Italian travertine dining surfaces, and soft indirect cove lighting.",
    image:
      "https://images.unsplash.com/photo-1618221195710-dd6b41faaea6?auto=format&fit=crop&w=1200&q=85",
  },
  {
    id: "stillwater-villa",
    title: "Stillwater Hill Villa",
    location: "Lonavala, MH",
    category: "Villa",
    area: "4,400 sq.ft",
    timeline: "20 Weeks",
    budgetTier: "₹52L – ₹65L",
    materials: "Kota Stone, Lime Plaster, Cane & Linen",
    summary:
      "An expansive monsoon-ready weekend villa with double-height living glass walls, handcrafted stone floors, and serene courtyard decks.",
    image:
      "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=1200&q=85",
  },
  {
    id: "bandra-suite",
    title: "Skyline Apt. No. 8",
    location: "Bandra West, Mumbai",
    category: "Residential",
    area: "1,750 sq.ft",
    timeline: "12 Weeks",
    budgetTier: "₹22L – ₹26L",
    materials: "Oak Veneer, Micro-Concrete, Smoked Glass",
    summary:
      "Contemporary sea-facing 3BHK designed with seamless concealed wardrobes, curved plaster arches, and warm bronze hardware.",
    image:
      "https://images.unsplash.com/photo-1600566753086-00f18fb6b3ea?auto=format&fit=crop&w=1200&q=85",
  },
  {
    id: "noir-kitchen",
    title: "The Obsidian Kitchen",
    location: "Baner, Pune",
    category: "Kitchen & Living",
    area: "1,450 sq.ft",
    timeline: "8 Weeks",
    budgetTier: "₹14L – ₹18L",
    materials: "Matte Charcoal Acrylic, Quartzite Island, Hettich",
    summary:
      "An entertainer's open kitchen with a monolithic veined island, pocket appliance garage, and warm brass pendant lighting.",
    image:
      "https://images.unsplash.com/photo-1556911220-bff31c812dba?auto=format&fit=crop&w=1200&q=85",
  },
  {
    id: "atelier-office",
    title: "Kala Executive Studio",
    location: "Lower Parel, Mumbai",
    category: "Commercial",
    area: "3,100 sq.ft",
    timeline: "11 Weeks",
    budgetTier: "₹36L – ₹44L",
    materials: "Acoustic Wood Slats, Terrazzo, Fluted Glass",
    summary:
      "A boutique architectural workspace blending acoustic privacy pods, a sculptural marble reception, and warm biophilic lounge zones.",
    image:
      "https://images.unsplash.com/photo-1497366216548-37526070297c?auto=format&fit=crop&w=1200&q=85",
  },
  {
    id: "calm-master",
    title: "Sandstone Master Suite",
    location: "Kalyani Nagar, Pune",
    category: "Kitchen & Living",
    area: "2,100 sq.ft",
    timeline: "10 Weeks",
    budgetTier: "₹19L – ₹24L",
    materials: "Natural Linen, Bouclé, Warm White Oak",
    summary:
      "A tranquil bedroom & walk-in dressing suite built around acoustic calm, layered dimmable lighting, and bespoke upholstered millwork.",
    image:
      "https://images.unsplash.com/photo-1616486338812-3dadae4b4ace?auto=format&fit=crop&w=1200&q=85",
  },
];

export const ESTIMATOR_SPACES = [
  { id: "2bhk", label: "2 BHK Home", baseLakhs: 6.5, weeks: "8–10 Weeks" },
  { id: "3bhk", label: "3 BHK Home", baseLakhs: 9.5, weeks: "10–14 Weeks" },
  { id: "villa", label: "4 BHK / Villa", baseLakhs: 16.5, weeks: "16–22 Weeks" },
  { id: "office", label: "Office / Commercial", baseLakhs: 12.0, weeks: "10–14 Weeks" },
];

export const ESTIMATOR_TIERS = [
  {
    id: "essential",
    label: "Essential Modern",
    sub: "Clean laminates, Hettich fittings, matte finish",
    multiplier: 1.0,
  },
  {
    id: "signature",
    label: "Signature Luxury",
    sub: "Acrylic / PU finishes, veneers, designer lighting",
    multiplier: 1.4,
  },
  {
    id: "bespoke",
    label: "Bespoke Turnkey",
    sub: "Italian marble, custom teak furniture, automation",
    multiplier: 1.9,
  },
];

export const ESTIMATOR_SCOPES = [
  { id: "kitchen", label: "Modular Kitchen", addLakhs: 2.2 },
  { id: "wardrobes", label: "Wardrobes & Storage", addLakhs: 2.0 },
  { id: "ceiling", label: "False Ceiling & Lighting", addLakhs: 1.4 },
  { id: "living", label: "Living & TV Wall Unit", addLakhs: 1.5 },
  { id: "paint", label: "Wall Panelling & Painting", addLakhs: 1.1 },
];

export const PROCESS_STEPS = [
  {
    step: "01",
    title: "Site Visit & Brief",
    duration: "Week 1",
    copy: "We measure your space, study natural light, and align on your lifestyle, taste, and target budget.",
  },
  {
    step: "02",
    title: "3D Renders & Material Board",
    duration: "Weeks 2–4",
    copy: "Walk through photorealistic 3D views of every room and touch actual wood, stone, and fabric samples.",
  },
  {
    step: "03",
    title: "Factory Precision Execution",
    duration: "Weeks 5–12",
    copy: "Dedicated site supervisor, weekly WhatsApp progress photos, and zero-mess modular installation.",
  },
  {
    step: "04",
    title: "Styling & 10-Yr Warranty",
    duration: "Handover",
    copy: "Deep-cleaned turnkey handover complete with soft furnishings and a 10-year modular warranty.",
  },
];

export const REVIEWS = [
  {
    name: "Nikhil & Shreya Joshi",
    project: "3 BHK • Baner, Pune",
    quote:
      "The budget estimator gave us realistic numbers upfront, and the final handover matched the 3D renders down to the brass handles.",
  },
  {
    name: "Dr. Aditya Kulkarni",
    project: "4 BHK Villa • Koregaon Park",
    quote:
      "Weekly WhatsApp site updates meant I never had to chase contractors. Delivered 4 days ahead of our housewarming.",
  },
  {
    name: "Meera & Kabir Shah",
    project: "Sea-View 3 BHK • Bandra West",
    quote:
      "Warm, calm, and zero clutter. Guests always ask how our apartment feels so much bigger than before.",
  },
];

export const QUICK_QUERIES = [
  "Hi Forma Atelier, I want to book a free site visit.",
  "Hi, can you share sample 3D designs & pricing for a 3 BHK?",
  "Hi, I need only Modular Kitchen + Wardrobes quote.",
  "Hi, do you take turnkey Villa / Commercial interior projects?",
];

export function buildWhatsAppUrl(message) {
  return `https://wa.me/${STUDIO_CONFIG.whatsappNumber}?text=${encodeURIComponent(message)}`;
}
