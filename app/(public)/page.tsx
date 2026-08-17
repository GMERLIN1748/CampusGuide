import Link from "next/link";
import { places } from "@/data/places";

function locationCode(slug: string, index: number) {
  const letters = slug.replace(/[^a-zA-Z]/g, "").slice(0, 3).toUpperCase();
  const base = letters.length === 3 ? letters : letters.padEnd(3, "X");
  return `${base}-${String(index + 1).padStart(2, "0")}`;
}

export default function Home() {
  const featured = places.slice(0, 3);
  const today = new Date().getFullYear() + 543;

  return (
    <main>
      {/* Hero */}
      <section className="bg-blueprint border-b border-line bg-violet-deep">
        <div className="mx-auto max-w-6xl px-5 py-20 text-white">
          <p className="font-mono text-xs uppercase tracking-[0.3em] text-brass">
            Campus Index · {today}
          </p>
          <h1 className="mt-4 max-w-2xl font-display text-4xl font-semibold leading-[1.15] sm:text-5xl">
            พาสำรวจมหาวิทยาลัย
            <br />
            ในที่เดียว
          </h1>
          <p className="mt-5 max-w-xl text-lg text-white/70">
            ค้นหาสถานที่ อาคาร และบริการต่างๆ ภายในมหาวิทยาลัยได้ง่ายๆ พร้อม
            ข้อมูลเวลาเปิด-ปิด และสิ่งอำนวยความสะดวกของแต่ละที่
          </p>

          <div className="mt-8 flex flex-wrap gap-3">
            <Link
              href="/places"
              className="rounded-sm bg-brass px-6 py-3 font-medium text-violet-deep transition-colors hover:brightness-110"
            >
              ดูสถานที่ทั้งหมด →
            </Link>
            <Link
              href="/about"
              className="rounded-sm border border-white/30 px-6 py-3 font-medium text-white transition-colors hover:border-white hover:bg-white/10"
            >
              เกี่ยวกับผู้จัดทำ
            </Link>
          </div>
        </div>
      </section>

      {/* Stat plaques */}
      <section className="border-b border-line bg-panel-tint">
        <div className="mx-auto grid max-w-6xl grid-cols-1 gap-px bg-line px-5 sm:grid-cols-3 sm:px-0">
          <div className="bg-panel p-6">
            <p className="font-mono text-3xl font-semibold text-violet">
              {String(places.length).padStart(2, "0")}
            </p>
            <p className="mt-1 font-mono text-xs uppercase tracking-wider text-ink/50">
              สถานที่ในระบบ
            </p>
          </div>
          <div className="bg-panel p-6">
            <p className="font-mono text-3xl font-semibold text-violet">24/7</p>
            <p className="mt-1 font-mono text-xs uppercase tracking-wider text-ink/50">
              ค้นหาได้ตลอดเวลา
            </p>
          </div>
          <div className="bg-panel p-6">
            <p className="font-mono text-3xl font-semibold text-violet">100%</p>
            <p className="mt-1 font-mono text-xs uppercase tracking-wider text-ink/50">
              ข้อมูลอัปเดต
            </p>
          </div>
        </div>
      </section>

      {/* Featured places — directory rows */}
      <section>
        <div className="mx-auto max-w-6xl px-5 py-16">
          <div className="flex items-end justify-between">
            <div>
              <p className="font-mono text-xs uppercase tracking-[0.25em] text-brass">
                Popular
              </p>
              <h2 className="mt-1 font-display text-2xl font-semibold text-ink">
                สถานที่แนะนำ
              </h2>
            </div>
            <Link
              href="/places"
              className="font-mono text-sm text-violet hover:underline"
            >
              ดูทั้งหมด →
            </Link>
          </div>

          <ul className="mt-8 divide-y divide-line border-y border-line">
            {featured.map((place, index) => (
              <li key={place.slug}>
                <Link
                  href={`/places/${place.slug}`}
                  className="group flex items-center gap-4 py-4 transition-colors hover:bg-panel-tint"
                >
                  <span className="shrink-0 rounded-sm bg-violet-deep px-2 py-1 font-mono text-xs text-brass">
                    {locationCode(place.slug, index)}
                  </span>
                  <span className="font-medium text-ink group-hover:text-violet">
                    {place.name}
                  </span>
                  <span className="dot-leader" aria-hidden="true" />
                  <span className="shrink-0 text-sm text-ink/50">
                    {place.building}
                  </span>
                  <span className="shrink-0 text-ink/30 transition-transform group-hover:translate-x-1 group-hover:text-violet">
                    →
                  </span>
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>
    </main>
  );
}