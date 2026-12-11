/* Storefront Index — single source of truth for the ten businesses.
   Prices, queue counts and wait times are sample values for the preview. */
window.STOREFRONTS = [
  {
    id: "ade-cutz",
    n: "01",
    name: "ADE'$ CUTZ",
    category: "grooming",
    categoryLabel: "Campus Barbershop",
    city: "ife",
    cityLabel: "Ife",
    theme: "dark",
    art: "pole",
    location: "PG Hall, Obafemi Awolowo University, Ife, Osun",
    mapsQuery: "PG Hall Obafemi Awolowo University Ife Osun",
    hours: "Mon–Sat · open 24 hours",
    opening: "24 / 7",
    headline: ["The chair", "never <em>closes</em>."],
    lede: "A 24-hour campus chair with no mystery pricing. Pick a tier, see the wait, and join the queue before you leave your hostel.",
    hud: [
      { k: "Door", v: "Open 24h" },
      { k: "Chair queue", v: "Live · 2 cuts" },
      { k: "Est. wait", v: "18 min" }
    ],
    priceLabel: "Cut price",
    durationLabel: "Chair time",
    items: [
      { name: "Student Classic", price: "₦1,800", duration: "30 min", detail: "Scissor cut, clean neckline, campus pace." },
      { name: "Signature Fade", price: "₦2,500", duration: "40 min", detail: "Skin fade with a razored edge and hot towel." },
      { name: "Fade + Beard", price: "₦3,200", duration: "55 min", detail: "Full fade, beard shape, line-up and finish." }
    ],
    primary: { label: "Book Cut / Join Queue", type: "drawer" },
    secondary: { label: "View Price Tiers", type: "focus" },
    contactLabel: "Ask about a cut"
  },
  {
    id: "kalexmi-cuts",
    n: "02",
    name: "Kalexmi Cuts",
    category: "grooming",
    categoryLabel: "Neighbourhood Barbershop",
    city: "ife",
    cityLabel: "Ife",
    theme: "dark",
    art: "fade",
    location: "Damico, Ife, Osun",
    mapsQuery: "Damico Ife Osun",
    hours: "Mon–Sun · 9:00–21:00",
    instagram: "https://www.instagram.com/kalexmi_cuts?igsh=bmN5bnA4NmZ1cXoy",
    opening: "09–21",
    headline: ["A neighbourhood", "cut, made", "<em>editorial</em>."],
    lede: "Damico's quiet standard for shape and finish. A style gallery first, a booking second — the cut should be chosen, not rushed.",
    hud: [
      { k: "Studio", v: "Damico" },
      { k: "Style index", v: "12 looks" },
      { k: "Next slot", v: "Today 16:30" }
    ],
    priceLabel: "Style price",
    durationLabel: "Session",
    items: [
      { name: "Buzz + Detailing", price: "₦2,000", duration: "25 min", detail: "Uniform buzz, sharp edges, clean finish." },
      { name: "Textured Crop", price: "₦3,000", duration: "45 min", detail: "Layered top, tapered sides, styled out." },
      { name: "Full Service Cut", price: "₦4,500", duration: "60 min", detail: "Consultation, cut, beard detail and wash." }
    ],
    primary: { label: "Book Appointment", type: "drawer" },
    secondary: { label: "View Instagram", type: "link", href: "https://www.instagram.com/kalexmi_cuts?igsh=bmN5bnA4NmZ1cXoy" },
    contactLabel: "Ask about a style"
  },
  {
    id: "yagi-hairsolution",
    n: "03",
    name: "Yagi_hairsolution",
    category: "grooming",
    categoryLabel: "Hair Care & Styling Service",
    city: "ife",
    cityLabel: "Ife",
    theme: "light",
    art: "silk",
    location: "Obafemi Awolowo University, Ife, Osun",
    mapsQuery: "Obafemi Awolowo University Ife Osun",
    hours: "Open 24 hours",
    whatsapp: "https://wa.me/message/5E4FDE74J4DPE1",
    opening: "24 / 7",
    headline: ["Hair care,", "on your", "<em>clock</em>."],
    lede: "Treatments and styling on campus time. Send a message at any hour and get a plan for your hair, not a queue ticket.",
    hud: [
      { k: "Line", v: "WhatsApp" },
      { k: "Door", v: "Open 24h" },
      { k: "Reply", v: "Within 1h" }
    ],
    priceLabel: "Treatment",
    durationLabel: "Chair time",
    items: [
      { name: "Silk Press", price: "₦6,500", duration: "75 min", detail: "Wash, heat protection and a smooth press." },
      { name: "Deep Steam Treatment", price: "₦8,000", duration: "90 min", detail: "Steam, protein mask and scalp care." },
      { name: "Braids & Styling", price: "₦12,000", duration: "150 min", detail: "Braided set with a finished styling pass." }
    ],
    primary: { label: "Chat on WhatsApp", type: "link", href: "https://wa.me/message/5E4FDE74J4DPE1" },
    secondary: { label: "Explore Treatments", type: "focus" },
    contactLabel: "Message on WhatsApp",
    directExtra: [{ label: "WhatsApp", type: "link", href: "https://wa.me/message/5E4FDE74J4DPE1" }]
  },
  {
    id: "triple-a",
    n: "04",
    name: "Triple A Best of Hair Treat Salon",
    category: "grooming",
    categoryLabel: "Hair Treatment Salon",
    city: "ife",
    cityLabel: "Ife",
    theme: "light",
    art: "steam",
    location: "OAU New Market, Block 11, Shop 8 Zone C, near main car park, Ife, Osun",
    mapsQuery: "OAU New Market Block 11 Shop 8 Zone C Ife Osun",
    hours: "Mon–Sat · 8:00–20:00",
    opening: "08–20",
    headline: ["Treatment", "as ritual,", "<em>not routine</em>."],
    lede: "A market-side salon that treats repair as a process. Choose a treatment, see the hours it takes, then book a chair with a walk-in option.",
    hud: [
      { k: "Zone", v: "Block 11 · C8" },
      { k: "Tier", v: "Signature care" },
      { k: "Walk-ins", v: "Before 11:00" }
    ],
    priceLabel: "Package",
    durationLabel: "In chair",
    items: [
      { name: "Scalp Detox", price: "₦7,500", duration: "60 min", detail: "Cleanse, exfoliate and rebalance the scalp." },
      { name: "Keratin Repair", price: "₦15,000", duration: "120 min", detail: "Protein rebuild for heat-stressed hair." },
      { name: "Treatment + Styling", price: "₦18,000", duration: "150 min", detail: "Full treatment with a finished style." }
    ],
    primary: { label: "Book Treatment", type: "drawer" },
    secondary: { label: "View Packages", type: "focus" },
    contactLabel: "Ask about a treatment"
  },
  {
    id: "fresh-cuts",
    n: "05",
    name: "FRESH CUTS",
    category: "grooming",
    categoryLabel: "Barbershop",
    city: "ife",
    cityLabel: "Ife",
    theme: "dark",
    art: "blade",
    location: "Ife, Osun",
    mapsQuery: "Fresh Cuts barbershop Ife Osun",
    hours: "Open 24 hours",
    opening: "24 / 7",
    headline: ["Precision,", "around", "<em>the clock</em>."],
    lede: "Precision grooming at any hour. Three services, one standard, and a chair that stays warm long after the city sleeps.",
    hud: [
      { k: "Availability", v: "All night" },
      { k: "Standard", v: "Precision" },
      { k: "Response", v: "Direct" }
    ],
    priceLabel: "Service",
    durationLabel: "Session",
    items: [
      { name: "Precision Cut", price: "₦2,000", duration: "30 min", detail: "Clipper and scissor cut with a clean finish." },
      { name: "Skin Fade", price: "₦2,500", duration: "40 min", detail: "Bald fade, sharp line-up, hot towel." },
      { name: "Cut & Beard", price: "₦3,500", duration: "55 min", detail: "Hair and beard shaped as one silhouette." }
    ],
    primary: { label: "Book Grooming", type: "drawer" },
    secondary: { label: "See Services", type: "focus" },
    contactLabel: "Ask about grooming"
  },
  {
    id: "reliable-automotive",
    n: "06",
    name: "Reliable Automotive Repair",
    category: "auto",
    categoryLabel: "Automotive Repair Shop",
    city: "ibadan",
    cityLabel: "Ibadan",
    theme: "dark",
    art: "gauge",
    location: "5 Akobo W Rd, Ibadan, Oyo",
    mapsQuery: "5 Akobo W Rd Ibadan Oyo",
    hours: "Mon–Sat · 8:00–18:00",
    opening: "08–18",
    headline: ["Diagnostics", "before", "<em>guesswork</em>."],
    lede: "Akobo Road's measured approach to repair. A diagnostic first, a written spec second, and a quote that explains the parts before the labour.",
    hud: [
      { k: "Bay", v: "Akobo W Rd" },
      { k: "Diagnostic", v: "45 min" },
      { k: "Quote", v: "Written" }
    ],
    priceLabel: "Service",
    durationLabel: "Bay time",
    items: [
      { name: "Vehicle Diagnostics", price: "₦10,000", duration: "45 min", detail: "Scan, road test and a written fault report." },
      { name: "Full Service", price: "₦35,000", duration: "180 min", detail: "Oil, filters, fluids and a safety check." },
      { name: "Engine Repair", price: "On quote", duration: "1–3 days", detail: "Strip, inspect and quote before any work." }
    ],
    primary: { label: "Request Quote", type: "drawer" },
    secondary: { label: "Repair Services", type: "focus" },
    contactLabel: "Describe the fault"
  },
  {
    id: "auto-fixers",
    n: "07",
    name: "Auto Fixers",
    category: "auto",
    categoryLabel: "Automotive Repair Shop",
    city: "ibadan",
    cityLabel: "Ibadan",
    theme: "dark",
    art: "brake",
    location: "School of Nursing Road, Agodi, Ibadan, Oyo",
    mapsQuery: "School of Nursing Road Agodi Ibadan Oyo",
    hours: "Mon–Sat · 8:00–19:00",
    opening: "08–19",
    headline: ["Repairs with", "a paper", "<em>trail</em>."],
    lede: "Agodi's workshop for brakes, suspension and the maintenance that prevents both from failing. Find the bay on the map, then book the job.",
    hud: [
      { k: "Workshop", v: "Agodi" },
      { k: "Road test", v: "Included" },
      { k: "Parts", v: "Quoted first" }
    ],
    priceLabel: "Job",
    durationLabel: "Bay time",
    items: [
      { name: "Suspension Check", price: "₦12,000", duration: "60 min", detail: "Bushings, shocks and steering inspected." },
      { name: "Oil & Filter", price: "₦18,000", duration: "45 min", detail: "Engine oil, filter and a fluid top-up." },
      { name: "Brake Service", price: "₦25,000", duration: "120 min", detail: "Pads, discs and hydraulic system check." }
    ],
    primary: { label: "Book Repair", type: "drawer" },
    secondary: { label: "Get Directions", type: "link", href: "https://www.google.com/maps/search/?api=1&query=School%20of%20Nursing%20Road%20Agodi%20Ibadan%20Oyo" },
    contactLabel: "Book a bay"
  },
  {
    id: "i2e-autocare",
    n: "08",
    name: "i2e autocare",
    category: "auto",
    categoryLabel: "Automotive Care & Repair Shop",
    city: "ibadan",
    cityLabel: "Ibadan",
    theme: "dark",
    art: "wash",
    location: "Alawo, behind main UBA Bank building, Dugbe, Ibadan, Oyo",
    mapsQuery: "Alawo behind main UBA Bank building Dugbe Ibadan Oyo",
    hours: "Mon–Sat · 8:00–18:30",
    opening: "08–18",
    headline: ["Complete", "care for", "<em>the long haul</em>."],
    lede: "Dugbe's full-care stop behind the UBA building. Wash, diagnostics and scheduled maintenance in one visit, logged for the next one.",
    hud: [
      { k: "Location", v: "Dugbe" },
      { k: "Landmark", v: "Behind UBA" },
      { k: "Service log", v: "Kept" }
    ],
    priceLabel: "Care plan",
    durationLabel: "Visit time",
    items: [
      { name: "Auto Care Wash", price: "₦8,000", duration: "60 min", detail: "Exterior wash, interior clean and tyre care." },
      { name: "Diagnostics", price: "₦12,000", duration: "45 min", detail: "Electronic scan and a mechanic's road test." },
      { name: "Maintenance Plan", price: "₦45,000", duration: "Half day", detail: "Full service, fluids and a recorded check." }
    ],
    primary: { label: "Schedule Service", type: "drawer" },
    secondary: { label: "Auto Care Menu", type: "focus" },
    contactLabel: "Schedule a visit"
  },
  {
    id: "royal-luxury",
    n: "09",
    name: "Royal Luxury Boutique",
    category: "fashion",
    categoryLabel: "Fashion Boutique",
    city: "lagos",
    cityLabel: "Lagos",
    theme: "light",
    art: "gown",
    location: "1st Floor, A24, Block A, Justice Mall, Nnobi Ln, Aro Ologolo Rd, off Lekki–Epe Expressway, Eti-Osa, Lekki, Lagos",
    mapsQuery: "Justice Mall Nnobi Lane Aro Ologolo Road Lekki Lagos",
    hours: "Mon–Sun · 10:00–20:00",
    opening: "10–20",
    headline: ["A lookbook", "in low", "<em>light</em>."],
    lede: "A first-floor showroom in Justice Mall, Lekki. Three pieces shown as lookbook plates, each with its own line, weight and occasion.",
    hud: [
      { k: "Showroom", v: "Justice Mall" },
      { k: "Pieces", v: "Lookbook 01" },
      { k: "Enquiries", v: "Direct" }
    ],
    priceLabel: "Piece",
    durationLabel: "Fitting",
    items: [
      { name: "Structured Blazer", price: "₦120,000", duration: "30 min", detail: "Sharp shoulder, soft lining, office to evening." },
      { name: "Silk Column Gown", price: "₦185,000", duration: "45 min", detail: "Bias-cut silk with a clean column line." },
      { name: "Occasion Set", price: "₦240,000", duration: "60 min", detail: "Coordinated two-piece for a full occasion." }
    ],
    primary: { label: "Explore Lookbook", type: "focus" },
    secondary: { label: "Order Inquiry", type: "drawer" },
    contactLabel: "Ask about a piece"
  },
  {
    id: "lophix",
    n: "10",
    name: "Lophix Boutique",
    category: "fashion",
    categoryLabel: "Clothing Boutique",
    city: "lagos",
    cityLabel: "Lagos",
    theme: "light",
    art: "fold",
    location: "10b Emma Abimbola Cole Street, Lekki, Lagos",
    mapsQuery: "10b Emma Abimbola Cole Street Lekki Lagos",
    hours: "Mon–Sat · 10:00–19:00",
    opening: "10–19",
    headline: ["Everyday", "pieces,", "<em>chosen well</em>."],
    lede: "Lekki's everyday wardrobe stop. Browse by piece, check size and styling notes, then send a quick order with the item already attached.",
    hud: [
      { k: "Rack", v: "Everyday edit" },
      { k: "Sizing", v: "S–XL" },
      { k: "Order", v: "Direct" }
    ],
    priceLabel: "Piece",
    durationLabel: "Fitting",
    items: [
      { name: "Everyday Tee", price: "₦18,000", duration: "15 min", detail: "Heavy cotton, boxed fit, three colourways." },
      { name: "Ankara Set", price: "₦48,000", duration: "30 min", detail: "Two-piece set with a relaxed tailored line." },
      { name: "Linen Two-Piece", price: "₦65,000", duration: "30 min", detail: "Breathable linen, camp collar, wide leg." }
    ],
    primary: { label: "Browse Catalog", type: "focus" },
    secondary: { label: "Quick Order", type: "drawer" },
    contactLabel: "Ask about a piece"
  }
];

window.STOREFRONT_GROUPS = {
  grooming: "Grooming & Hair",
  auto: "Auto Repair",
  fashion: "Fashion Boutiques"
};
