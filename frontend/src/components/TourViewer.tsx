"use client";

import { useEffect, useMemo, useRef } from "react";
import type { VirtualTour } from "@/types/tour";

type TourViewerProps = {
  panoramaUrl?: string;
  caption?: string;
  tour?: VirtualTour;
};

function degree(value = 0) {
  return `${value}deg`;
}

function escapeHtml(value: string) {
  return value
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&#39;");
}

function markerContent(marker: NonNullable<VirtualTour["scenes"][number]["markers"]>[number]) {
  const rows = [
    marker.description ? `<p>${escapeHtml(marker.description)}</p>` : "",
    marker.materialName ? `<p><strong>Material:</strong> ${escapeHtml(marker.materialName)}</p>` : "",
    marker.priceLabel ? `<p><strong>Narx:</strong> ${escapeHtml(marker.priceLabel)}</p>` : "",
    marker.ctaLabel && marker.ctaUrl
      ? `<a href="${escapeHtml(marker.ctaUrl)}">${escapeHtml(marker.ctaLabel)}</a>`
      : "",
  ].join("");

  return `<div class="master360-marker-panel"><h3>${escapeHtml(marker.title)}</h3>${rows}</div>`;
}

function makeTourFromSinglePanorama(panoramaUrl: string, caption?: string): VirtualTour {
  return {
    title: caption ?? "360 panorama",
    slug: "single-panorama",
    startSceneId: "single",
    scenes: [
      {
        id: "single",
        title: caption ?? "Panorama",
        panoramaUrl,
      },
    ],
  };
}

export function TourViewer({ panoramaUrl, caption, tour }: TourViewerProps) {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const activeTour = useMemo(
    () => tour ?? (panoramaUrl ? makeTourFromSinglePanorama(panoramaUrl, caption) : undefined),
    [caption, panoramaUrl, tour],
  );
  const startScene =
    activeTour?.scenes.find((scene) => scene.id === activeTour.startSceneId) ?? activeTour?.scenes[0];

  useEffect(() => {
    if (!containerRef.current || !activeTour || !startScene) {
      return;
    }

    const tourConfig = activeTour;
    const initialScene = startScene;
    let viewer: { destroy: () => void } | undefined;
    let cancelled = false;

    async function bootViewer() {
      const [{ Viewer }, { MarkersPlugin }, { GalleryPlugin }, { VirtualTourPlugin }, { GyroscopePlugin }] =
        await Promise.all([
          import("@photo-sphere-viewer/core"),
          import("@photo-sphere-viewer/markers-plugin"),
          import("@photo-sphere-viewer/gallery-plugin"),
          import("@photo-sphere-viewer/virtual-tour-plugin"),
          import("@photo-sphere-viewer/gyroscope-plugin"),
        ]);

      if (cancelled || !containerRef.current) {
        return;
      }

      const nodes = tourConfig.scenes.map((scene) => ({
        id: scene.id,
        panorama: scene.panoramaUrl,
        thumbnail: scene.thumbnailUrl,
        name: scene.title,
        caption: `${tourConfig.title} / ${scene.title}`,
        links: scene.hotspots?.map((hotspot) => ({
          nodeId: hotspot.targetSceneId,
          position: {
            yaw: degree(hotspot.yaw),
            pitch: degree(hotspot.pitch),
          },
          data: {
            label: hotspot.label,
          },
        })),
        markers: scene.markers?.map((marker) => ({
          id: marker.id,
          position: {
            yaw: degree(marker.yaw),
            pitch: degree(marker.pitch),
          },
          html: '<div class="master360-marker-dot">i</div>',
          size: { width: 34, height: 34 },
          anchor: "bottom center",
          tooltip: {
            content: marker.title,
            position: "top center",
            trigger: "hover",
          },
          content: markerContent(marker),
          listContent: marker.title,
        })),
      }));

      viewer = new Viewer({
        container: containerRef.current,
        panorama: initialScene.panoramaUrl,
        caption: `${tourConfig.title} / ${initialScene.title}`,
        defaultYaw: degree(initialScene.defaultYaw),
        defaultPitch: degree(initialScene.defaultPitch),
        navbar: ["zoom", "move", "markers", "markersList", "gallery", "caption", "fullscreen"],
        plugins: [
          [MarkersPlugin, {}],
          [
            GalleryPlugin,
            {
              visibleOnLoad: false,
              thumbnailSize: { width: 160, height: 90 },
            },
          ],
          [
            VirtualTourPlugin,
            {
              dataMode: "client",
              positionMode: "manual",
              renderMode: "3d",
              nodes,
              startNodeId: initialScene.id,
              preload: true,
              showLinkTooltip: true,
              transitionOptions: {
                showLoader: true,
                effect: "fade",
                rotation: true,
                speed: "20rpm",
              },
              getLinkTooltip: (_content: string, link: { data?: { label?: string } }) =>
                escapeHtml(link.data?.label ?? "Xonaga o'tish"),
            },
          ],
          [GyroscopePlugin, {}],
        ],
      });
    }

    bootViewer();

    return () => {
      cancelled = true;
      viewer?.destroy();
    };
  }, [activeTour, startScene]);

  if (!activeTour || !startScene) {
    return (
      <div className="flex aspect-[16/9] min-h-[320px] items-center justify-center rounded border border-dashed border-[#184d47]/40 bg-[#edf1eb] p-6 text-center">
        <div>
          <p className="text-sm font-semibold uppercase tracking-[0.24em] text-[#184d47]">
            360 viewer tayyor
          </p>
          <p className="mt-3 max-w-xl text-sm text-[#56615e]">
            Admin paneldan panorama fayl yuklanganda Photo Sphere Viewer shu joyda
            xonani aylantirib ko&apos;rsatadi.
          </p>
        </div>
      </div>
    );
  }

  return <div ref={containerRef} className="aspect-[16/9] min-h-[320px] overflow-hidden rounded bg-black" />;
}
