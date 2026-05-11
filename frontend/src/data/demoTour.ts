import type { VirtualTour } from "@/types/tour";

const demoAsset = "https://photo-sphere-viewer-data.netlify.app/assets/tour";

export const demoTour: VirtualTour = {
  title: "Demo remont virtual turi",
  slug: "demo-remont-tour",
  startSceneId: "zal",
  scenes: [
    {
      id: "zal",
      title: "Zal",
      panoramaUrl: `${demoAsset}/key-biscayne-1.jpg`,
      thumbnailUrl: `${demoAsset}/key-biscayne-1.jpg`,
      defaultYaw: 0,
      defaultPitch: 0,
      hotspots: [
        {
          id: "zal-to-oshxona",
          label: "Oshxonaga o'tish",
          targetSceneId: "oshxona",
          yaw: 70,
          pitch: -5,
        },
        {
          id: "zal-to-yotoqxona",
          label: "Yotoqxonaga o'tish",
          targetSceneId: "yotoqxona",
          yaw: -85,
          pitch: -6,
        },
      ],
      markers: [
        {
          id: "zal-dekor",
          title: "Dekorativ devor",
          description: "Aksent devor uchun dekorativ bo'yoq va yuviladigan finish.",
          materialName: "Decor finish",
          priceLabel: "120 000 so'm / m2 dan",
          ctaLabel: "Shu uslubda buyurtma",
          ctaUrl: "/contact",
          yaw: 18,
          pitch: -12,
        },
      ],
    },
    {
      id: "oshxona",
      title: "Oshxona",
      panoramaUrl: `${demoAsset}/key-biscayne-2.jpg`,
      thumbnailUrl: `${demoAsset}/key-biscayne-2.jpg`,
      defaultYaw: 10,
      defaultPitch: -2,
      hotspots: [
        {
          id: "oshxona-to-zal",
          label: "Zalga qaytish",
          targetSceneId: "zal",
          yaw: -110,
          pitch: -4,
        },
      ],
      markers: [
        {
          id: "oshxona-plitka",
          title: "Yuviladigan devor qoplamasi",
          description: "Oshxona uchun namlikka chidamli material tanlanadi.",
          materialName: "Moisture resistant finish",
          priceLabel: "Kelishiladi",
          yaw: 35,
          pitch: -10,
        },
      ],
    },
    {
      id: "yotoqxona",
      title: "Yotoqxona",
      panoramaUrl: `${demoAsset}/key-biscayne-3.jpg`,
      thumbnailUrl: `${demoAsset}/key-biscayne-3.jpg`,
      defaultYaw: -15,
      defaultPitch: 0,
      hotspots: [
        {
          id: "yotoqxona-to-zal",
          label: "Zalga qaytish",
          targetSceneId: "zal",
          yaw: 115,
          pitch: -5,
        },
      ],
      markers: [
        {
          id: "yotoqxona-oboy",
          title: "Oboy va finish",
          description: "Tekis shpaklyovka, grunt va toza chok bilan oboy yopishtirish.",
          materialName: "Premium oboy",
          priceLabel: "30 000 so'm / m2 dan",
          yaw: -42,
          pitch: -8,
        },
      ],
    },
  ],
};
