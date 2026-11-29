# ไลบรารีภายนอก (เก็บในเว็บเอง ไม่พึ่ง CDN) — ลูน่า 30 พ.ย. 69
- three.module.min.js + three-addons/ = Three.js r160 (MIT, three-LICENSE.txt) — ดึงจาก jsdelivr npm three@0.160.0
  - แก้เฉพาะ import `'three'` ในไฟล์ addons ให้ชี้ไฟล์ในเครื่อง (ไม่ต้องใช้ importmap)
- gsap.min.js + ScrollTrigger.min.js = GSAP 3.12.5 (GreenSock Standard "no charge" license https://gsap.com/standard-license ใช้เชิงพาณิชย์ได้ฟรี)
- โหลดเฉพาะเครื่องที่ได้ฉาก 3D (assets/js/hero3d.js) · เครื่องอื่นไม่ดาวน์โหลดเลย
