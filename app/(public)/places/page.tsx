import { places } from "@/data/places";
import Link from "next/link";
import Breadcrumbs from "@/components/Breadcrumbs";

function locationCode(slug: string, index: number) {
  const letters = slug.replace(/[^a-zA-Z]/g, "").slice(0, 3).toUpperCase();
  const base = letters.length === 3 ? letters : letters.padEnd(3, "X");
  return `${base}-${String(index + 1).padStart(2, "0")}`;
}

export const metadata = {
  title: "สถานที่ทั้งหมด | Campus Guide",
};

export default function Page() {
  return (
    <main className="mx-auto max-w-6xl px-5 py-12">
      <Breadcrumbs
        items={[{ label: "หน้าแรก", href: "/" }, { label: "สถานที่" }]}
      />

      <p className="font-mono text-xs uppercase tracking-[0.25em] text-brass">
        Directory
      </p>
      <h1 className="mt-2 font-display text-4xl font-semibold text-ink">
        สถานที่ทั้งหมด
      </h1>
      <p className="mt-2 font-mono text-sm text-ink/50">
        พบทั้งหมด {String(places.length).padStart(2, "0")} รายการในระบบ
      </p>

      <ul className="mt-8 divide-y divide-line border border-line">
        {places.map((place, index) => (
          <li key={place.slug}>
            <Link
              href={`/places/${place.slug}`}
              className="group flex flex-col gap-3 p-5 transition-colors hover:bg-panel-tint sm:flex-row sm:items-start"
            >
              <span className="inline-flex w-fit shrink-0 items-center rounded-sm bg-violet-deep px-2.5 py-1 font-mono text-xs text-brass">
                {locationCode(place.slug, index)}
              </span>

              <div className="min-w-0 flex-1">
                <div className="flex items-baseline">
                  <h2 className="font-display text-lg font-semibold text-ink group-hover:text-violet">
                    {place.name}
                  </h2>
                  <span className="dot-leader hidden sm:block" aria-hidden="true" />
                  <span className="hidden shrink-0 font-mono text-xs text-ink/40 sm:block">
                    {place.openHours}
                  </span>
                </div>

                <p className="mt-1.5 text-sm text-ink/60">{place.summary}</p>
                <p className="mt-2 font-mono text-xs text-ink/40">
                  {place.building}
                </p>

                <div className="mt-3 flex flex-wrap gap-1.5">
                  {place.facilities.slice(0, 3).map((facility) => (
                    <span
                      key={facility}
                      className="rounded-sm border border-line px-2 py-0.5 text-xs font-medium text-violet"
                    >
                      {facility}
                    </span>
                  ))}
                  {place.facilities.length > 3 && (
                    <span className="rounded-sm border border-line px-2 py-0.5 text-xs font-medium text-ink/40">
                      +{place.facilities.length - 3}
                    </span>
                  )}
                </div>
              </div>

              <span className="shrink-0 self-center text-ink/30 transition-transform group-hover:translate-x-1 group-hover:text-violet">
                →
              </span>
            </Link>
          </li>
        ))}
      </ul>
    </main>
  );
}