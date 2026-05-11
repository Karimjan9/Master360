import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, Database, Plus } from "lucide-react";
import { PageShell } from "@/components/PageShell";
import { getAdminModule } from "@/data/admin";

export default function AdminModulePage({
  params,
}: Readonly<{ params: { module: string } }>) {
  const adminModule = getAdminModule(params.module);

  if (!adminModule) {
    notFound();
  }

  return (
    <PageShell>
      <main className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
        <Link href="/admin" className="inline-flex items-center gap-2 text-sm font-semibold text-[#184d47]">
          <ArrowLeft size={16} /> Admin panel
        </Link>
        <div className="mt-6 flex flex-col justify-between gap-4 md:flex-row md:items-end">
          <div>
            <p className="text-sm font-semibold uppercase tracking-[0.2em] text-[#c8732a]">
              {adminModule.endpoint}
            </p>
            <h1 className="mt-3 text-4xl font-semibold">{adminModule.name}</h1>
            <p className="mt-4 max-w-2xl leading-7 text-[#56615e]">{adminModule.description}</p>
          </div>
          <button
            type="button"
            className="inline-flex h-11 items-center justify-center gap-2 rounded bg-[#184d47] px-5 text-sm font-semibold text-white hover:bg-[#123b36]"
          >
            <Plus size={17} /> Yangi qo‘shish
          </button>
        </div>

        <section className="mt-8 overflow-hidden rounded border border-black/10 bg-white">
          <div className="flex items-center justify-between border-b border-black/10 p-4">
            <div className="flex items-center gap-3">
              <Database className="text-[#184d47]" size={20} />
              <h2 className="font-semibold">CRUD jadvali</h2>
            </div>
            <span className="rounded bg-[#edf1eb] px-3 py-1 text-xs font-semibold text-[#184d47]">
              Sanctum auth
            </span>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full min-w-[720px] text-left text-sm">
              <thead className="bg-[#f7f5f0] text-xs uppercase tracking-[0.14em] text-[#56615e]">
                <tr>
                  {adminModule.fields.map((field) => (
                    <th key={field} className="px-4 py-3 font-semibold">
                      {field}
                    </th>
                  ))}
                  <th className="px-4 py-3 font-semibold">Amal</th>
                </tr>
              </thead>
              <tbody>
                <tr className="border-t border-black/10">
                  {adminModule.fields.map((field) => (
                    <td key={field} className="px-4 py-4 text-[#56615e]">
                      -
                    </td>
                  ))}
                  <td className="px-4 py-4">
                    <div className="flex gap-2">
                      <button className="rounded border border-black/10 px-3 py-2 text-xs font-semibold text-[#184d47]">
                        Tahrirlash
                      </button>
                      <button className="rounded border border-black/10 px-3 py-2 text-xs font-semibold text-[#a2402a]">
                        O‘chirish
                      </button>
                    </div>
                  </td>
                </tr>
              </tbody>
            </table>
          </div>
        </section>
      </main>
    </PageShell>
  );
}
