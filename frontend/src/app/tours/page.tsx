import Link from "next/link";
import { Camera, Move3D } from "lucide-react";
import { PageShell } from "@/components/PageShell";
import { TourViewer } from "@/components/TourViewer";
import { demoTour } from "@/data/demoTour";

export default function ToursPage() {
  return (
    <PageShell>
      <main className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
        <div className="grid gap-8 lg:grid-cols-[.85fr_1.15fr]">
          <div>
            <p className="text-sm font-semibold uppercase tracking-[0.2em] text-[#c8732a]">360 tur</p>
            <h1 className="mt-3 text-4xl font-semibold">Virtual ko‘rish sahifasi</h1>
            <p className="mt-4 leading-7 text-[#56615e]">
              Photo Sphere Viewer orqali panorama, hotspot, marker va fullscreen
              rejim ishlaydi. Admin paneldan panorama yuklanganda shu sahifa
              real turga ulanadi.
            </p>
            <div className="mt-6 grid gap-3 text-sm">
              <div className="flex items-center gap-3 rounded border border-black/10 bg-white p-4">
                <Camera className="text-[#184d47]" size={20} />
                <span>Bitta xona yoki ko‘p xonali virtual tur</span>
              </div>
              <div className="flex items-center gap-3 rounded border border-black/10 bg-white p-4">
                <Move3D className="text-[#184d47]" size={20} />
                <span>Hotspot orqali xonadan xonaga o‘tish</span>
              </div>
            </div>
            <Link
              href="/contact"
              className="mt-6 inline-flex rounded bg-[#c8732a] px-5 py-3 text-sm font-semibold text-white hover:bg-[#aa5f20]"
            >
              Shunaqa remont buyurtma qilish
            </Link>
          </div>
          <TourViewer tour={demoTour} />
        </div>
      </main>
    </PageShell>
  );
}
