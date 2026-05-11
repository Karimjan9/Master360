import Link from "next/link";
import { BarChart3, BriefcaseBusiness, Images, Inbox, Settings } from "lucide-react";
import { PageShell } from "@/components/PageShell";
import { adminModules } from "@/data/admin";

const icons = [BriefcaseBusiness, Images, BarChart3, Settings, Inbox, Settings, BarChart3];

export default function AdminPage() {
  return (
    <PageShell>
      <main className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
        <p className="text-sm font-semibold uppercase tracking-[0.2em] text-[#c8732a]">Admin panel</p>
        <h1 className="mt-3 text-4xl font-semibold">Boshqaruv modullari</h1>
        <p className="mt-4 max-w-2xl leading-7 text-[#56615e]">
          Bu sahifa hozircha UI skelet. Keyingi bosqichda Laravel Sanctum login
          va admin CRUD ekranlari ulanadi.
        </p>
        <div className="mt-8 grid gap-4 md:grid-cols-2 xl:grid-cols-3">
          {adminModules.map((module, index) => {
            const Icon = icons[index] ?? Settings;

            return (
              <Link
                key={module.key}
                href={`/admin/${module.key}`}
                className="rounded border border-black/10 bg-white p-5 transition hover:border-[#184d47]/45 hover:shadow-sm"
              >
                <Icon className="text-[#184d47]" size={22} />
                <h2 className="mt-4 text-lg font-semibold">{module.name}</h2>
                <p className="mt-2 text-sm leading-6 text-[#56615e]">{module.description}</p>
                <p className="mt-5 text-xs font-semibold uppercase tracking-[0.16em] text-[#c8732a]">
                  {module.endpoint}
                </p>
              </Link>
            );
          })}
        </div>
      </main>
    </PageShell>
  );
}
