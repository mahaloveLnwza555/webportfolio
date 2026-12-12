-- Cloudflare D1 Database Schema for Rattapoon Chankhrueayim - SPU ICT Portfolio

CREATE TABLE IF NOT EXISTS profiles (
    id TEXT PRIMARY KEY,
    name_th TEXT NOT NULL,
    name_en TEXT NOT NULL,
    university_th TEXT NOT NULL,
    major_th TEXT NOT NULL,
    gpax REAL NOT NULL,
    favorite_course TEXT NOT NULL,
    year_level INTEGER NOT NULL,
    status_th TEXT NOT NULL,
    status_en TEXT NOT NULL,
    email TEXT NOT NULL,
    phone TEXT NOT NULL,
    address_th TEXT,
    prev_school_th TEXT,
    avatar_url TEXT,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE IF NOT EXISTS skills (
    id TEXT PRIMARY KEY,
    category TEXT NOT NULL,
    name TEXT NOT NULL
);

CREATE TABLE IF NOT EXISTS certifications (
    id TEXT PRIMARY KEY,
    title TEXT NOT NULL,
    issuer TEXT NOT NULL,
    date_text TEXT NOT NULL,
    hours_text TEXT,
    verify_code TEXT,
    pdf_url TEXT,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- ==================== EXACT DATA ====================

INSERT OR REPLACE INTO profiles (
    id, name_th, name_en, university_th, major_th, gpax, favorite_course, year_level, status_th, status_en, email, phone, address_th, prev_school_th, avatar_url
) VALUES (
    'profile-1',
    'รัฐภูมิ จันเครือยิ้ม',
    'Rattapoon Chankhrueayim',
    'มหาวิทยาลัยศรีปทุม',
    'สาขาเทคโนโลยีสารสนเทศและการสื่อสาร - ICT',
    3.22,
    'ICT24167',
    2,
    'กำลังศึกษาอยู่ (ปีที่ 2)',
    'Currently Enrolled (Year 2)',
    'loverattapoom12@gmail.com',
    '0992928042',
    'บ้านเลขที่ 80/1 ม.1 ต.ชมพู อ.เนินมะปราง จ.พิษณุโลก',
    'วิทยาลัยเทคนิคพิษณุโลก',
    'images/profile.jpg'
);

INSERT OR REPLACE INTO skills (id, category, name) VALUES
('s1', 'Programming Languages', 'JavaScript'),
('s2', 'Programming Languages', 'Python'),
('s3', 'Frontend', 'HTML'),
('s4', 'Frontend', 'CSS'),
('s5', 'Frontend', 'Tailwind CSS'),
('s6', 'Backend & Database', 'Node.js'),
('s7', 'Backend & Database', 'Express'),
('s8', 'Backend & Database', 'MySQL'),
('s9', 'Tools & DevOps', 'Git'),
('s10', 'Tools & DevOps', 'GitHub');

INSERT OR REPLACE INTO certifications (id, title, issuer, date_text, hours_text, verify_code, pdf_url) VALUES
('cert-ai-basics', 'หลักสูตรทักษะเอไอระดับพื้นฐาน (AI Basics)', 'สถาบันพัฒนาบุคลากรภาครัฐด้านดิจิทัล (TDGA) / สพร. (DGA)', '22 กรกฎาคม 2568', '2:30 ชั่วโมง', 'e4c8a943', 'certificates/cert-ai-basics.pdf'),
('cert-ux-ui-design', 'การออกแบบ UX/UI สุดปังเพื่อดึงดูดความสนใจของผู้ใช้ (Awesome UX/UI design to Grab the User Attention)', 'สถาบันพัฒนาบุคลากรภาครัฐด้านดิจิทัล (TDGA) / สพร. (DGA)', '5 เมษายน 2569', '2:00 ชั่วโมง', '4ddd9c7b', 'certificates/cert-ux-ui-design.pdf'),
('cert-data-visualization', 'หลักการสร้างภาพข้อมูลและการออกแบบแดชบอร์ดอย่างมีประสิทธิภาพ (The Principle of Data Visualization and Dashboard Design)', 'สถาบันพัฒนาบุคลากรภาครัฐด้านดิจิทัล (TDGA) / สพร. (DGA)', '5 พฤศจิกายน 2569', '1:30 ชั่วโมง', 'cbfdf87a', 'certificates/cert-data-visualization.pdf');
