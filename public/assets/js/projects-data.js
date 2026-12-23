/**
 * BIDHAN ENTERPRISE — Projects & Reference Gallery Catalog
 * -------------------------------------------------------------------------
 * HOW TO ADD GENUINE COMPANY PROJECT PHOTOS LATER:
 * 1. Save your optimized WebP/JPEG photo in `assets/images/projects/`.
 * 2. Add a new object at the top of `window.BIDHAN_PROJECTS` below with:
 *      isIllustrativeReference: false,
 *      sourceLabel: "BIDHAN ENTERPRISE Project"
 * 3. Remove or replace illustrative reference items as real project photos
 *    become available.
 *
 * Categories supported by the filter bar:
 *   "water-treatment" | "fiber-vessels" | "plumbing" |
 *   "solar-water-heating" | "chimney-installation" | "hardware-fitting"
 */
window.BIDHAN_GALLERY_CATEGORIES = [
  { id: "all", label: "All Work" },
  { id: "water-treatment", label: "Water Treatment" },
  { id: "fiber-vessels", label: "Fiber Vessels" },
  { id: "plumbing", label: "Plumbing" },
  { id: "solar-water-heating", label: "Solar Water Heating" },
  { id: "chimney-installation", label: "Chimney Installation" },
  { id: "hardware-fitting", label: "Hardware Fitting" }
];

window.BIDHAN_PROJECTS = [
  {
    id: "wt-plant-01",
    title: "Multi-Stage Water Filtration Plant Setup",
    category: "water-treatment",
    categoryLabel: "Water Treatment",
    image: "assets/images/photos/gallery-water-plant-1.webp",
    alt: "Outdoor industrial water treatment tanks and connected steel pipeline assembly",
    description:
      "Commercial-scale filtration tanks and supply distribution piping designed for continuous water treatment operations.",
    isIllustrativeReference: true,
    featuredOnHome: true
  },
  {
    id: "frp-vessel-01",
    title: "Commercial Filtration & Membrane Array",
    category: "fiber-vessels",
    categoryLabel: "Fiber Vessels",
    image: "assets/images/photos/gallery-frp-1.webp",
    alt: "Large-scale industrial water ultrafiltration vessel racks, headers, and pressure valves inside a treatment facility",
    description:
      "High-capacity filtration vessel headers, manifold valves, and distribution lines for institutional and commercial water purification.",
    isIllustrativeReference: true,
    featuredOnHome: true
  },
  {
    id: "plumbing-01",
    title: "Precision Copper & Utility Pipe Fitting",
    category: "plumbing",
    categoryLabel: "Plumbing",
    image: "assets/images/photos/gallery-plumbing-1.webp",
    alt: "Technician bending and fitting copper plumbing pipe with precision pipe bending tools",
    description:
      "Accurate pipe routing, joint preparation, and water supply line installation for residential and commercial buildings.",
    isIllustrativeReference: true,
    featuredOnHome: true
  },
  {
    id: "solar-01",
    title: "Rooftop Solar Thermal Collector Array",
    category: "solar-water-heating",
    categoryLabel: "Solar Water Heating",
    image: "assets/images/photos/gallery-solar-1.webp",
    alt: "Solar heating panels securely mounted on a sloped residential tiled rooftop",
    description:
      "Weather-resistant rooftop mounting and insulated hot-water supply connections for reliable daily solar heating.",
    isIllustrativeReference: true,
    featuredOnHome: true
  },
  {
    id: "chimney-01",
    title: "Stainless-Steel Kitchen Appliance & Ventilation Setup",
    category: "chimney-installation",
    categoryLabel: "Chimney Installation",
    image: "assets/images/photos/gallery-chimney-1.webp",
    alt: "Modern kitchen outfitted with stainless-steel appliances and integrated exhaust ventilation",
    description:
      "Clean alignment, ducted exhaust routing, and stainless-steel kitchen appliance fitting for homes and hospitality kitchens.",
    isIllustrativeReference: true,
    featuredOnHome: true
  },
  {
    id: "hardware-01",
    title: "Architectural Hinge & Door Hardware Installation",
    category: "hardware-fitting",
    categoryLabel: "Hardware Fitting",
    image: "assets/images/photos/gallery-hardware-1.webp",
    alt: "Installer securing a metal door hinge onto a frame using a power drill",
    description:
      "Bulk supply and precision fitting of hinges, locks, handles, and structural fixtures across new builds and renovations.",
    isIllustrativeReference: true,
    featuredOnHome: true
  },
  {
    id: "wt-plant-02",
    title: "Purification & Filtration Basin Equipment",
    category: "water-treatment",
    categoryLabel: "Water Treatment",
    image: "assets/images/photos/gallery-water-plant-2.webp",
    alt: "Water purification equipment and filtration basins at a water treatment plant",
    description:
      "Structured water treatment infrastructure supporting clarification, filtration, and routine system servicing.",
    isIllustrativeReference: true,
    featuredOnHome: false
  },
  {
    id: "frp-vessel-02",
    title: "Compact Commercial Purification Unit",
    category: "fiber-vessels",
    categoryLabel: "Fiber Vessels",
    image: "assets/images/photos/gallery-frp-2.webp",
    alt: "Compact multi-stage water purification system installed indoors for institutional water quality control",
    description:
      "Space-efficient filtration systems and cartridge/media servicing tailored for offices, clinics, and commercial interiors.",
    isIllustrativeReference: true,
    featuredOnHome: false
  },
  {
    id: "plumbing-02",
    title: "Commercial Pipe Manifold & Control Valves",
    category: "plumbing",
    categoryLabel: "Plumbing",
    image: "assets/images/photos/gallery-plumbing-2.webp",
    alt: "Industrial pipe manifold assembly with shutoff valves and pressure connections",
    description:
      "Organized valve stations, riser lines, and pressure-tested water distribution networks for multi-story facilities.",
    isIllustrativeReference: true,
    featuredOnHome: false
  },
  {
    id: "solar-02",
    title: "Residential Rooftop Solar Installation",
    category: "solar-water-heating",
    categoryLabel: "Solar Water Heating",
    image: "assets/images/photos/gallery-solar-2.webp",
    alt: "Residential building rooftop equipped with angled solar collector modules",
    description:
      "Full rooftop assessment, frame mounting, plumbing integration, and periodic descaling maintenance support.",
    isIllustrativeReference: true,
    featuredOnHome: false
  },
  {
    id: "chimney-02",
    title: "Commercial Stainless-Steel Kitchen Line",
    category: "chimney-installation",
    categoryLabel: "Chimney Installation",
    image: "assets/images/photos/gallery-chimney-2.webp",
    alt: "Commercial kitchen outfitted with stainless-steel worktops, ventilation setup, and cooking equipment",
    description:
      "Heavy-duty stainless-steel exhaust, ventilation hoods, and appliance installation for hotels and restaurants.",
    isIllustrativeReference: true,
    featuredOnHome: false
  },
  {
    id: "hardware-02",
    title: "Precision Installation Tools & Hardware Fittings",
    category: "hardware-fitting",
    categoryLabel: "Hardware Fitting",
    image: "assets/images/photos/gallery-hardware-2.webp",
    alt: "Organized precision metal installation tools and mechanical hardware fittings",
    description:
      "Reliable hardware fitting and installation support for residential developments, commercial offices, and contractors.",
    isIllustrativeReference: true,
    featuredOnHome: false
  }
];
