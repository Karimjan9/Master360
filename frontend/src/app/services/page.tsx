import { PageShell } from "@/components/PageShell";
import { services } from "@/data/starter";

export default function ServicesPage() {
  return (
    <PageShell>
      <main className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
        <p className="text-sm font-semibold uppercase tracking-[0.2em] text-[#c8732a]">Xizmatlar</p>
        <h1 className="mt-3 text-4xl font-semibold">Remont xizmatlari katalogi</h1>
        <div className="mt-8 grid gap-4 md:grid-cols-2">
          {services.map((service) => (
            <article key={service.name} className="rounded border border-black/10 bg-white p-6">
              <h2 className="text-xl font-semibold">{service.name}</h2>
              <p className="mt-3 leading-7 text-[#56615e]">{service.text}</p>
              <p className="mt-5 font-semibold text-[#184d47]">{service.price}</p>
            </article>
          ))}
        </div>
      </main>
    </PageShell>
  );
}
