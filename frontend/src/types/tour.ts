export type TourMarker = {
  id: string;
  title: string;
  description?: string;
  yaw: number;
  pitch: number;
  materialName?: string;
  priceLabel?: string;
  ctaLabel?: string;
  ctaUrl?: string;
};

export type TourHotspot = {
  id: string;
  label: string;
  targetSceneId: string;
  yaw: number;
  pitch: number;
};

export type TourScene = {
  id: string;
  title: string;
  panoramaUrl: string;
  thumbnailUrl?: string;
  defaultYaw?: number;
  defaultPitch?: number;
  hotspots?: TourHotspot[];
  markers?: TourMarker[];
};

export type VirtualTour = {
  title: string;
  slug: string;
  startSceneId?: string;
  scenes: TourScene[];
};
