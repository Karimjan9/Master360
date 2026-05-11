import { PageShell } from "@/components/PageShell";
import { TourViewer } from "@/components/TourViewer";
import { demoTour } from "@/data/demoTour";

export default function TourDetailPage({ params }: Readonly<{ params: { slug: string } }>) {
  const tour = params.slug === demoTour.slug ? demoTour : undefined;

  return (
    <PageShell>
      <main className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
        <p className="text-sm font-semibold uppercase tracking-[0.2em] text-[#c8732a]">360 tur</p>
        <h1 className="mt-3 text-4xl font-semibold">{params.slug}</h1>
        <p className="mt-4 max-w-2xl leading-7 text-[#56615e]">
          Bu sahifa Laravel API dan `/api/tours/{params.slug}` ma&apos;lumotini
          olib, panorama va hotspotlarni ko&apos;rsatadi. Demo slug ochilganda
          Photo Sphere Viewer virtual tur namunasi ishlaydi.
        </p>
        <div className="mt-8">
          <TourViewer caption={params.slug} tour={tour} />
        </div>
      </main>
    </PageShell>
  );
}
