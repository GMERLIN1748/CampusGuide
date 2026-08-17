import Link from "next/link";

const links = [
  { href: "/", label: "หน้าแรก" },
  { href: "/places", label: "สถานที่" },
  { href: "/about", label: "เกี่ยวกับ" },
];

export default function PublicLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="min-h-screen bg-purple-50 text-slate-900">
      <header className="border-b bg-white">
        <nav
          aria-label="เมนูหลัก"
          className="mx-auto flex max-w-6xl items-center justify-between px-5 py-4"
        >
          <Link href="/" className="text-lg font-bold text-purple-800">
            Campus Guide
          </Link>
          <ul className="flex gap-5">
            {links.map((link) => (
              <li key={link.href}>
                <Link href={link.href} className="hover:text-purple-700">
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
      </header>
      {children}
      <footer className="mt-16 border-t py-8 text-center text-sm text-slate-500">
        <p>ข้อมูลตัวอย่างเพื่อการเรียนรู้</p>

        <Link
          href="/placemanagement"
          className="mt-2 inline-block text-sm text-slate-400 hover:text-purple-700 hover:underline"
        >
          Admin panel 
        </Link>
      </footer>
    </div>
  );
}