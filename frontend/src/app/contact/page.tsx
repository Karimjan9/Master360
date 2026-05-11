import { MapPin, MessageCircle, Phone } from "lucide-react";
import { ContactForm } from "@/components/ContactForm";
import { PageShell } from "@/components/PageShell";

export default function ContactPage() {
  return (
    <PageShell>
      <main className="mx-auto grid max-w-7xl gap-8 px-4 py-14 sm:px-6 lg:grid-cols-[.85fr_1.15fr] lg:px-8">
        <section>
          <p className="text-sm font-semibold uppercase tracking-[0.2em] text-[#c8732a]">Aloqa</p>
          <h1 className="mt-3 text-4xl font-semibold">Ariza qoldiring</h1>
          <p className="mt-4 leading-7 text-[#56615e]">
            Forma backendga yuboriladi. Telegram bot sozlangan bo‘lsa, admin
            arizani darhol Telegramda oladi.
          </p>
          <div className="mt-8 grid gap-3">
            <a href="tel:+998900000000" className="flex items-center gap-3 rounded border border-black/10 bg-white p-4">
              <Phone className="text-[#184d47]" size={20} />
              <span>+998 90 000 00 00</span>
            </a>
            <a href="https://t.me/" className="flex items-center gap-3 rounded border border-black/10 bg-white p-4">
              <MessageCircle className="text-[#184d47]" size={20} />
              <span>Telegram</span>
            </a>
            <div className="flex items-center gap-3 rounded border border-black/10 bg-white p-4">
              <MapPin className="text-[#184d47]" size={20} />
              <span>Toshkent, Uzbekistan</span>
            </div>
          </div>
        </section>
        <ContactForm />
      </main>
    </PageShell>
  );
}
