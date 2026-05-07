export const DEVICE_CATEGORIES = [
  "smartphone",
  "tablet",
  "computer",
  "console",
  "smartwatch",
  "drone",
  "camera",
  "scooter",
  "appliance",
  "other"
] as const;

export type DeviceCategoryId = (typeof DEVICE_CATEGORIES)[number];

export const DEVICE_CATEGORY_LABELS: Record<
  DeviceCategoryId,
  { title: string; description: string }
> = {
  smartphone: {
    title: "Smartphone",
    description: "iPhone, Galaxy, Pixel, Xiaomi…",
  },
  tablet: {
    title: "Tablette",
    description: "iPad, Galaxy Tab, Surface…",
  },
  computer: {
    title: "Ordinateur PC/Mac",
    description: "MacBook, PC Portable, iMac…",
  },
  console: {
    title: "Console de jeux",
    description: "Switch, PS5, Xbox, Manettes…",
  },
  smartwatch: {
    title: "Montre Connectée",
    description: "Apple Watch, Galaxy Watch…",
  },
  drone: {
    title: "Drone",
    description: "DJI Mavic, Mini, FPV…",
  },
  camera: {
    title: "Photo & Caméra",
    description: "GoPro, Reflex, Hybride…",
  },
  scooter: {
    title: "Mobilité",
    description: "Trottinette, Hoverboard…",
  },
  appliance: {
    title: "Électroménager",
    description: "Thermomix, Aspirateur robot…",
  },
  other: {
    title: "Autre appareil",
    description: "Matériel spécifique, TV…",
  },
};

export type BrandId =
  // Phones/Tablets/Computers
  | "apple" | "samsung" | "huawei" | "xiaomi" | "google" | "oneplus" | "oppo"
  | "sony" | "microsoft" | "asus" | "lenovo" | "hp" | "dell" | "acer" | "msi"
  // Consoles
  | "nintendo" | "playstation" | "xbox"
  // Smartwatches
  | "garmin" | "fitbit"
  // Drones / Cameras
  | "dji" | "gopro" | "canon" | "nikon" | "panasonic"
  // Scooters
  | "xiaomi_scooter" | "ninebot" | "dualtron"
  // Appliances
  | "vorwerk" | "dyson" | "irobot"
  | "other";

export interface Brand {
  id: BrandId;
  name: string;
  categories: DeviceCategoryId[];
}

export const BRANDS: Brand[] = [
  // Apple Ecosystem
  { id: "apple", name: "Apple", categories: ["smartphone", "tablet", "computer", "smartwatch"] },
  // Samsung
  { id: "samsung", name: "Samsung", categories: ["smartphone", "tablet", "computer", "smartwatch", "appliance"] },
  // Other Mobile Brands
  { id: "huawei", name: "Huawei", categories: ["smartphone", "tablet", "smartwatch"] },
  { id: "xiaomi", name: "Xiaomi", categories: ["smartphone", "tablet"] },
  { id: "google", name: "Google", categories: ["smartphone", "tablet", "smartwatch"] },
  { id: "oneplus", name: "OnePlus", categories: ["smartphone", "tablet"] },
  { id: "oppo", name: "Oppo", categories: ["smartphone", "tablet"] },
  // Computers
  { id: "microsoft", name: "Microsoft", categories: ["computer", "tablet", "console"] },
  { id: "asus", name: "Asus", categories: ["computer", "smartphone"] },
  { id: "lenovo", name: "Lenovo", categories: ["computer", "tablet"] },
  { id: "hp", name: "HP", categories: ["computer"] },
  { id: "dell", name: "Dell", categories: ["computer"] },
  { id: "acer", name: "Acer", categories: ["computer", "tablet"] },
  { id: "msi", name: "MSI", categories: ["computer"] },
  // Consoles
  { id: "nintendo", name: "Nintendo", categories: ["console"] },
  { id: "playstation", name: "PlayStation (Sony)", categories: ["console"] },
  { id: "xbox", name: "Xbox (Microsoft)", categories: ["console"] },
  { id: "sony", name: "Sony", categories: ["smartphone", "camera", "console"] },
  // Smartwatches
  { id: "garmin", name: "Garmin", categories: ["smartwatch"] },
  { id: "fitbit", name: "Fitbit", categories: ["smartwatch"] },
  // Drones & Cameras
  { id: "dji", name: "DJI", categories: ["drone", "camera"] },
  { id: "gopro", name: "GoPro", categories: ["camera"] },
  { id: "canon", name: "Canon", categories: ["camera"] },
  { id: "nikon", name: "Nikon", categories: ["camera"] },
  { id: "panasonic", name: "Panasonic", categories: ["camera"] },
  // Scooters
  { id: "xiaomi_scooter", name: "Xiaomi (Trottinette)", categories: ["scooter"] },
  { id: "ninebot", name: "Ninebot / Segway", categories: ["scooter"] },
  { id: "dualtron", name: "Dualtron", categories: ["scooter"] },
  // Appliances
  { id: "vorwerk", name: "Vorwerk (Thermomix)", categories: ["appliance"] },
  { id: "dyson", name: "Dyson", categories: ["appliance"] },
  { id: "irobot", name: "iRobot (Roomba)", categories: ["appliance"] },
  // Universal
  { id: "other", name: "Autre marque", categories: ["smartphone", "tablet", "computer", "console", "smartwatch", "drone", "camera", "scooter", "appliance", "other"] },
];

export function getBrandsForCategory(category: DeviceCategoryId): Brand[] {
  return BRANDS.filter((b) => b.categories.includes(category));
}
