import BasundiImg from "../data/New folder/img_2.jpeg";
import AmrakhandImg from "../data/New folder/img_6.jpeg";
import DryfruitsShrikhandImg from "../data/DryfruitsShreekhand.jpeg";
import GheeImg from "../data/New folder/img_11.jpeg";
import PremiumCowMilkImg from "../data/PremiumCowMilk.jpeg";
import CurdImg from "../data/New folder/img_10.jpeg";
import ButtermilkImg from "../data/ButterMilk.jpeg";
import PannerImg from "../data/New folder/img_5.jpeg";
import BuffaloMilkImg from "../data/BuffaloMilk.jpeg";
import ShrikhandImg from "../data/New folder/img_8.jpeg";
import JambhulShrikhandImg from "../data/New folder/img_9.jpeg";
import LassiImg from "../data/New folder/img_12.jpeg";
import AnjeerRabadiImg from "../data/New folder/img_4.jpeg";
import MangoRabadiImg from "../data/New folder/img_3.jpeg";
import CustardAppleRabadiImg from "../data/New folder/img_1.jpeg";

export type ProductCategory =
  | "Milk"
  | "Ghee"
  | "Curd & Shrikhand"
  | "Buttermilk"
  | "Paneer"
  | "Lassi"
  | "Rabadi"
  | "Other";

export interface Product {
  id: string;
  name: string;
  category: ProductCategory;
  pack: string;
  blurb: string;
  icon: string;
  link?: string;
  price?: number; // set for products managed in the admin panel
  stock?: number;
}

export const site = {
  name: "Navjeevan Dairy Farm",
  tagline: "Delivering Purity, Preserving Tradition Since 2002.",
  taglineMr: "ताजे, शुद्ध आणि सकस दुग्धजन्य पदार्थ - थेट शेतकऱ्यांच्या दारातून",
  founded: "23rd March 2002",
  founder: "Mr. Deepak Vasantrav Koli",
  capacity: "30,000 litres / day",
  location: "Takwade, Taluka Shirol",
  phone: "+91 96570 28880",
  email: "support@navjeevandairyfarm.com",
  address: [
    "Takwade Ichalkaranji–Sangli Naka Road,",
    "Takwade, Taluka Shirol,",
    "Maharashtra – 416121",
  ],
  mapsUrl: "https://maps.app.goo.gl/aRYLtRmBZTT49Jow7",
};

export const stats = [
  { value: "50,000+", label: "Farmers connected", labelMr: "संबद्ध शेतकरी" },
  { value: "2,00,000+ L", label: "Collected daily", labelMr: "दररोज संकलन" },
  { value: "15+", label: "Products crafted", labelMr: "उत्पादने" },
  { value: "24+", label: "Years of trust", labelMr: "वर्षांचा विश्वास" },
];

export const products: Product[] = [
  {
    id: "cow-milk",
    name: "Premium Cow Milk",
    category: "Milk",
    pack: "500ml / 1 Litre",
    blurb: "Fresh, full-cream cow milk collected daily and chilled within hours of milking.",
    icon: "Milk",
    link: PremiumCowMilkImg,
  },
  {
    id: "buffalo-milk",
    name: "Buffalo Milk",
    category: "Milk",
    pack: "500ml / 1 Litre",
    blurb: "Rich and creamy buffalo milk, prized for its higher fat content and taste.",
    icon: "Milk",
    link: BuffaloMilkImg,
  },
  {
    id: "buffalo-ghee",
    name: "Pure Buffalo Ghee",
    category: "Ghee",
    pack: "1 Kg Tin / Jar",
    blurb: "Slow-simmered, hand-finished ghee with deep aroma and a long shelf life.",
    icon: "Droplet",
    link: GheeImg,
  },
  {
    id: "fresh-paneer",
    name: "Fresh Paneer",
    category: "Paneer",
    pack: "200g / 500g",
    blurb: "Soft, protein-rich paneer pressed fresh from the day's milk.",
    icon: "Square",
    link: PannerImg,
  },
  {
    id: "curd",
    name: "Set Curd / Dahi",
    category: "Curd & Shrikhand",
    pack: "200g / 500g / 1 Kg",
    blurb: "Thick, naturally set curd cultured the traditional way.",
    icon: "CircleDot",
    link: CurdImg,
  },
  {
    id: "jambhul-shrikhand",
    name: "Jambhul Shrikhand",
    category: "Curd & Shrikhand",
    pack: "200g / 500g / 1 Kg",
    blurb: "Creamy shrikhand blended with the sweet-tart flavour of jambhul (java plum).",
    icon: "Sparkles",
    link: JambhulShrikhandImg,
  },
  {
    id: "shrikhand",
    name: "Shrikhand",
    category: "Curd & Shrikhand",
    pack: "200g / 500g",
    blurb: "A festive Maharashtrian classic: hung curd sweetened and lightly spiced.",
    icon: "Sparkles",
    link: ShrikhandImg,
  },
  {
    id: "amrakhand",
    name: "Amrakhand",
    category: "Curd & Shrikhand",
    pack: "200g / 500g",
    blurb: "Sweet mango pulp folded into hung curd, a summer favourite in every Maharashtrian home.",
    icon: "Sparkles",
    link: AmrakhandImg,
  },
  {
    id: "dryfruits-shrikhand",
    name: "Dryfruits Shrikhand",
    category: "Curd & Shrikhand",
    pack: "200g / 500g",
    blurb: "Classic shrikhand generously loaded with cashews, almonds, pistachios and saffron.",
    icon: "Sparkles",
    link: DryfruitsShrikhandImg,
  },
  {
    id: "basundi",
    name: "Basundi",
    category: "Other",
    pack: "250g / 500g",
    blurb: "Slow-reduced sweetened milk, thick and aromatic, a traditional delicacy.",
    icon: "Soup",
    link: BasundiImg,
  },
  {
    id: "buttermilk",
    name: "Buttermilk / Taak",
    category: "Buttermilk",
    pack: "200ml / 500ml",
    blurb: "Light, tangy and refreshing, a daily companion for Maharashtrian meals.",
    icon: "GlassWater",
    link: ButtermilkImg,
  },
  {
    id: "lassi",
    name: "Lassi",
    category: "Lassi",
    pack: "200ml / 500ml",
    blurb: "Creamy, refreshing yogurt-based drink, a perfect accompaniment to any meal.",
    icon: "GlassWater",
    link: LassiImg,
  },

  {
    id: "anjeer-rabadi",
    name: "Anjeer Rabadi",
    category: "Rabadi",
    pack: "200ml / 500ml",
    blurb: "Thick, creamy rabadi made from slow-reduced milk and rich anjeer (fig).",
    icon: "GlassWater",
    link: AnjeerRabadiImg,
  },
  {
    id: "mango-rabadi",
    name: "Mango Rabadi",
    category: "Rabadi",
    pack: "200ml / 500ml",
    blurb: "Thick, creamy rabadi made from slow-reduced milk and ripe mango.",
    icon: "GlassWater",
    link: MangoRabadiImg,
  },
  {
    id: "custard-apple-rabadi",
    name: "Custard Apple Rabadi",
    category: "Rabadi",
    pack: "200ml / 500ml",
    blurb: "Thick, creamy rabadi made from slow-reduced milk and custard apple.",
    icon: "GlassWater",
    link: CustardAppleRabadiImg,
  },
];

export const productFilters: ("All Products" | ProductCategory)[] = [
  "All Products",
  "Milk",
  "Ghee",
  "Curd & Shrikhand",
  "Buttermilk",
  "Lassi",
  "Rabadi",
  "Paneer",
  "Other",
];

export const journeySteps = [
  {
    step: 1,
    title: "Collection & Chilling",
    titleMr: "दूध संकलन व चिलिंग",
    desc: "Milk is collected twice daily from our farmer network and chilled immediately to lock in freshness.",
    icon: "Truck",
  },
  {
    step: 2,
    title: "Lab Testing & Pasteurisation",
    titleMr: "लॅब टेस्टिंग व पाश्चरायझेशन",
    desc: "Every batch passes through rigorous lab testing before pasteurisation under strict hygiene protocols.",
    icon: "FlaskConical",
  },
  {
    step: 3,
    title: "Safe Automatic Packaging",
    titleMr: "सुरक्षित ऑटोमॅटिक पॅकेजिंग",
    desc: "Automated, hygienic packaging ensures every product reaches you exactly as fresh as it left the plant.",
    icon: "PackageCheck",
  },
];

export const certifications = [
  { name: "FSSAI Approved", icon: "ShieldCheck" },
  { name: "ISO 22000", icon: "BadgeCheck" },
  { name: "HACCP Certified", icon: "Award" },
];

export const missionPoints = [
  "Deliver fresh, pure, and hygienically processed dairy products.",
  "Support and strengthen the rural dairy farming community.",
  "Maintain world-class quality standards in milk procurement and processing.",
  "Continuously innovate with modern dairy technology.",
];

export const qualityProcessPoints = [
  "Fresh milk collection from trusted farmers",
  "Quality testing at every stage",
  "Hygienic processing and packaging",
  "Temperature-controlled storage",
  "Safe transportation and timely delivery",
];

export const journeyMilestones = [
  { year: "2002", text: "Navjeevan Dairy Farm founded by Mr. Deepak Vasantrav Koli, inspired by Operation Flood." },
  { year: "2008", text: "Expanded farmer network across the Kolhapur region, strengthening rural livelihoods." },
  { year: "2014", text: "Commissioned a modern processing plant with stringent quality-control systems." },
  { year: "2020", text: "Scaled to a 30,000 litres/day capacity plant at Takwade, Taluka Shirol." },
  { year: "Today", text: "Trusted by thousands of families across Maharashtra for purity and tradition." },
];

export const reviews = [
  {
    name: "Sunita Patil",
    location: "Ichalkaranji",
    text: "The milk tastes the way it did at my grandmother's house. You can tell it's the real thing.",
  },
  {
    name: "Rahul Deshmukh",
    location: "Kolhapur",
    text: "Their ghee has the aroma I remember from childhood. We've switched our whole household to Navjeevan.",
  },
  {
    name: "Anita Koli",
    location: "Sangli",
    text: "Consistent quality, every single day. The shrikhand during festivals is a family favourite now.",
  },
];

export const galleryCategories = [
  "Plant Photos",
  "Farmer Activities",
  "Events & Programs",
  "Product Gallery",
] as const;