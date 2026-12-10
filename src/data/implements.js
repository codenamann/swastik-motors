/**
 * Heavy Mahindra Implements & Attachments catalog for Swastik Motors, Satna.
 * All images reside under public/images/implements/ as optimized RGBA WebP assets.
 */
export const implementsData = [
  {
    id: "gyrovator-zlx-plus",
    name: "GYROVATOR ZLX+",
    hpBadge: "35–60 HP",
    compatibleFilters: ["45-57"],
    specs: ["BORON STEEL BLADES", "MULTI-SPEED GEARBOX", "1.8M–2.2M WIDTH"],
    application: "Primary & Secondary Tillage",
    image: "/images/implements/gyrovator-zlx+.webp",
    layout: "featured",
  },
  {
    id: "reversible-mb-plough",
    name: "REVERSIBLE MB PLOUGH",
    hpBadge: "45–57 HP",
    compatibleFilters: ["45-57"],
    specs: ["HYDRAULIC TURNOVER", "DEEP FURROW BOTTOMS"],
    application: "Vindhya Black-Cotton Soil",
    image: "/images/implements/Reversible-MB-Plough(45+ HP).webp",
    layout: "wide",
  },
  {
    id: "9-tyne-cultivator",
    name: "9-TYNE CULTIVATOR",
    hpBadge: "24–47 HP",
    compatibleFilters: ["24-37"],
    specs: ["SPRING-LOADED FORGED TYNES"],
    application: "Seedbed Prep & Weed Control",
    image: "/images/implements/9-Tyne-Cultivator-24-47-HP.webp",
    layout: "compact",
  },
  {
    id: "5-ton-tipping-trailer",
    name: "5-TON TIPPING TRAILER",
    hpBadge: "37–57 HP",
    compatibleFilters: ["24-37", "45-57"],
    specs: ["SINGLE-AXLE HYDRAULIC LIFT"],
    application: "Harvest & Mandi Haulage",
    image: "/images/implements/5-Ton-Tipping-Trailer-37-57-HP.webp",
    layout: "compact",
  },
];

export const hpFilterOptions = [
  { id: "all", label: "ALL MODELS", labelHi: "सभी मॉडल" },
  { id: "24-37", label: "24–37 HP", labelHi: "24–37 HP" },
  { id: "45-57", label: "45–57 HP", labelHi: "45–57 HP" },
];

export default implementsData;

