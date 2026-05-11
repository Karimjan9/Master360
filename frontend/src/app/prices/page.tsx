import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { PageShell } from "@/components/PageShell";
import { prices } from "@/data/starter";

export default function PricesPage() {
  return (
    <PageShell>
      <main className="mx-auto max-w-5xl px-4 py-14 sm:px-6 lg:px-8">
        <p className="text-sm font-semibold uppercase tracking-[0.2em] text-[#c8732a]">Narxlar</p>
        <h1 className="mt-3 text-4xl font-semibold">Boshlang‘ich narxlar</h1>
        <div className="mt-8 divide-y divide-black/10 rounded border border-black/10 bg-white">
          {prices.map((price) => (
            <div key={price.name} className="grid gap-3 p-5 sm:grid-cols-[1fr_auto_auto] sm:items-center">
              <p className="font-semibold">{price.name}</p>
              <p className="text-sm text-[#56615e]">Birlik: {price.unit}</p>
              <p className="font-semibold text-[#184d47]">{price.value}</p>
            </div>
          ))}
        </div>
        <Link
          href="/contact"
          className="mt-8 inline-flex items-center gap-2 rounded bg-[#184d47] px-5 py-3 text-sm font-semibold text-white hover:bg-[#123b36]"
        >
          Aniq narx uchun bog‘lanish <ArrowRight size={17} />
        </Link>
      </main>
    </PageShell>
  );
}
