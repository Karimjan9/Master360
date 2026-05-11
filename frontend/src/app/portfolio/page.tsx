import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { PageShell } from "@/components/PageShell";
import { portfolioItems } from "@/data/starter";

export default function PortfolioPage() {
  return (
    <PageShell>
      <main className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
        <p className="text-sm font-semibold uppercase tracking-[0.2em] text-[#c8732a]">Portfolio</p>
        <h1 className="mt-3 text-4xl font-semibold">Bajarilgan remont ishlari</h1>
        <div className="mt-8 grid gap-5 lg:grid-cols-3">
          {portfolioItems.map((item) => (
            <article key={item.title} className="overflow-hidden rounded border border-black/10 bg-white">
              <div className="aspect-[4/3] bg-cover bg-center" style={{ backgroundImage: `url('${item.image}')` }} />
              <div className="p-5">
                <h2 className="text-lg font-semibold">{item.title}</h2>
                <div className="mt-4 grid grid-cols-3 gap-2 text-xs text-[#56615e]">
                  <span>{item.location}</span>
                  <span>{item.area}</span>
                  <span>{item.duration}</span>
                </div>
                <Link
                  href="/tours/demo-remont-tour"
                  className="mt-5 inline-flex items-center gap-2 text-sm font-semibold text-[#184d47]"
                >
                  360 ko‘rish <ArrowRight size={16} />
                </Link>
              </div>
            </article>
          ))}
        </div>
      </main>
    </PageShell>
  );
}
