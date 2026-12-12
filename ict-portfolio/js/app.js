/**
 * ICT Student Web Portfolio - Vanilla JS Application
 * Student: นายรัฐภูมิ จันเครือยิ้ม (Rattapoon Chankhrueayim)
 * University: มหาวิทยาลัยศรีปทุม (Sripatum University - SPU)
 * Year: ชั้นปีที่ 2
 */

// ==================== 1. I18N DICTIONARY & STATE ====================
let currentLang = localStorage.getItem('preferred_lang') || 'th';

const i18nData = {
  th: {
    side_role: "นักศึกษา ICT ชั้นปีที่ 2",
    nav_about: "ข้อมูลส่วนตัว",
    nav_education: "ประวัติการศึกษา",
    nav_skills: "ทักษะ",
    nav_certs: "การฝึกอบรม & ใบรับรอง",

    hero_change_photo: "เปลี่ยนรูปถ่าย",
    hero_role: "สาขาเทคโนโลยีสารสนเทศและการสื่อสาร (ICT) มหาวิทยาลัยศรีปทุม",
    hero_gpax_label: "เกรดเฉลี่ย",
    hero_status_label: "สถานะ",
    hero_status_val: "กำลังศึกษาอยู่ (ปีที่ 2)",
    hero_focus_label: "วิชาที่ชอบ",
    hero_address: "บ้านเลขที่ 80/1 ม.1 ต.ชมพู อ.เนินมะปราง จ.พิษณุโลก",

    edu_heading: "ประวัติการศึกษา",
    edu_status_badge: "กำลังศึกษาอยู่ (ชั้นปีที่ 2)",
    edu_uni: "มหาวิทยาลัยศรีปทุม",
    edu_major: "สาขาเทคโนโลยีสารสนเทศและการสื่อสาร - ICT",
    edu_school_label: "การศึกษาระดับมัธยม / ปวช.",
    edu_school_name: "วิทยาลัยเทคนิคพิษณุโลก",

    skills_heading: "ทักษะความเชี่ยวชาญ",
    skill_cat1: "Programming Languages",
    skill_cat2: "Frontend",
    skill_cat3: "Backend & Database",
    skill_cat4: "Tools & DevOps",

    cert_heading: "การฝึกอบรม & ใบรับรอง",
    cert_btn_add: "➕ เพิ่มใบรับรอง",
    btn_view_pdf: "📄 เปิดดู PDF",
    btn_edit: "✏️ แก้ไข",
    btn_delete: "🗑️ ลบ",

    toast_saved: "บันทึกข้อมูลเรียบร้อยแล้ว!",
    toast_deleted: "ลบข้อมูลเรียบร้อยแล้ว!",
    toast_photo_updated: "อัปเดตรูปถ่ายโปรไฟล์เรียบร้อยแล้ว!",
    toast_pdf_attached: "แนบไฟล์ PDF เอกสารสำเร็จ!"
  },
  en: {
    side_role: "2nd Year ICT Student",
    nav_about: "Personal Details",
    nav_education: "Education",
    nav_skills: "Skills",
    nav_certs: "Certifications",

    hero_change_photo: "Change Photo",
    hero_role: "ICT Major, Sripatum University",
    hero_gpax_label: "GPAX",
    hero_status_label: "Status",
    hero_status_val: "Currently Enrolled (Year 2)",
    hero_focus_label: "Favorite Course",
    hero_address: "80/1 Moo 1, Chomphu, Noen Maprang, Phitsanulok",

    edu_heading: "Education",
    edu_status_badge: "Currently Enrolled (2nd Year)",
    edu_uni: "Sripatum University",
    edu_major: "Information and Communication Technology - ICT",
    edu_school_label: "High School / Vocational",
    edu_school_name: "Phitsanulok Technical College",

    skills_heading: "Technical Skills",
    skill_cat1: "Programming Languages",
    skill_cat2: "Frontend",
    skill_cat3: "Backend & Database",
    skill_cat4: "Tools & DevOps",

    cert_heading: "Training & Certifications",
    cert_btn_add: "➕ Add Certificate",
    btn_view_pdf: "📄 View PDF",
    btn_edit: "✏️ Edit",
    btn_delete: "🗑️ Delete",

    toast_saved: "Saved successfully!",
    toast_deleted: "Deleted successfully!",
    toast_photo_updated: "Profile picture updated successfully!",
    toast_pdf_attached: "PDF attached successfully!"
  }
};

function setLanguage(lang) {
  currentLang = lang;
  localStorage.setItem('preferred_lang', lang);

  const thBtn = document.getElementById('langThBtn');
  const enBtn = document.getElementById('langEnBtn');
  if (lang === 'th') {
    thBtn.className = "px-3 py-1 text-xs font-semibold rounded-full transition-all duration-200 bg-cyan-500 text-white shadow-sm";
    enBtn.className = "px-3 py-1 text-xs font-semibold rounded-full transition-all duration-200 text-slate-600 dark:text-slate-300 hover:text-cyan-500 dark:hover:text-cyan-400";
    document.getElementById('sideNavName').textContent = "รัฐภูมิ จันเครือยิ้ม";
  } else {
    enBtn.className = "px-3 py-1 text-xs font-semibold rounded-full transition-all duration-200 bg-cyan-500 text-white shadow-sm";
    thBtn.className = "px-3 py-1 text-xs font-semibold rounded-full transition-all duration-200 text-slate-600 dark:text-slate-300 hover:text-cyan-500 dark:hover:text-cyan-400";
    document.getElementById('sideNavName').textContent = "Rattapoon Chankhrueayim";
  }

  document.querySelectorAll('[data-i18n]').forEach(el => {
    const key = el.getAttribute('data-i18n');
    if (i18nData[lang] && i18nData[lang][key]) {
      el.textContent = i18nData[lang][key];
    }
  });

  renderCertifications();
}

// ==================== 2. THEME SWITCHER (DARK / LIGHT) ====================
let currentTheme = localStorage.getItem('theme') || 'dark';

function initTheme() {
  const html = document.documentElement;
  const themeIcon = document.getElementById('themeIcon');
  if (currentTheme === 'dark') {
    html.classList.add('dark');
    themeIcon.className = "fa-solid fa-moon text-lg";
  } else {
    html.classList.remove('dark');
    themeIcon.className = "fa-solid fa-sun text-lg text-amber-500";
  }
}

function toggleTheme() {
  const html = document.documentElement;
  const themeIcon = document.getElementById('themeIcon');
  if (html.classList.contains('dark')) {
    html.classList.remove('dark');
    currentTheme = 'light';
    themeIcon.className = "fa-solid fa-sun text-lg text-amber-500";
  } else {
    html.classList.add('dark');
    currentTheme = 'dark';
    themeIcon.className = "fa-solid fa-moon text-lg";
  }
  localStorage.setItem('theme', currentTheme);
}

// ==================== 3. MOBILE MENU & SCROLL MONITOR ====================
function toggleMobileMenu() {
  const sidebar = document.getElementById('sidebarNav');
  const overlay = document.getElementById('mobileOverlay');
  const isHidden = sidebar.classList.contains('-translate-x-full');

  if (isHidden) {
    sidebar.classList.remove('-translate-x-full');
    overlay.classList.remove('hidden');
  } else {
    sidebar.classList.add('-translate-x-full');
    overlay.classList.add('hidden');
  }
}

function setupScrollSpy() {
  const sections = document.querySelectorAll('main > section');
  const navLinks = document.querySelectorAll('.nav-item');

  window.addEventListener('scroll', () => {
    let currentId = '';
    const scrollPos = window.scrollY + 200;

    sections.forEach(section => {
      const top = section.offsetTop;
      const height = section.offsetHeight;
      if (scrollPos >= top && scrollPos < top + height) {
        currentId = section.getAttribute('id');
      }
    });

    navLinks.forEach(link => {
      const href = link.getAttribute('href').substring(1);
      if (href === currentId) {
        link.classList.add('active');
        link.classList.remove('text-slate-400');
      } else {
        link.classList.remove('active');
        link.classList.add('text-slate-400');
      }
    });
  });
}

// ==================== 4. PROFILE IMAGE ====================
function initProfileImage() {
  const savedImage = localStorage.getItem('ict_profile_image');
  if (savedImage) {
    document.getElementById('profileImageDisplay').src = savedImage;
  } else {
    document.getElementById('profileImageDisplay').src = 'images/profile.jpg';
  }
}

function handleProfileImageUpload(event) {
  const file = event.target.files[0];
  if (!file) return;

  if (!file.type.startsWith('image/')) {
    showToast('กรุณาเลือกไฟล์รูปภาพเท่านั้น!', 'error');
    return;
  }

  const reader = new FileReader();
  reader.onload = function(e) {
    const dataUrl = e.target.result;
    document.getElementById('profileImageDisplay').src = dataUrl;
    try {
      localStorage.setItem('ict_profile_image', dataUrl);
      showToast(i18nData[currentLang].toast_photo_updated, 'success');
    } catch (err) {
      showToast('แสดงผลรูปภาพใหม่เรียบร้อยแล้ว', 'info');
    }
  };
  reader.readAsDataURL(file);
}

// ==================== 5. CERTIFICATIONS CRUD SYSTEM (REAL CERTIFICATES) ====================
// Real certificates uploaded by Rattapoon Chankhrueayim from TDGA / DGA
const defaultCertifications = [
  {
    id: "cert-ai-basics",
    title: "หลักสูตรทักษะเอไอระดับพื้นฐาน (AI Basics)",
    issuer: "สถาบันพัฒนาบุคลากรภาครัฐด้านดิจิทัล (TDGA) / สพร. (DGA)",
    date: "22 กรกฎาคม 2568",
    hours: "2:30 ชั่วโมง",
    code: "e4c8a943",
    pdfUrl: "certificates/cert-ai-basics.pdf"
  },
  {
    id: "cert-ux-ui-design",
    title: "การออกแบบ UX/UI สุดปังเพื่อดึงดูดความสนใจของผู้ใช้ (Awesome UX/UI design to Grab the User Attention)",
    issuer: "สถาบันพัฒนาบุคลากรภาครัฐด้านดิจิทัล (TDGA) / สพร. (DGA)",
    date: "5 เมษายน 2569",
    hours: "2:00 ชั่วโมง",
    code: "4ddd9c7b",
    pdfUrl: "certificates/cert-ux-ui-design.pdf"
  },
  {
    id: "cert-data-visualization",
    title: "หลักการสร้างภาพข้อมูลและการออกแบบแดชบอร์ดอย่างมีประสิทธิภาพ (The Principle of Data Visualization and Dashboard Design)",
    issuer: "สถาบันพัฒนาบุคลากรภาครัฐด้านดิจิทัล (TDGA) / สพร. (DGA)",
    date: "5 พฤศจิกายน 2569",
    hours: "1:30 ชั่วโมง",
    code: "cbfdf87a",
    pdfUrl: "certificates/cert-data-visualization.pdf"
  }
];

let certifications = [];

function loadCertifications() {
  const saved = localStorage.getItem('ict_real_certifications');
  if (saved) {
    try {
      certifications = JSON.parse(saved);
    } catch (e) {
      certifications = [...defaultCertifications];
    }
  } else {
    certifications = [...defaultCertifications];
    saveCertificationsToStorage();
  }
}

function saveCertificationsToStorage() {
  localStorage.setItem('ict_real_certifications', JSON.stringify(certifications));
}

function renderCertifications() {
  const container = document.getElementById('certsList');
  if (!container) return;

  const t = i18nData[currentLang];

  if (certifications.length === 0) {
    container.innerHTML = `
      <div class="text-center py-10 glass-card rounded-2xl border border-white/10 text-slate-400">
        <i class="fa-solid fa-certificate text-3xl mb-2 text-cyan-500/40"></i>
        <p class="text-xs">ยังไม่มีข้อมูลใบรับรอง</p>
      </div>
    `;
    return;
  }

  container.innerHTML = certifications.map(cert => {
    return `
      <div class="glass-card rounded-2xl p-5 border border-white/10 hover:border-cyan-500/40 transition-all flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div class="space-y-1.5 flex-1">
          <div class="flex flex-wrap items-center gap-2">
            <span class="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-[11px] font-semibold bg-cyan-500/15 text-cyan-300 border border-cyan-500/20">
              <i class="fa-regular fa-calendar text-[10px]"></i> ${cert.date}
            </span>
            ${cert.hours ? `
              <span class="inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-[11px] font-medium bg-white/5 text-slate-300 border border-white/10">
                <i class="fa-regular fa-clock text-[10px]"></i> ${cert.hours}
              </span>
            ` : ''}
            ${cert.code ? `
              <span class="text-[11px] font-mono text-slate-400 bg-slate-900/60 px-2 py-0.5 rounded border border-white/10">
                ID: ${cert.code}
              </span>
            ` : ''}
          </div>

          <h3 class="text-base font-bold text-white">${cert.title}</h3>
          <p class="text-xs text-pink-400 font-medium">${cert.issuer}</p>
        </div>

        <!-- Action Buttons -->
        <div class="flex items-center gap-2 flex-shrink-0 pt-2 md:pt-0 border-t md:border-t-0 border-white/10">
          ${cert.pdfUrl ? `
            <button onclick="openPdfViewer('${cert.pdfUrl}', '${cert.title.replace(/'/g, "\\'")}')" class="btn-primary px-3 py-1.5 rounded-xl text-xs font-semibold inline-flex items-center gap-1.5 shadow-sm">
              <i class="fa-solid fa-file-pdf"></i>
              <span>${t.btn_view_pdf}</span>
            </button>
          ` : ''}
          <button onclick="editCert('${cert.id}')" class="p-2 rounded-xl text-slate-400 hover:text-cyan-400 hover:bg-white/5 transition-colors" title="${t.btn_edit}">
            <i class="fa-solid fa-pen-to-square"></i>
          </button>
          <button onclick="deleteCert('${cert.id}')" class="p-2 rounded-xl text-slate-400 hover:text-red-400 hover:bg-white/5 transition-colors" title="${t.btn_delete}">
            <i class="fa-solid fa-trash-can"></i>
          </button>
        </div>
      </div>
    `;
  }).join('');
}

function openAddCertModal() {
  document.getElementById('certForm').reset();
  document.getElementById('certId').value = '';
  document.getElementById('certModalTitle').textContent = i18nData[currentLang].cert_btn_add;
  document.getElementById('certPdfFileInfo').classList.add('hidden');
  showModal('certModal');
}

function editCert(id) {
  const item = certifications.find(c => c.id === id);
  if (!item) return;

  document.getElementById('certId').value = item.id;
  document.getElementById('certTitle').value = item.title;
  document.getElementById('certIssuer').value = item.issuer;
  document.getElementById('certDate').value = item.date;
  document.getElementById('certHours').value = item.hours || '';
  document.getElementById('certCode').value = item.code || '';
  document.getElementById('certPdfUrl').value = item.pdfUrl || '';

  if (item.pdfUrl) {
    const info = document.getElementById('certPdfFileInfo');
    info.textContent = `✓ มีไฟล์ PDF: ${item.pdfUrl}`;
    info.classList.remove('hidden');
  } else {
    document.getElementById('certPdfFileInfo').classList.add('hidden');
  }

  document.getElementById('certModalTitle').textContent = i18nData[currentLang].btn_edit;
  showModal('certModal');
}

function handleCertPdfFile(event) {
  const file = event.target.files[0];
  if (!file) return;

  if (file.type !== 'application/pdf') {
    showToast('กรุณาเลือกไฟล์ PDF เท่านั้น!', 'error');
    return;
  }

  const reader = new FileReader();
  reader.onload = function(e) {
    const dataUrl = e.target.result;
    document.getElementById('certPdfUrl').value = dataUrl;
    const info = document.getElementById('certPdfFileInfo');
    info.textContent = `✓ แนบไฟล์: ${file.name} (${(file.size / 1024).toFixed(1)} KB)`;
    info.classList.remove('hidden');
    showToast(i18nData[currentLang].toast_pdf_attached, 'success');
  };
  reader.readAsDataURL(file);
}

function handleSaveCert(event) {
  event.preventDefault();
  const id = document.getElementById('certId').value;
  const title = document.getElementById('certTitle').value.trim();
  const issuer = document.getElementById('certIssuer').value.trim();
  const date = document.getElementById('certDate').value.trim();
  const hours = document.getElementById('certHours').value.trim();
  const code = document.getElementById('certCode').value.trim();
  const pdfUrl = document.getElementById('certPdfUrl').value.trim();

  if (id) {
    const index = certifications.findIndex(c => c.id === id);
    if (index !== -1) {
      certifications[index] = { ...certifications[index], title, issuer, date, hours, code, pdfUrl };
    }
  } else {
    const newCert = {
      id: 'cert-' + Date.now(),
      title,
      issuer,
      date,
      hours,
      code,
      pdfUrl
    };
    certifications.unshift(newCert);
  }

  saveCertificationsToStorage();
  renderCertifications();
  closeCertModal();
  showToast(i18nData[currentLang].toast_saved, 'success');
}

function deleteCert(id) {
  if (confirm('คุณแน่ใจหรือไม่ว่าต้องการลบใบรับรองนี้? / Are you sure?')) {
    certifications = certifications.filter(c => c.id !== id);
    saveCertificationsToStorage();
    renderCertifications();
    showToast(i18nData[currentLang].toast_deleted, 'info');
  }
}

function closeCertModal() {
  hideModal('certModal');
}

function openPdfViewer(url, title) {
  const modal = document.getElementById('pdfViewerModal');
  const iframe = document.getElementById('pdfIframe');
  const modalTitle = document.getElementById('pdfViewerTitle');
  const openNewTabBtn = document.getElementById('pdfOpenNewTabBtn');

  modalTitle.textContent = title || 'ใบรับรอง PDF';
  iframe.src = url;
  openNewTabBtn.href = url;

  showModal('pdfViewerModal');
}

function closePdfViewerModal() {
  const iframe = document.getElementById('pdfIframe');
  iframe.src = '';
  hideModal('pdfViewerModal');
}

// ==================== 6. MODAL HELPERS ====================
function showModal(id) {
  const el = document.getElementById(id);
  if (!el) return;
  el.classList.remove('hidden');
  setTimeout(() => el.classList.remove('opacity-0'), 10);
}

function hideModal(id) {
  const el = document.getElementById(id);
  if (!el) return;
  el.classList.add('opacity-0');
  setTimeout(() => el.classList.add('hidden'), 200);
}

window.addEventListener('click', (e) => {
  ['certModal', 'pdfViewerModal'].forEach(id => {
    const modal = document.getElementById(id);
    if (modal && e.target === modal) {
      if (id === 'pdfViewerModal') closePdfViewerModal();
      else if (id === 'certModal') closeCertModal();
    }
  });
});

// ==================== 7. TOAST NOTIFICATION ====================
function showToast(message, type = 'success') {
  const container = document.getElementById('toastContainer');
  if (!container) return;

  const toast = document.createElement('div');
  let icon = 'fa-circle-check text-cyan-400';
  let border = 'border-cyan-500/30';

  if (type === 'error') {
    icon = 'fa-triangle-exclamation text-rose-400';
    border = 'border-rose-500/30';
  } else if (type === 'info') {
    icon = 'fa-circle-info text-pink-400';
    border = 'border-pink-500/30';
  }

  toast.className = `glass-card p-3 px-4 rounded-2xl border ${border} shadow-2xl flex items-center gap-3 text-white text-xs sm:text-sm toast-animate pointer-events-auto max-w-sm`;
  toast.innerHTML = `
    <i class="fa-solid ${icon} text-base"></i>
    <span class="flex-1 font-medium">${message}</span>
  `;

  container.appendChild(toast);

  setTimeout(() => {
    toast.style.opacity = '0';
    toast.style.transform = 'translateY(10px)';
    toast.style.transition = 'all 0.3s ease';
    setTimeout(() => toast.remove(), 300);
  }, 2500);
}

// ==================== INITIALIZATION ====================
document.addEventListener('DOMContentLoaded', () => {
  initTheme();
  initProfileImage();
  loadCertifications();
  setLanguage(currentLang);
  setupScrollSpy();
});
