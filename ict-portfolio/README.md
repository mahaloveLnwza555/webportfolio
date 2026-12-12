# 🚀 ICT Student Single-Page Web Portfolio
### สำหรับ: นายรัฐภูมิ จันเครือยิ้ม (Rattapoon Chankhrueayim)
**สาขาเทคโนโลยีสารสนเทศและการสื่อสาร (ICT) | เกรดเฉลี่ยสะสม (GPAX) 3.22**

---

## 🎨 การสุ่มองค์ประกอบการออกแบบ (Random Design Specifications)
โปรเจกต์นี้ได้รับการดีไซน์ขึ้นตามข้อกำหนดการสุ่มองค์ประกอบดังนี้:
1. **[RANDOM COLOR PALETTE]**: **Cyan / Teal Accent** ผสานโทนสี **Electric Indigo** ให้มู้ดความไฮเทค ล้ำสมัย และน่าเชื่อถือ
2. **[RANDOM TEMPLATE STYLE]**: **Modern Glassmorphism** (พื้นหลังกระจกเบลอโปร่งแสง Frosted Glass, Ambient Dynamic Lighting Mesh และ Neon Border Glow)
3. **[RANDOM NAV LAYOUT]**: **รูปแบบที่ 1: Sticky Left Vertical Sidebar** (เมนูด้านซ้ายตรึงอยู่กับที่บนจอคอมพิวเตอร์ และพับเป็น Drawer บนจอมือถือ)

---

## ✨ คุณสมบัติเด่นของระบบ (Features)

1. 🌐 **ปุ่มสลับภาษา `[TH / EN]` (Dynamic i18n)**: 
   - รองรับการสลับภาษาแบบ Real-time ทันทีโดยไม่ต้องรีโหลดหน้าเว็บ
   - บันทึกสถานะภาษาที่ผู้ใช้เลือกไว้ใน `localStorage`
2. 👤 **ข้อมูลส่วนตัว & เปลี่ยนรูปโปรไฟล์ (Hero Section & Profile Changer)**:
   - แสดงข้อมูลจริงครบถ้วน: ชื่อ-นามสกุล, GPAX 3.22, อีเมล, เบอร์โทร, ที่อยู่ อ.เนินมะปราง จ.พิษณุโลก
   - มีปุ่มคลิกเลือกรูปภาพโปรไฟล์จากเครื่องคอมพิวเตอร์ เพื่อเปลี่ยนรูปได้ทันทีผ่าน `FileReader API`
3. 🎓 **ประวัติการศึกษา (Education)**:
   - การ์ดแสดงระดับปริญญาตรี วท.บ. สาขา ICT และประวัติมัธยม พร้อม GPAX 3.22
4. 🛠️ **ทักษะ 4 หมวดหมู่ (Technical Skills)**:
   - Programming Languages, Frontend Development, Backend & Database, Tools & DevOps พร้อม Skill Progress Bars
5. 💼 **ประสบการณ์ทำงาน (Work Experience Timeline)**:
   - ไทม์ไลน์แสดงงานฝึกงาน Full-Stack Web Developer และงานผู้ช่วยวิจัย/TA
6. 📁 **ผลงานของฉัน (My Projects Dynamic Grid & CRUD)**:
   - ฟิลเตอร์แยกประเภท `[ทั้งหมด]`, `[Full-Stack]`, `[Frontend]`, `[Backend]`
   - ระบบ CRUD สมบูรณ์: **`[➕ เพิ่มผลงานใหม่]`**, **`[✏️ แก้ไข]`**, **`[🗑️ ลบ]`**
   - ปุ่ม **`[📷 ใส่/เปลี่ยนรูปภาพผลงาน]`** เลือกไฟล์ภาพจากเครื่องได้ทันที
7. 💻 **การฝึกอบรม & ใบรับรอง (Certifications & PDF CRUD)**:
   - ระบบ CRUD สมบูรณ์: **`[➕ เพิ่มใบรับรองใหม่]`**, **`[✏️ แก้ไข]`**, **`[🗑️ ลบ]`**
   - ปุ่ม **`[📎 แนบไฟล์ PDF]`** อัปโหลดเอกสาร PDF จากเครื่อง
   - ปุ่ม **`[📄 เปิดดู PDF]`** เปิดหน้าต่างพรีวิวเอกสาร PDF ภายในเว็บ หรือเปิดในแท็บใหม่
8. 🌓 **Dark / Light Theme Switcher**:
   - ปรับโทนสีกระจก Glassmorphism ให้นุ่มนวลสบายตาทั้ง 2 โหมด
9. 🔔 **Toast Notification**:
   - แจ้งเตือนสวยงามเมื่อบันทึกข้อมูล, ลบข้อมูล, อัปโหลดรูป หรือแนบไฟล์ PDF

---

## 📂 โครงสร้างโฟลเดอร์ของโปรเจกต์ (Project Structure)

```text
ict-portfolio/
├── index.html                   # ไฟล์หลัก Single-Page Portfolio (HTML5 + Tailwind CSS CDN)
├── css/
│   └── style.css                # Glassmorphism, Animations, Dark/Light Mode Variables
├── js/
│   └── app.js                   # Application State, i18n, Projects & Certs CRUD, Image/PDF FileReader
├── wrangler.toml                # การตั้งค่า Cloudflare Pages, D1 Database & R2 Storage Bucket
├── schema.sql                   # ฐานข้อมูล Cloudflare D1 SQLite Schema พร้อมข้อมูล Seed Data
├── functions/                   # Cloudflare Pages Functions (Serverless API)
│   └── api/
│       ├── projects/
│       │   └── [[id]].js        # Projects REST API (GET, POST, PUT, DELETE)
│       ├── certifications/
│       │   └── [[id]].js        # Certifications REST API (GET, POST, PUT, DELETE)
│       └── upload.js            # R2 File Upload API (Images & PDF)
└── README.md                    # เอกสารคู่มือแนะนำการใช้งาน
```

---

## 🖥️ วิธีเปิดใช้งานและทดสอบในเครื่อง (Local Testing)

โปรเจกต์นี้เขียนด้วย **HTML5 + Tailwind CSS CDN + Vanilla JS** จึงสามารถเปิดใช้งานได้ง่ายทันที:

### วิธีที่ 1: ดับเบิลคลิกเปิดไฟล์ตรงๆ
- เข้าไปที่โฟลเดอร์ `ict-portfolio` แล้วดับเบิลคลิกไฟล์ `index.html` เพื่อเปิดบนบราวเซอร์ (Chrome, Edge, Firefox) ได้ทันที

### วิธีที่ 2: รันผ่าน Local Web Server (แนะนำ)
หากต้องการทดสอบการเปิดไฟล์ PDF หรือระบบอย่างเต็มประสิทธิภาพ:
```bash
# ใช้ npx serve
npx serve .

# หรือใช้ Python
python -m http.server 8080
```
เปิดบราวเซอร์ไปที่ `http://localhost:8080`

---

## ☁️ วิธี Deploy ขึ้น Cloudflare Pages + D1 Database + R2

### 1. ล็อกอินและสร้าง Cloudflare D1 Database
```bash
npx wrangler login
npx wrangler d1 create ict_portfolio_db
```
นำ `database_id` ที่ได้รับไปใส่ในไฟล์ `wrangler.toml`

### 2. รัน SQL Schema ลงฐานข้อมูล D1
```bash
# รันลงฐานข้อมูล Local สำหรับทดสอบ
npx wrangler d1 execute ict_portfolio_db --local --file=./schema.sql

# รันลงฐานข้อมูล Cloud บน Cloudflare Production
npx wrangler d1 execute ict_portfolio_db --remote --file=./schema.sql
```

### 3. สร้าง Cloudflare R2 Bucket สำหรับเก็บไฟล์
```bash
npx wrangler r2 bucket create ict-portfolio-assets
```

### 4. สั่ง Deploy ขึ้น Cloudflare Pages
```bash
npx wrangler pages deploy . --project-name=rattapoon-ict-portfolio
```
เว็บของคุณจะพร้อมออนไลน์ทั่วโลกด้วยความเร็วระดับ Edge Network ทันที!
