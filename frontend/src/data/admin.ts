export const adminModules = [
  {
    key: "services",
    name: "Xizmatlar",
    endpoint: "/api/admin/services",
    fields: ["name", "slug", "starting_price", "is_active"],
    description: "Kategoriya, xizmat nomi, narx va tartib.",
  },
  {
    key: "portfolios",
    name: "Portfolio",
    endpoint: "/api/admin/portfolios",
    fields: ["title", "location", "area_m2", "duration", "is_active"],
    description: "Obyektlar, oldin/keyin rasmlar va 360 tur bog'lanishi.",
  },
  {
    key: "tours",
    name: "360 turlar",
    endpoint: "/api/admin/tours",
    fields: ["title", "slug", "scenes_count", "is_active"],
    description: "Panorama obyektlari, xonalar, hotspot va markerlar.",
  },
  {
    key: "prices",
    name: "Narxlar",
    endpoint: "/api/admin/prices",
    fields: ["name", "starting_price", "unit", "is_active"],
    description: "Xizmatlar uchun boshlang'ich narxlar.",
  },
  {
    key: "leads",
    name: "Arizalar",
    endpoint: "/api/admin/leads",
    fields: ["name", "phone", "service_type", "status"],
    description: "Mijoz formasi va Telegramdan kelgan arizalar.",
  },
  {
    key: "site-settings",
    name: "Sayt sozlamalari",
    endpoint: "/api/admin/site-settings",
    fields: ["key", "group", "value"],
    description: "Telefon, manzil, Telegram, WhatsApp va xarita.",
  },
  {
    key: "seo-settings",
    name: "SEO",
    endpoint: "/api/admin/seo-settings",
    fields: ["path", "title", "description"],
    description: "Sahifalar uchun title, description, keywords.",
  },
] as const;

export type AdminModuleKey = (typeof adminModules)[number]["key"];

export function getAdminModule(key: string) {
  return adminModules.find((module) => module.key === key);
}
