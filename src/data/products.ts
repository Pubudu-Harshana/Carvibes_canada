export const CONTACT_PHONE_DISPLAY = "+1 647 928 7443";
export const CONTACT_PHONE_HREF = "tel:+16479287443";
export const WHATSAPP_NUMBER = "16479287443";

export interface FeaturedLine {
  id: string;
  name: string;
  tagline: string;
  description: string;
  targetCategoryNumber: string;
}

export const FEATURED_LINES: FeaturedLine[] = [
  {
    id: "car-shampoo",
    name: "Car Shampoo",
    tagline: "High-Foam & Touchless Wash Formulas",
    description:
      "Touchless Pink Bomb 2.0 Pre Wash and Ceramic Water Slide Car Shampoo 2.0 engineered for safe, high-gloss cleaning.",
    targetCategoryNumber: "01",
  },
  {
    id: "interior-care",
    name: "Interior Care",
    tagline: "Cabin, Leather & Fabric Restoration",
    description:
      "GL114 Interior Cleaner and leather & fabric care solutions for spotless, factory-fresh vehicle cabins.",
    targetCategoryNumber: "01",
  },
  {
    id: "exterior-care",
    name: "Exterior Care",
    tagline: "Compounds, Polishes & Surface Dressings",
    description:
      "Heavy Cutting, Speed Three-in-One, Final Finishing, C70 Water Stain Cleaner, and tire & trim restorers.",
    targetCategoryNumber: "02",
  },
  {
    id: "premium-coatings",
    name: "Premium Coatings",
    tagline: "Ceramic, Graphene & Nano Protection",
    description:
      "GL111 Ceramic Spray Coating, ceramic & graphene coatings, and sealants for long-term hydrophobic durability.",
    targetCategoryNumber: "03",
  },
];

export interface ProductItem {
  id: string;
  name: string;
  categoryNumber: string;
  categoryTitle: string;
  lineTag:
    | "Car Shampoo"
    | "Interior Care"
    | "Exterior Care"
    | "Premium Coatings"
    | "Workshop Supplies";
  price: number;
  badge?: string;
  size?: string;
  image?: string;
  description: string;
}

export interface ProductCategory {
  number: string;
  title: string;
  description: string;
  items: ProductItem[];
}

export const PRODUCT_CATEGORIES: ProductCategory[] = [
  {
    number: "01",
    title: "Car Wash & Cleaning",
    description:
      "Professional cleaning solutions for effective vehicle washing and maintenance.",
    items: [
      {
        id: "touchless-pink-bomb-pre-wash",
        name: "Touchless Pink Bomb 2.0 Pre Wash",
        categoryNumber: "01",
        categoryTitle: "Car Wash & Cleaning",
        lineTag: "Car Shampoo",
        price: 26.99,
        badge: "Best Seller",
        size: "475 ml / 16 US FL OZ",
        image: "/products/touchless-pink-bomb-pre-wash.png",
        description:
          "Powerful cleaning, efficient washing, and a brilliant finish—all in one touchless pre-wash formula.",
      },
      {
        id: "ceramic-water-slide-car-shampoo",
        name: "Ceramic Water Slide Car Shampoo 2.0",
        categoryNumber: "01",
        categoryTitle: "Car Wash & Cleaning",
        lineTag: "Car Shampoo",
        price: 29.99,
        badge: "New 2.0",
        size: "475 ml / 16 US FL OZ",
        image: "/products/ceramic-water-slide-car-shampoo.png",
        description:
          "Helps maintain a clean, glossy, and well-protected hydrophobic appearance with every wash.",
      },
      {
        id: "gl114-interior-cleaner",
        name: "GL114 Interior Cleaner",
        categoryNumber: "01",
        categoryTitle: "Car Wash & Cleaning",
        lineTag: "Interior Care",
        price: 24.99,
        size: "475 ml / 16 US FL OZ",
        image: "/products/gl114-interior-cleaner.png",
        description:
          "Effectively cleans interior surfaces, removes dirt and grime, and leaves a clean, fresh finish.",
      },
      {
        id: "engine-degreaser",
        name: "Engine Degreaser",
        categoryNumber: "01",
        categoryTitle: "Car Wash & Cleaning",
        lineTag: "Exterior Care",
        price: 24.99,
        size: "475 ml / 16 US FL OZ",
        image: "/products/engine-degreaser.png",
        description:
          "A pH-neutral formula that removes oil, grease and dust while caring for engine-bay components.",
      },
      {
        id: "c70-water-stain-cleaner",
        name: "C70 Water Stain Cleaner",
        categoryNumber: "01",
        categoryTitle: "Car Wash & Cleaning",
        lineTag: "Exterior Care",
        price: 27.99,
        badge: "Pro Grade",
        size: "475 ml / 16 US FL OZ",
        image: "/products/c70-water-stain-cleaner.png",
        description:
          "Effectively removes water spots, mineral deposits, and stubborn stains from paint and glass.",
      },
    ],
  },
  {
    number: "02",
    title: "Detailing & Surface Care",
    description:
      "Products designed to enhance vehicle appearance and support professional detailing applications.",
    items: [
      {
        id: "heavy-cutting",
        name: "Heavy Cutting",
        categoryNumber: "02",
        categoryTitle: "Detailing & Surface Care",
        lineTag: "Exterior Care",
        price: 34.99,
        badge: "Pro Grade",
        size: "475 ml / 16 US FL OZ",
        image: "/products/heavy-cutting.png",
        description:
          "A high-performance compound that quickly removes heavy oxidation, deep swirls, and stubborn defects.",
      },
      {
        id: "speed-three-in-one",
        name: "Speed Three-in-One",
        categoryNumber: "02",
        categoryTitle: "Detailing & Surface Care",
        lineTag: "Exterior Care",
        price: 32.99,
        badge: "Popular",
        size: "475 ml / 16 US FL OZ",
        image: "/products/speed-three-in-one.png",
        description:
          "A fast and convenient all-in-one formula that cleans, shines, and adds a protective layer in one step.",
      },
      {
        id: "final-finishing",
        name: "Final Finishing",
        categoryNumber: "02",
        categoryTitle: "Detailing & Surface Care",
        lineTag: "Exterior Care",
        price: 29.99,
        size: "475 ml / 16 US FL OZ",
        image: "/products/final-finishing.png",
        description:
          "A finishing detailer that enhances gloss, removes light dust and fingerprints, and leaves a showroom finish.",
      },
      {
        id: "gl113-shine-dressing",
        name: "GL113 Shine Dressing",
        categoryNumber: "02",
        categoryTitle: "Detailing & Surface Care",
        lineTag: "Exterior Care",
        price: 25.99,
        size: "475 ml / 16 US FL OZ",
        image: "/products/gl113-shine-dressing.png",
        description:
          "A versatile dressing that restores a rich, natural shine and helps protect plastic, rubber and trim.",
      },
      {
        id: "rubber-plastic-restorer",
        name: "Rubber Plastic Restorer",
        categoryNumber: "02",
        categoryTitle: "Detailing & Surface Care",
        lineTag: "Exterior Care",
        price: 26.99,
        size: "475 ml / 16 US FL OZ",
        image: "/products/rubber-plastic-restorer.png",
        description:
          "Brings back the original look of faded rubber and plastic, with long-lasting protection.",
      },
      {
        id: "oil-based-tire-paste",
        name: "Oil-Based Tire Paste",
        categoryNumber: "02",
        categoryTitle: "Detailing & Surface Care",
        lineTag: "Exterior Care",
        price: 28.99,
        size: "475 ml / 16 US FL OZ",
        image: "/products/oil-based-tire-paste.png",
        description:
          "A deep tire shine with UV protection to help resist dirt, water, browning and aging.",
      },
      {
        id: "leather-and-fabric-cleaners",
        name: "Leather and Fabric Cleaners",
        categoryNumber: "02",
        categoryTitle: "Detailing & Surface Care",
        lineTag: "Interior Care",
        price: 26.99,
        size: "475 ml / 16 US FL OZ",
        image: "/products/leather-and-fabric-cleaners.png",
        description:
          "Deep-cleaning foams and gentle conditioners that lift stains from upholstery and preserve natural leather suppleness.",
      },
    ],
  },
  {
    number: "03",
    title: "Paint Protection",
    description:
      "Advanced solutions for maintaining and protecting automotive surfaces.",
    items: [
      {
        id: "gl111-ceramic-spray-coating",
        name: "GL111 Ceramic Spray Coating",
        categoryNumber: "03",
        categoryTitle: "Paint Protection",
        lineTag: "Premium Coatings",
        price: 39.99,
        badge: "Best Seller",
        size: "475 ml / 16 US FL OZ",
        image: "/products/gl111-ceramic-spray-coating.png",
        description:
          "A quick and easy ceramic coating that adds deep gloss, slickness, and hydrophobic protection.",
      },
      {
        id: "ceramic-coatings",
        name: "Ceramic Coatings",
        categoryNumber: "03",
        categoryTitle: "Paint Protection",
        lineTag: "Premium Coatings",
        price: 89.99,
        badge: "9H Pro",
        size: "50 ml",
        image: "/products/ceramic-coatings.png",
        description:
          "High-solids SiO2 ceramic coatings delivering multi-year chemical resistance, extreme gloss, and effortless water beading.",
      },
      {
        id: "graphene-coatings",
        name: "Graphene Coatings",
        categoryNumber: "03",
        categoryTitle: "Paint Protection",
        lineTag: "Premium Coatings",
        price: 109.99,
        badge: "Flagship",
        size: "50 ml",
        image: "/products/graphene-coatings.png",
        description:
          "Next-generation graphene-infused coatings offering reduced water spotting, superior heat dissipation, and slick durability.",
      },
      {
        id: "nano-protection-products",
        name: "Nano Protection Products",
        categoryNumber: "03",
        categoryTitle: "Paint Protection",
        lineTag: "Premium Coatings",
        price: 36.99,
        size: "475 ml / 16 US FL OZ",
        image: "/products/nano-protection-products.png",
        description:
          "Microscopic nano-scale surface treatments that bond to paint, trim, and wheels for long-lasting contamination defense.",
      },
      {
        id: "paint-sealants",
        name: "Paint Sealants",
        categoryNumber: "03",
        categoryTitle: "Paint Protection",
        lineTag: "Premium Coatings",
        price: 34.99,
        size: "475 ml / 16 US FL OZ",
        image: "/products/paint-sealants.png",
        description:
          "Cross-linking polymer paint sealants built for rapid application and months of Canadian weather protection.",
      },
      {
        id: "glass-protection-products",
        name: "Glass Protection Products",
        categoryNumber: "03",
        categoryTitle: "Paint Protection",
        lineTag: "Premium Coatings",
        price: 31.99,
        size: "475 ml / 16 US FL OZ",
        image: "/products/glass-protection-products.png",
        description:
          "Hydrophobic glass coatings that repel rain, sleet, and snow for safer wet-weather highway visibility.",
      },
    ],
  },
  {
    number: "04",
    title: "Detailing Accessories & Consumables",
    description:
      "Essential tools and accessories for professional and everyday vehicle care.",
    items: [
      {
        id: "microfiber-towels",
        name: "Microfiber Towels",
        categoryNumber: "04",
        categoryTitle: "Detailing Accessories & Consumables",
        lineTag: "Workshop Supplies",
        price: 19.99,
        size: "3-Pack • Edgeless",
        image: "/products/microfiber-towels.png",
        description:
          "Edgeless, high-GSM plush microfiber drying towels, buffing cloths, and waffle-weave glass towels.",
      },
      {
        id: "detailing-brushes",
        name: "Detailing Brushes",
        categoryNumber: "04",
        categoryTitle: "Detailing Accessories & Consumables",
        lineTag: "Workshop Supplies",
        price: 22.99,
        size: "3-Piece Set",
        image: "/products/detailing-brushes.png",
        description:
          "Ultra-soft boar-hair and synthetic brushes for emblems, air vents, lug nuts, and delicate interior trim.",
      },
      {
        id: "applicator-pads",
        name: "Applicator Pads",
        categoryNumber: "04",
        categoryTitle: "Detailing Accessories & Consumables",
        lineTag: "Workshop Supplies",
        price: 14.99,
        size: "2-Pack",
        image: "/products/applicator-pads.png",
        description:
          "Ergonomic foam and suede applicator pads for even, controlled application of waxes, dressings, and coatings.",
      },
      {
        id: "polishing-pads",
        name: "Polishing Pads",
        categoryNumber: "04",
        categoryTitle: "Detailing Accessories & Consumables",
        lineTag: "Workshop Supplies",
        price: 34.99,
        size: "3-Pad Kit",
        image: "/products/polishing-pads.png",
        description:
          "Heavy-cut wool, microfiber, and open-cell foam polishing pads engineered for rotary and dual-action machines.",
      },
      {
        id: "cleaning-accessories",
        name: "Cleaning Accessories",
        categoryNumber: "04",
        categoryTitle: "Detailing Accessories & Consumables",
        lineTag: "Workshop Supplies",
        price: 49.99,
        size: "Workshop Kit",
        image: "/products/cleaning-accessories.png",
        description:
          "Grit guards, wash mitts, chemical-resistant sprayers, and workshop organization tools for daily detailing efficiency.",
      },
      {
        id: "polishers",
        name: "Polishers",
        categoryNumber: "04",
        categoryTitle: "Detailing Accessories & Consumables",
        lineTag: "Workshop Supplies",
        price: 219.99,
        badge: "Pro Equipment",
        size: "Dual-Action DA",
        image: "/products/polishers.png",
        description:
          "Balanced dual-action and rotary machine polishers built for consistent paint correction in busy detailing bays.",
      },
    ],
  },
];

export const WHY_CHOOSE_PILLARS = [
  {
    title: "Quality-Focused",
    description:
      "We prioritize product quality, reliability, and performance.",
  },
  {
    title: "Industry-Oriented",
    description:
      "Our approach is based on understanding real automotive industry requirements.",
  },
  {
    title: "Innovative Solutions",
    description:
      "We continuously explore new technologies and products.",
  },
  {
    title: "Customer-Centred",
    description:
      "We believe in building lasting relationships through dependable service.",
  },
  {
    title: "Value-Driven",
    description:
      "We focus on delivering practical solutions that create value for our customers.",
  },
];

export function formatCAD(amount: number): string {
  return `CA$${amount.toFixed(2)}`;
}
