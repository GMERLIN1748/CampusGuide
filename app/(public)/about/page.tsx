import Breadcrumbs from "@/components/Breadcrumbs";

export const metadata = {
  title: "เกี่ยวกับ | Campus Guide",
};

export default function AboutPage() {
  return (
    <main className="mx-auto max-w-4xl px-5 py-12">
      <Breadcrumbs
        items={[{ label: "หน้าแรก", href: "/" }, { label: "เกี่ยวกับ" }]}
      />

      <p className="text-sm font-semibold text-purple-700">About this project</p>
      <h1 className="mt-2 text-4xl font-bold">เกี่ยวกับผู้จัดทำ</h1>

      <div className="mt-8 rounded-2xl border bg-white p-6">
        <h2 className="text-xl font-semibold">ชื่อ-นามสกุล</h2>
        <p className="mt-2 text-slate-600">[นาย กฤติน อินทร์ตระกูล]</p>

        <h2 className="mt-6 text-xl font-semibold">รหัสนักศึกษา / สาขา</h2>
        <p className="mt-2 text-slate-600">[673450030-6 สาขาวิทยาการคอมพิวเตอร์ ชั้นปี 3]</p>

        <h2 className="mt-6 text-xl font-semibold">เกี่ยวกับโปรเจกต์</h2>
        <p className="mt-2 text-slate-600">
          Campus Guide เว็บไซต์แนะนำสถานที่ภายในมหาวิทยาลัย พัฒนาด้วย
          Next.js (App Router), TypeScript และ Tailwind CSS
        </p>
      </div>
    </main>
  );
}