import Link from "next/link";
import { ArrowRight, BadgeCheck, Camera, Phone, Ruler, Sparkles } from "lucide-react";
import { PageShell } from "@/components/PageShell";
import { TourViewer } from "@/components/TourViewer";
import { demoTour } from "@/data/demoTour";
import { portfolioItems, prices, processSteps, services } from "@/data/starter";

export default function Home() {
  return (
    <PageShell>
      <main>
        <section
          className="relative min-h-[82vh] bg-cover bg-center"
          style={{
            backgroundImage:
              "linear-gradient(90deg, rgba(24,32,31,.88), rgba(24,32,31,.56), rgba(24,32,31,.18)), url('https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=1800&q=85')",
          }}
        >
          <div className="mx-auto flex min-h-[82vh] max-w-7xl items-center px-4 py-20 sm:px-6 lg:px-8">
            <div className="max-w-3xl text-white">
              <p className="text-sm font-semibold uppercase tracking-[0.24em] text-[#eabf82]">
                Remont ustalari uchun portfolio
              </p>
              <h1 className="mt-5 text-4xl font-semibold leading-tight sm:text-6xl">
                Master360
              </h1>
              <p className="mt-5 max-w-2xl text-base leading-8 text-white/86 sm:text-lg">
                Xizmatlar, oldin/keyin rasmlar, narxlar, 360 virtual tur va
                Telegramga tushadigan mijoz arizalari bitta tizimda.
              </p>
              <div className="mt-8 flex flex-wrap gap-3">
                <Link
                  href="/portfolio"
                  className="inline-flex items-center gap-2 rounded bg-[#c8732a] px-5 py-3 text-sm font-semibold text-white hover:bg-[#aa5f20]"
                >
                  Ishlarni ko‘rish <ArrowRight size={18} />
                </Link>
                <Link
                  href="/tours"
                  className="inline-flex items-center gap-2 rounded border border-white/35 px-5 py-3 text-sm font-semibold text-white hover:bg-white/10"
                >
                  360 demo <Camera size={18} />
                </Link>
              </div>
            </div>
          </div>
        </section>

        <section className="border-y border-black/10 bg-white">
          <div className="mx-auto grid max-w-7xl gap-4 px-4 py-5 sm:grid-cols-3 sm:px-6 lg:px-8">
            {[
              ["24 soat", "arizaga tez javob"],
              ["WebP", "rasmlar optimizatsiyasi"],
              ["360", "xona ichida virtual ko‘rish"],
            ].map(([value, label]) => (
              <div key={value} className="flex items-center gap-3">
                <BadgeCheck className="text-[#184d47]" size={20} />
                <p className="text-sm text-[#56615e]">
                  <span className="font-semibold text-[#18201f]">{value}</span> {label}
                </p>
              </div>
            ))}
          </div>
        </section>

        <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
          <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
            <div>
              <p className="text-sm font-semibold uppercase tracking-[0.2em] text-[#c8732a]">
                Xizmatlar
              </p>
              <h2 className="mt-3 text-3xl font-semibold">Usta ishlarini aniq ko‘rsatish</h2>
            </div>
            <Link href="/services" className="inline-flex items-center gap-2 text-sm font-semibold text-[#184d47]">
              Barcha xizmatlar <ArrowRight size={16} />
            </Link>
          </div>
          <div className="mt-8 grid gap-4 md:grid-cols-2 lg:grid-cols-4">
            {services.map((service) => (
              <article key={service.name} className="rounded border border-black/10 bg-white p-5">
                <Sparkles className="text-[#c8732a]" size={22} />
                <h3 className="mt-4 text-lg font-semibold">{service.name}</h3>
                <p className="mt-3 text-sm leading-6 text-[#56615e]">{service.text}</p>
                <p className="mt-5 text-sm font-semibold text-[#184d47]">{service.price}</p>
              </article>
            ))}
          </div>
        </section>

        <section className="bg-[#184d47] py-16 text-white">
          <div className="mx-auto grid max-w-7xl gap-8 px-4 sm:px-6 lg:grid-cols-[.8fr_1.2fr] lg:px-8">
            <div>
              <p className="text-sm font-semibold uppercase tracking-[0.2em] text-[#eabf82]">
                360 ko‘rish
              </p>
              <h2 className="mt-3 text-3xl font-semibold">Xonani sayt ichida aylantirib ko‘rish</h2>
              <p className="mt-4 text-sm leading-7 text-white/78">
                Har bir xona alohida panorama bo‘ladi. Hotspot orqali zal,
                oshxona, yotoqxona va hammom orasida yurish mumkin.
              </p>
            </div>
            <TourViewer tour={demoTour} />
          </div>
        </section>

        <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
          <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
            <div>
              <p className="text-sm font-semibold uppercase tracking-[0.2em] text-[#c8732a]">
                Portfolio
              </p>
              <h2 className="mt-3 text-3xl font-semibold">Bajarilgan ishlar vitrini</h2>
            </div>
            <Link href="/portfolio" className="inline-flex items-center gap-2 text-sm font-semibold text-[#184d47]">
              Portfolio sahifasi <ArrowRight size={16} />
            </Link>
          </div>
          <div className="mt-8 grid gap-5 lg:grid-cols-3">
            {portfolioItems.map((item) => (
              <article key={item.title} className="overflow-hidden rounded border border-black/10 bg-white">
                <div className="aspect-[4/3] bg-cover bg-center" style={{ backgroundImage: `url('${item.image}')` }} />
                <div className="p-5">
                  <h3 className="text-lg font-semibold">{item.title}</h3>
                  <div className="mt-4 grid grid-cols-3 gap-2 text-xs text-[#56615e]">
                    <span>{item.location}</span>
                    <span>{item.area}</span>
                    <span>{item.duration}</span>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </section>

        <section className="border-y border-black/10 bg-white py-16">
          <div className="mx-auto grid max-w-7xl gap-8 px-4 sm:px-6 lg:grid-cols-2 lg:px-8">
            <div>
              <p className="text-sm font-semibold uppercase tracking-[0.2em] text-[#c8732a]">
                Ish jarayoni
              </p>
              <h2 className="mt-3 text-3xl font-semibold">Mijoz tushunadigan jarayon</h2>
              <div className="mt-8 grid gap-3">
                {processSteps.map((step, index) => (
                  <div key={step} className="flex items-center gap-4 rounded border border-black/10 p-4">
                    <span className="grid h-9 w-9 place-items-center rounded bg-[#184d47] text-sm font-semibold text-white">
                      {index + 1}
                    </span>
                    <span className="font-medium">{step}</span>
                  </div>
                ))}
              </div>
            </div>
            <div>
              <p className="text-sm font-semibold uppercase tracking-[0.2em] text-[#c8732a]">
                Narxlar
              </p>
              <h2 className="mt-3 text-3xl font-semibold">Boshlang‘ich smeta</h2>
              <div className="mt-8 divide-y divide-black/10 rounded border border-black/10">
                {prices.map((price) => (
                  <div key={price.name} className="flex items-center justify-between gap-4 p-4">
                    <div>
                      <p className="font-medium">{price.name}</p>
                      <p className="text-sm text-[#56615e]">Birlik: {price.unit}</p>
                    </div>
                    <p className="text-right font-semibold text-[#184d47]">{price.value}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        <section className="mx-auto grid max-w-7xl gap-6 px-4 py-16 sm:px-6 lg:grid-cols-[1fr_.9fr] lg:px-8">
          <div>
            <p className="text-sm font-semibold uppercase tracking-[0.2em] text-[#c8732a]">
              Aloqa
            </p>
            <h2 className="mt-3 text-3xl font-semibold">Remont uchun ariza qabul qilish</h2>
            <p className="mt-4 max-w-2xl text-sm leading-7 text-[#56615e]">
              Forma Laravel API ga yuboriladi, backend esa arizani bazaga yozib,
              Telegram botga xabar beradi.
            </p>
          </div>
          <div className="grid gap-3 rounded border border-black/10 bg-white p-5">
            <div className="flex items-center gap-3">
              <Phone className="text-[#184d47]" size={20} />
              <span className="font-semibold">+998 90 000 00 00</span>
            </div>
            <div className="flex items-center gap-3">
              <Ruler className="text-[#184d47]" size={20} />
              <span>Toshkent va viloyatlar bo‘yicha xizmat</span>
            </div>
            <Link
              href="/contact"
              className="mt-2 inline-flex items-center justify-center gap-2 rounded bg-[#184d47] px-5 py-3 text-sm font-semibold text-white hover:bg-[#123b36]"
            >
              Ariza formasiga o‘tish <ArrowRight size={17} />
            </Link>
          </div>
        </section>
      </main>
    </PageShell>
  );
}
