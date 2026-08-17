# Campus Guide

เว็บไซต์แนะนำสถานที่ภายในมหาวิทยาลัย พัฒนาด้วย Next.js (App Router), TypeScript
และ Tailwind CSS แบ่งเป็น 2 ส่วนหลัก คือส่วนสำหรับผู้ใช้ทั่วไป (Public) และ
ส่วนจัดการข้อมูลสำหรับผู้ดูแลระบบ (Backoffice) ซึ่งแต่ละส่วนมี Layout เป็นของตัวเอง

## Route map

| Route              | หน้า                              | Layout     |
| ------------------- | ----------------------------------- | ---------- |
| `/`                 | หน้าแรก                            | Public     |
| `/about`            | เกี่ยวกับผู้จัดทำ                   | Public     |
| `/places`           | รายการสถานที่ทั้งหมด                | Public     |
| `/places/[slug]`    | รายละเอียดของสถานที่ 1 แห่ง          | Public     |
| `/placemanagement`  | จัดการสถานที่ทั้งหมด (สำหรับแอดมิน)  | Backoffice |

## โครงสร้างไฟล์ในโปรเจกต์

\`\`\`
campus/
├── app/
│   ├── layout.tsx                 # Root layout (html/body)
│   ├── globals.css
│   ├── favicon.ico
│   ├── (public)/                  # กลุ่ม route สำหรับผู้ใช้ทั่วไป
│   │   ├── layout.tsx             # Layout: header + nav + footer
│   │   ├── page.tsx               # หน้าแรก "/"
│   │   ├── about/
│   │   │   └── page.tsx           # หน้า "/about"
│   │   └── places/
│   │       ├── layout.tsx         # Layout ย่อยของหน้าสถานที่
│   │       ├── page.tsx           # หน้า "/places"
│   │       └── [slug]/
│   │           ├── page.tsx       # หน้า "/places/[slug]"
│   │           └── not-found.tsx
│   └── (backoffice)/              # กลุ่ม route สำหรับผู้ดูแลระบบ
│       ├── layout.tsx             # Layout แยกต่างหาก (sidebar สไตล์ backoffice)
│       └── placemanagement/
│           └── page.tsx           # หน้า "/placemanagement"
│
├── components/
│   └── Breadcrumbs.tsx            # Component แสดงตำแหน่งหน้าปัจจุบัน
│
├── data/
│   └── places.ts                  # ข้อมูลสถานที่ + type Place + findPlace()
│
└── README.md
\`\`\`

## การรันโปรเจกต์

\`\`\`bash
npm install
npm run dev
\`\`\`

เปิด [http://localhost:3000](http://localhost:3000)

## สิ่งที่ยังไม่ได้ทำ

- หน้า `/placemanagement` ยังเป็นแบบอ่านอย่างเดียว ยังไม่รองรับการแก้ไข/ลบข้อมูลจริง