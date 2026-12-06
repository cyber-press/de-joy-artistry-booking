// ─────────────────────────────────────────────────────────────────────────────
// THE SPIN FILE. This is the only file you edit to turn this template into a
// new client's site. Brand, owner, WhatsApp, colours and the whole booking
// flow (packages, steps, options) for the chosen industry live here.
// See SPIN-UP.md at the repo root for the full spin checklist.
// ─────────────────────────────────────────────────────────────────────────────

export type Industry = "nails" | "chef";

export type Choice = { name: string; description: string; image: string; price?: number };

export const client = {
  // Pick the industry preset: "nails" (beauty / nail tech) or "chef"
  // (private chef, meal prep, catering). Everything below follows from it.
  industry: "chef" as Industry,

  brandName: "AMAKA'S KITCHEN",
  brandShort: "AMAKA'S",
  brandSuffix: "KITCHEN",
  ownerName: "Amaka",
  businessType: "Private Chef & Catering",
  city: "Abuja",
  country: "Nigeria",

  // Digits only, with country code. whatsappDisplay is how it is printed.
  whatsappNumber: "2347087777511",
  whatsappDisplay: "+234 708 777 7511",

  // Brand palette. Applied to the site at startup; the same values are the
  // defaults in src/styles.css (:root) so the first paint matches.
  theme: {
    brand: "#9a3b26",
    brandDeep: "#33150d",
    brandSoft: "#e0a387",
    ink: "#2b211c",
    bg: "#faf5ef",
    bgSoft: "#f6ead9",
  },
};

export type SpinPreset = {
  steps: string[];
  services: Choice[];
  shapes: string[];
  lengths: string[];
  lengthHints: string[];
  designs: Choice[];
  swatches: string[];
  swatchHex: string[];
  finishLabel: string;
  finishTitle: string;
  finishPlaceholder: string;
  defaultService: string;
  defaults: { shape: string; length: string; design: string; colour: string };
  showShapeVisuals: boolean;
  summaryStatus: string;
  footerBlurb: string;
  finishStyle: "swatches" | "chips";
  reservations?: {
    image: string;
    lunch: string[];
    dinner: string[];
    party: string[];
    seating: string[];
    occasions: string[];
  };
  footerCta: { label: string; heading: string; button: string };
  footerInfo?: { title: string; lines: string[] };
  requestNoun: string;
  referenceLine: string;
  notesPlaceholder: string;
  panels: { title: string; text: string }[];
  storeNav: { label: string; handle: string }[];
  fallbackCategories: string[];
  collectionBlurbA: string;
  collectionBlurbB: string;
  productBlurb: string;
};

const img = (id: string, w = 1000) =>
  `https://images.unsplash.com/${id}?auto=format&fit=crop&w=${w}&q=84`;

const nailsPreset: SpinPreset = {
  steps: ["Service", "Shape", "Length", "Design", "Date", "Details"],
  services: [
    { name: "Manicure", description: "Nail care, shaping and polish", image: img("photo-1604654894610-df63bc536371", 1200) },
    { name: "Pedicure", description: "Restorative care for polished toes", image: img("photo-1519014816548-bf5fe059798b") },
    { name: "Acrylic", description: "Custom sculpted extensions", image: img("photo-1604902396830-aca29e19b067") },
    { name: "Gel", description: "Glossy and long-lasting colour", image: img("photo-1610992015732-2449b76344bc") },
    { name: "Press-ons", description: "Reusable sets made for you", image: img("photo-1632345031435-8727f6897d53") },
    { name: "Removal", description: "Gentle professional removal", image: img("photo-1619451334792-150fd785ee74") },
    { name: "Refill", description: "A fresh fill and flawless finish", image: img("photo-1604654894610-df63bc536371", 1200) },
    { name: "Nail art", description: "Bespoke art and details", image: img("photo-1607779097040-26e80aa78e66") },
  ],
  shapes: ["Square", "Almond", "Oval", "Coffin", "Stiletto", "Round"],
  lengths: ["Short", "Medium", "Long", "Extra-long"],
  lengthHints: ["Easy everyday wear", "Balanced and versatile", "More room for art", "Maximum impact"],
  designs: [
    { name: "French", description: "Timeless", image: img("photo-1604654894610-df63bc536371", 1200) },
    { name: "Chrome", description: "Reflective", image: img("photo-1610992015732-2449b76344bc", 900) },
    { name: "Cat-eye", description: "Dimensional", image: img("photo-1632345031435-8727f6897d53", 900) },
    { name: "Ombre", description: "Soft blend", image: img("photo-1607779097040-26e80aa78e66", 900) },
    { name: "Glitter", description: "Sparkle", image: img("photo-1612887390768-f29b5c7f5c26", 900) },
    { name: "Freestyle", description: "Artist-led", image: img("photo-1604902396830-aca29e19b067", 900) },
  ],
  swatches: ["Nude", "Pink", "Red", "Burgundy", "Black", "Purple", "Blue", "Gold"],
  swatchHex: ["#e9d3c3", "#efa0bc", "#bf234b", "#75233e", "#171417", "#765197", "#4b688e", "#d1aa4f"],
  finishLabel: "Colour",
  finishTitle: "Colour direction",
  finishPlaceholder: "Or describe your preferred colour",
  defaultService: "Gel",
  defaults: { shape: "Almond", length: "Medium", design: "Cat-eye", colour: "Burgundy" },
  showShapeVisuals: true,
  summaryStatus: "Appointment draft",
  finishStyle: "swatches",
  footerBlurb: "Bespoke nail artistry shaped around your style, your moment, and the confidence you want to carry.",
  footerCta: { label: "PERSONAL ARTISTRY, THOUGHTFULLY CREATED", heading: "Your next signature set starts here.", button: "Build your appointment" },
  requestNoun: "appointment",
  referenceLine: "I can share reference photos of the design here in this chat.",
  notesPlaceholder: "Describe your colour, details, occasion or inspiration...",
  panels: [
    { title: "Select a service", text: "What would you like to book?" },
    { title: "Choose a shape", text: "Select the closest shape to your preferred look." },
    { title: "Choose a length", text: "You can adjust the exact length during consultation." },
    { title: "Choose your design", text: "Pick a direction and colour, then add more detail later." },
  ],
  storeNav: [
    { label: "Nail care", handle: "nail-care" },
    { label: "Press-ons", handle: "press-ons" },
  ],
  fallbackCategories: ["Nail care", "Press-ons", "Beauty tools"],
  collectionBlurbA: "Salon-worthy artistry, sized for you and designed to wear beautifully.",
  collectionBlurbB: `Explore every ${client.brandShort} nail variation, from refined neutrals to expressive statement finishes.`,
  productBlurb: `A ${client.brandShort} nail variation selected for a polished, confident finish.`,
};

const chefPreset: SpinPreset = {
  steps: ["Package", "Guests", "Style", "Menu", "Date", "Details"],
  services: [
    { name: "Private Dinner", description: "A chef cooks for you in your home", image: img("photo-1600891964092-4316c288032e"), price: 3800000 },
    { name: "Meal Prep Week", description: "A week of meals, planned and prepared", image: img("photo-1547592180-85f173990554"), price: 8500000 },
    { name: "Catering Event", description: "Weddings, parties and corporate events", image: img("photo-1555244162-803834f70033"), price: 15000000 },
    { name: "Tasting Experience", description: "A multi-course chef's tasting at home", image: img("photo-1432139555190-58524dae6a55"), price: 4500000 },
    { name: "Cooking Class", description: "Hands-on lessons in your kitchen", image: img("photo-1556910103-1c02745aae4d"), price: 3000000 },
    { name: "Family Plan", description: "Recurring family meals, handled weekly", image: img("photo-1546069901-ba9599a7e63c"), price: 12000000 },
  ],
  shapes: ["2 guests", "4 guests", "6 guests", "8 guests", "10 guests", "10+ guests"],
  lengths: ["At your home", "Chef's table", "Drop-off only", "Full service"],
  lengthHints: ["We cook in your kitchen", "An intimate seated experience", "Prepared and delivered ready", "Staff, setup and cleanup included"],
  designs: [
    { name: "West African Classics", description: "Egusi, jollof and home favourites", image: img("photo-1604329760661-e71dc83f8f26", 900) },
    { name: "Continental", description: "Steaks, pastas and classics", image: img("photo-1504674900247-0877df9cc836", 900) },
    { name: "Grills & BBQ", description: "Skewers, platters and smoke", image: img("photo-1555939594-58d7cb561ad1", 900) },
    { name: "Seafood", description: "Prawns, fish and coastal dishes", image: img("photo-1559742811-822873691df8", 900) },
    { name: "Plant-Based", description: "Vibrant vegetarian and vegan menus", image: img("photo-1512621776951-a57141f2eefd", 900) },
    { name: "Desserts & Patisserie", description: "Sweet finishes and dessert tables", image: img("photo-1551024506-0bccd828d307", 900) },
  ],
  swatches: ["No restrictions", "Vegetarian", "Vegan", "Halal", "Gluten-free", "Extra spicy", "Mild", "No seafood"],
  swatchHex: ["#e9d3c3", "#efa0bc", "#bf234b", "#75233e", "#171417", "#765197", "#4b688e", "#d1aa4f"],
  finishLabel: "Dietary",
  finishTitle: "Dietary needs",
  finishPlaceholder: "Or describe any dietary needs",
  defaultService: "Private Dinner",
  defaults: { shape: "4 guests", length: "At your home", design: "West African Classics", colour: "No restrictions" },
  showShapeVisuals: false,
  summaryStatus: "Booking draft",
  finishStyle: "chips",
  reservations: {
    image: img("photo-1552566626-52f8b828add9"),
    lunch: ["12:00 PM", "12:30 PM", "1:00 PM", "1:30 PM", "2:00 PM", "2:30 PM", "3:00 PM"],
    dinner: ["5:00 PM", "5:30 PM", "6:00 PM", "6:30 PM", "7:00 PM", "7:30 PM", "8:00 PM", "8:30 PM", "9:00 PM"],
    party: ["1 guest", "2 guests", "3 guests", "4 guests", "5 guests", "6 guests", "7 guests", "8 guests", "9 guests", "10 guests", "10+ guests"],
    seating: ["No preference", "Indoor", "Outdoor", "Chef's counter", "Private room"],
    occasions: ["Just a meal", "Birthday", "Anniversary", "Date night", "Business meal", "Family gathering"],
  },
  footerBlurb: "Private chef experiences shaped around your table, your people, and the food you love.",
  footerCta: { label: "PERSONAL COOKING, THOUGHTFULLY PREPARED", heading: "Your next gathering starts here.", button: "Build your booking" },
  footerInfo: {
    title: "Visit & hours",
    lines: [
      "Abuja · at your home, or our chef's table",
      "Lunch · 12:00 PM to 3:00 PM",
      "Dinner · 5:00 PM to 9:00 PM",
      "Orders taken daily, confirmed personally",
    ],
  },
  requestNoun: "booking",
  referenceLine: "I can share menu ideas and references here in this chat.",
  notesPlaceholder: "Describe your occasion, venue, dishes you love, or anything we should know...",
  panels: [
    { title: "Select a package", text: "What would you like to book?" },
    { title: "How many guests", text: "Select the closest guest count for your booking." },
    { title: "Choose a service style", text: "You can adjust the exact setup during consultation." },
    { title: "Choose your menu", text: "Pick a menu direction, then add more detail later." },
  ],
  storeNav: [
    { label: "Meal plans", handle: "meal-plans" },
    { label: "Trays & platters", handle: "trays-platters" },
  ],
  fallbackCategories: ["Meal plans", "Trays & platters", "Experiences"],
  collectionBlurbA: "Chef-crafted platters and trays, made to order for your table or event.",
  collectionBlurbB: `Explore everything from ${client.brandShort}, from weekly meal plans to full event catering.`,
  productBlurb: `A ${client.brandShort} favourite, prepared fresh to order.`,
};

export const booking: SpinPreset = client.industry === "chef" ? chefPreset : nailsPreset;

// Starter catalogue used when the store has no backend yet (the live
// catalogue lives in the database seed, server/schema.sql, and is then
// managed in the admin). Tuple shape:
// [id, title, slug, short description, price in kobo, category, image]
export const CHEF_CATALOG: [string, string, string, string, number, string, string][] = [
  ["10000000-0000-4000-8000-000000000001", "Meal Prep Week Plan", "meal-prep-week-plan", "Five days of lunches and dinners, planned, cooked and packed.", 8500000, "Meal plans", img("photo-1547592180-85f173990554", 1200)],
  ["10000000-0000-4000-8000-000000000002", "Private Dinner for Two", "private-dinner-for-two", "A chef cooks a three-course dinner in your home.", 12000000, "Experiences", img("photo-1600891964092-4316c288032e", 1200)],
  ["10000000-0000-4000-8000-000000000003", "Egusi & Pounded Yam Set", "egusi-pounded-yam-set", "Rich egusi soup with assorted meats, served with pounded yam.", 3800000, "Trays & platters", img("photo-1604329760661-e71dc83f8f26", 1200)],
  ["10000000-0000-4000-8000-000000000004", "Signature Grill Platter", "signature-grill-platter", "Skewers, wings and grilled vegetables with house sauces.", 6000000, "Trays & platters", img("photo-1555939594-58d7cb561ad1", 1200)],
  ["10000000-0000-4000-8000-000000000005", "Celebration Buffet Tray", "celebration-buffet-tray", "A generous buffet selection for parties and gatherings.", 7500000, "Trays & platters", img("photo-1555244162-803834f70033", 1200)],
  ["10000000-0000-4000-8000-000000000006", "Dessert Box", "dessert-box", "Brownies, sundaes and sweet finishes for six.", 2800000, "Desserts", img("photo-1551024506-0bccd828d307", 1200)],
  ["10000000-0000-4000-8000-000000000007", "Cooking Class Voucher", "cooking-class-voucher", "A hands-on private lesson in your own kitchen.", 5000000, "Experiences", img("photo-1556910103-1c02745aae4d", 1200)],
];

// Apply the brand palette as CSS variables (defaults in styles.css match).
if (typeof document !== "undefined") {
  const root = document.documentElement.style;
  root.setProperty("--brand", client.theme.brand);
  root.setProperty("--brand-deep", client.theme.brandDeep);
  root.setProperty("--brand-soft", client.theme.brandSoft);
  root.setProperty("--ink", client.theme.ink);
  root.setProperty("--bg", client.theme.bg);
  root.setProperty("--bg-soft", client.theme.bgSoft);
}
