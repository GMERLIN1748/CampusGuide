import { Metadata } from "next";
import { findPlace, places } from "@/data/places";
import NotFound from "./not-found";
import Breadcrumbs from "@/components/Breadcrumbs";

function locationCode(slug: string, index: number) {
  const letters = slug.replace(/[^a-zA-Z]/g, "").slice(0, 3).toUpperCase();
  const base = letters.length === 3 ? letters : letters.padEnd(3, "X");
  return `${base}-${String(index + 1).padStart(2, "0")}`;
}

type Props = {
  params: Promise<{ slug: string }>;
};

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const place = findPlace(slug);

  if (!place) return { title: "ไม่พบสถานที่" };

  return {
    title: `${place.name} | Campus Guide`,
    description: place.summary,
  };
}

export default async function Page({ params }: Props) {
  const { slug } = await params;
  const place = findPlace(slug);

  if (place === undefined) {
    return <NotFound />;
  }

  const index = places.findIndex((p) => p.slug === slug);

  return (
    <main className="mx-auto max-w-4xl px-5 py-12">
      <Breadcrumbs
        items={[
          { label: "หน้าแรก", href: "/" },
          { label: "สถานที่", href: "/places" },
          { label: place.name },
        ]}
      />

      {/* Plaque header */}
      <div className="bg-blueprint rounded-sm border border-line bg-violet-deep p-8 text-white">
        <span className="inline-block rounded-sm bg-brass px-3 py-1 font-mono text-sm font-semibold text-violet-deep">
          {locationCode(place.slug, index)}
        </span>
        <h1 className="mt-4 font-display text-4xl font-semibold">
          {place.name}
        </h1>
        <p className="mt-3 max-w-xl text-white/70">{place.summary}</p>
      </div>

      {/* Info plates */}
      <div className="mt-6 grid gap-px overflow-hidden border border-line bg-line sm:grid-cols-2">
        <div className="flex gap-3 bg-panel p-6">
          <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-sm bg-panel-tint text-lg">
            🏢
          </div>
          <div>
            <p className="font-mono text-xs uppercase tracking-wider text-ink/40">
              อาคาร
            </p>
            <p className="mt-1 font-medium text-ink">{place.building}</p>
          </div>
        </div>

        <div className="flex gap-3 bg-panel p-6">
          <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-sm bg-panel-tint text-lg">
            🕒
          </div>
          <div>
            <p className="font-mono text-xs uppercase tracking-wider text-ink/40">
              เวลาเปิด
            </p>
            <p className="mt-1 font-medium text-ink">{place.openHours}</p>
          </div>
        </div>
      </div>

      {/* Facilities */}
      <div className="mt-10">
        <p className="font-mono text-xs uppercase tracking-[0.25em] text-brass">
          Facilities
        </p>
        <h2 className="mt-1 font-display text-xl font-semibold text-ink">
          สิ่งอำนวยความสะดวก
        </h2>
        <div className="mt-4 flex flex-wrap gap-2">
          {place.facilities.map((facility) => (
            <span
              key={facility}
              className="rounded-sm border border-line px-3.5 py-1.5 text-sm font-medium text-violet"
            >
              {facility}
            </span>
          ))}
        </div>
      </div>
    </main>
  );
}