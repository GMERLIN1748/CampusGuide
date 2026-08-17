import Link from "next/link";

const adminLinks = [{ href: "/placemanagement", label: "จัดการสถานที่" }];

export default function BackofficeLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="min-h-screen bg-slate-900 text-slate-100">
      <div className="flex">
        <aside className="hidden w-60 shrink-0 border-r border-slate-800 bg-slate-950 p-5 md:block">
          <p className="text-xs font-semibold uppercase tracking-widest text-slate-500">
            Backoffice
          </p>
          <p className="mt-1 text-lg font-bold text-white">
            Campus Guide Admin
          </p>

          <nav aria-label="เมนูผู้ดูแลระบบ" className="mt-8">
            <ul className="space-y-1">
              {adminLinks.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="block rounded-lg px-3 py-2 text-sm text-slate-300 hover:bg-slate-800 hover:text-white"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          <Link
            href="/"
            className="mt-10 block text-xs text-slate-500 hover:text-slate-300"
          >
            ← กลับหน้าเว็บหลัก
          </Link>
        </aside>

        <div className="flex-1">
          <header className="border-b border-slate-800 bg-slate-900 px-6 py-4">
            <p className="text-sm text-slate-400">Admin panel</p>
          </header>
          <main className="px-6 py-8">{children}</main>
        </div>
      </div>
    </div>
  );
}