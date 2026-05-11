import Link from "next/link";
import { Hammer, Menu } from "lucide-react";

const links = [
  { href: "/services", label: "Xizmatlar" },
  { href: "/portfolio", label: "Portfolio" },
  { href: "/tours", label: "360 tur" },
  { href: "/prices", label: "Narxlar" },
  { href: "/contact", label: "Aloqa" },
  { href: "/admin", label: "Admin" },
];

export function SiteHeader() {
  return (
    <header className="sticky top-0 z-40 border-b border-black/10 bg-[#f7f5f0]/95 backdrop-blur">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-3 sm:px-6 lg:px-8">
        <Link href="/" className="flex items-center gap-2 font-semibold">
          <span className="grid h-9 w-9 place-items-center rounded bg-[#184d47] text-white">
            <Hammer size={18} />
          </span>
          <span>Master360</span>
        </Link>
        <nav className="hidden items-center gap-6 text-sm text-[#4c5a57] md:flex">
          {links.map((link) => (
            <Link key={link.href} href={link.href} className="hover:text-[#184d47]">
              {link.label}
            </Link>
          ))}
        </nav>
        <Link
          href="/contact"
          className="hidden rounded bg-[#c8732a] px-4 py-2 text-sm font-semibold text-white hover:bg-[#aa5f20] sm:inline-flex"
        >
          Ariza qoldirish
        </Link>
        <button
          className="grid h-10 w-10 place-items-center rounded border border-black/10 md:hidden"
          aria-label="Menyuni ochish"
          type="button"
        >
          <Menu size={20} />
        </button>
      </div>
    </header>
  );
}
