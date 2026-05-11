import { SiteHeader } from "./SiteHeader";

export function PageShell({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <div className="min-h-screen bg-[#f7f5f0] text-[#18201f]">
      <SiteHeader />
      {children}
    </div>
  );
}
