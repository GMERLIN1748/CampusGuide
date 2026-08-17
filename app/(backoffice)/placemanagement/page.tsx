import { places } from "@/data/places";
import Breadcrumbs from "@/components/Breadcrumbs";

export const metadata = {
  title: "จัดการสถานที่ | Admin",
};

export default function PlaceManagementPage() {
  return (
    <div>
      <Breadcrumbs items={[{ label: "Admin" }, { label: "จัดการสถานที่" }]} />

      <h1 className="text-2xl font-bold text-white">จัดการสถานที่</h1>
      <p className="mt-1 text-sm text-slate-400">
        รายการสถานที่ทั้งหมดในระบบ ({places.length} รายการ) — ยังไม่รองรับ
        การแก้ไข/ลบในเวอร์ชันนี้
      </p>

      <div className="mt-6 overflow-x-auto rounded-xl border border-slate-800">
        <table className="min-w-full divide-y divide-slate-800 text-sm">
          <thead className="bg-slate-950 text-left text-slate-400">
            <tr>
              <th className="px-4 py-3 font-medium">Slug</th>
              <th className="px-4 py-3 font-medium">ชื่อสถานที่</th>
              <th className="px-4 py-3 font-medium">อาคาร</th>
              <th className="px-4 py-3 font-medium">เวลาเปิด</th>
              <th className="px-4 py-3 font-medium">สิ่งอำนวยความสะดวก</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-800">
            {places.map((place) => (
              <tr key={place.slug} className="text-slate-200">
                <td className="px-4 py-3 font-mono text-xs text-slate-400">
                  {place.slug}
                </td>
                <td className="px-4 py-3 font-medium">{place.name}</td>
                <td className="px-4 py-3 text-slate-300">{place.building}</td>
                <td className="px-4 py-3 text-slate-300">
                  {place.openHours}
                </td>
                <td className="px-4 py-3 text-slate-300">
                  {place.facilities.join(", ")}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}