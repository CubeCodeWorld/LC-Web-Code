const iconMap={mark:`<svg class="icon" viewBox="0 0 48 48" fill="currentColor" aria-hidden="true"><path d="M24 2c2.2 13.8 7.9 19.6 22 22-14.1 2.4-19.8 8.2-22 22-2.2-13.8-7.9-19.6-22-22 14.1-2.4 19.8-8.2 22-22Z"/></svg>`,arrow:`<svg class="icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 12h14M13 6l6 6-6 6"/></svg>`,up:`<svg class="icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M7 17 17 7M8 7h9v9"/></svg>`,star:`<svg class="icon" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M12 2.5l2.9 5.88 6.49.94-4.7 4.58 1.11 6.46L12 17.9l-5.8 3.05 1.1-6.46-4.69-4.58 6.49-.94L12 2.5z"/></svg>`,globe:`<svg class="icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.4" aria-hidden="true"><circle cx="12" cy="12" r="9.25"/><path d="M12 2.75c2.6 2.3 4 5.8 4 9.25s-1.4 6.95-4 9.25c-2.6-2.3-4-5.8-4-9.25s1.4-6.95 4-9.25zM2.75 12h18.5"/></svg>`,x:`<svg class="icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true"><path d="M4 4l16 16M20 4 4 20"/></svg>`,dot:`<svg class="icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" aria-hidden="true"><circle cx="12" cy="12" r="9"/><circle cx="12" cy="12" r="3.2" fill="currentColor" stroke="none"/></svg>`,menu:`<svg class="icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true"><path d="M4 6h16M4 12h16M4 18h16"/></svg>`,whatsapp:`<svg class="icon" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M12.04 2a9.84 9.84 0 0 0-8.46 14.86L2.05 22l5.28-1.48A9.91 9.91 0 1 0 12.04 2Zm0 17.99a8.06 8.06 0 0 1-4.11-1.13l-.29-.17-3.13.88.84-3.05-.19-.31a8.07 8.07 0 1 1 6.88 3.78Zm4.43-6.05c-.24-.12-1.44-.71-1.66-.79-.22-.08-.38-.12-.54.12-.16.24-.62.79-.76.95-.14.16-.28.18-.52.06-.24-.12-1.02-.38-1.94-1.2-.72-.64-1.2-1.43-1.34-1.67-.14-.24-.02-.37.1-.49.11-.11.24-.28.36-.42.12-.14.16-.24.24-.4.08-.16.04-.3-.02-.42-.06-.12-.54-1.3-.74-1.78-.19-.47-.39-.41-.54-.42h-.46c-.16 0-.42.06-.64.3-.22.24-.84.82-.84 2s.86 2.32.98 2.48c.12.16 1.69 2.58 4.1 3.62.57.25 1.02.4 1.37.51.58.18 1.1.16 1.51.1.46-.07 1.44-.59 1.64-1.16.2-.57.2-1.06.14-1.16-.06-.1-.22-.16-.46-.28Z"/></svg>`,email:`<svg class="icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="3" y="5" width="18" height="14" rx="2"/><path d="m4 7 8 6 8-6"/></svg>`,instagram:`<svg class="icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><rect x="3" y="3" width="18" height="18" rx="5"/><circle cx="12" cy="12" r="4"/><circle cx="17.5" cy="6.5" r="1" fill="currentColor" stroke="none"/></svg>`};
document.querySelectorAll('[data-icon]').forEach(el=>{const k=el.dataset.icon;if(iconMap[k])el.innerHTML=iconMap[k]});

let currentLang=localStorage.getItem('lcWebCodeLang')==='en'?'en':'id';
document.documentElement.lang=currentLang;
const I18N={
  'Skip to content':'Lewati ke konten',
  'Development discipline, QA precision, and clean delivery.':'Disiplin pengembangan, ketelitian QA, dan delivery yang rapi.',
  'Loading':'Memuat',
  'Home':'Beranda',
  'Work':'Karya',
  'Skills':'Keahlian',
  'Profile':'Profil',
  'Contact':'Kontak',
  'Local time':'Waktu lokal',
  'Menu':'Menu',
  'Full Stack Developer · Software Tester':'Full Stack Developer · Software Tester',
  'Build clean.':'Bangun dengan rapi.',
  'Test deeply.':'Uji secara menyeluruh.',
  'Ship confidently.':'Rilis dengan percaya diri.',
  'Development + QA mindset':'Mindset Development + QA',
  "Let's Talk":'Mari Bicara',
  'View Work':'Lihat Karya',
  'Full Stack':'Full Stack',
  'Frontend to deployment.':'Dari frontend hingga deployment.',
  'Quality Assurance':'Quality Assurance',
  'Validate every flow.':'Validasi setiap alur.',
  'Problem Solving':'Problem Solving',
  'Debug with context.':'Debug dengan konteks.',
  'Experience with':'Pengalaman dengan',
  'Core skills':'Keahlian utama',
  'Live Demo':'Live Demo',
  'QA Report':'Laporan QA',
  'See more':'Lihat lainnya',
  'Show less':'Tampilkan lebih sedikit',
  'Information Systems · S.Kom':'Sistem Informasi · S.Kom',
  'Pondok Aren, Tangerang South':'Pondok Aren, Tangerang Selatan',
  'Scroll to explore ↓':'Gulir untuk menjelajah ↓',
  'Building across frontend, backend, databases, testing, and deployment.':'Membangun dari frontend, backend, database, testing, hingga deployment.',
  'Find me online':'Temukan saya online',
  'Code':'Kode',
  'Test':'Uji',
  'Ship':'Rilis',
  'Experience':'Pengalaman',
  'Selected Work':'Karya Pilihan',
  'Full Stack + QA — 2026':'Full Stack + QA — 2026',
  'Full Stack Development — 2026':'Pengembangan Full Stack — 2026',
  'Developed an end-to-end furniture ordering system covering ready-stock catalog, custom consultation, QRIS payment verification, production progress, supervisor QC, shipment, and customer order tracking.':'Mengembangkan sistem pemesanan furniture end-to-end yang mencakup katalog ready stock, konsultasi custom, verifikasi pembayaran QRIS, progress produksi, QC supervisor, pengiriman, dan tracking pesanan customer.',
  'Developed and tested a web-based financial management system, validating authentication, transaction workflows, responsive interfaces, frontend/backend functionality, and system performance before deployment.':'Mengembangkan dan menguji sistem manajemen keuangan berbasis web dengan memvalidasi autentikasi, alur transaksi, antarmuka responsif, fungsi frontend/backend, serta performa sistem sebelum deployment.',
  'Functional Testing':'Functional Testing',
  'Responsive UI':'UI Responsif',
  'Quality Assurance — 2025':'Quality Assurance — 2025',
  'Performed functional testing against requirements, identified bugs and functional issues, and prepared testing reports to support system improvement.':'Melakukan functional testing berdasarkan requirement, mengidentifikasi bug dan masalah fungsional, serta menyiapkan laporan pengujian untuk mendukung peningkatan sistem.',
  'Manual Testing':'Manual Testing',
  'Bug Reporting':'Pelaporan Bug',
  'Requirements':'Requirement',
  'Web Development — 2024–2025':'Pengembangan Web — 2024–2025',
  'Developed and maintained web-based applications using PHP, Laravel, CodeIgniter, React, and Node.js, including feature implementation, debugging, and performance improvement.':'Mengembangkan dan memelihara aplikasi berbasis web menggunakan PHP, Laravel, CodeIgniter, React, dan Node.js, termasuk implementasi fitur, debugging, dan peningkatan performa.',
  'Web Development — 2024':'Pengembangan Web — 2024',
  'Developed and maintained website functionality, improved responsive frontend features, created an activity schedule management system, and built a company profile website.':'Mengembangkan dan memelihara fungsi website, meningkatkan fitur frontend responsif, membuat sistem pengelolaan jadwal kegiatan, serta membangun website company profile.',
  'Frontend':'Frontend',
  'Responsive Web':'Web Responsif',
  'Web Systems':'Sistem Web',
  'What I do best':'Keahlian utama saya',
  'Full Stack Development':'Full Stack Development',
  'React, Laravel, Node.js, Golang, Python, SQL, WordPress, Tailwind CSS.':'React, Laravel, Node.js, Golang, Python, SQL, WordPress, Tailwind CSS.',
  'Responsive Frontend':'Frontend Responsif',
  'Interfaces designed to stay clear and usable across screen sizes.':'Antarmuka yang dirancang agar tetap jelas dan nyaman digunakan di berbagai ukuran layar.',
  'Manual and functional testing, bug identification, test reporting, SRS understanding.':'Manual dan functional testing, identifikasi bug, test reporting, serta pemahaman SRS.',
  'Debugging & Delivery':'Debugging & Delivery',
  'Requirement analysis, debugging, database integration, performance improvement, deployment.':'Analisis requirement, debugging, integrasi database, peningkatan performa, dan deployment.',
  'By the numbers':'Dalam angka',
  'Breadth across development and testing.':'Cakupan pengalaman development dan testing.',
  'Core web technologies':'Teknologi web utama',
  'Databases listed in QA stack':'Database dalam stack QA',
  'QA capabilities':'Kemampuan QA',
  'Core disciplines: Dev + QA':'Disiplin utama: Dev + QA',
  'Have a role or project in mind?':'Punya posisi atau proyek?',
  "Let's build it.":'Mari kita bangun.',
  'Start a conversation':'Mulai percakapan',
  'Full Stack Developer and Software Tester with an Information Systems background and hands-on experience in web development, QA, debugging, documentation, and delivery.':'Full Stack Developer dan Software Tester berlatar Sistem Informasi dengan pengalaman langsung dalam pengembangan web, QA, debugging, dokumentasi, dan delivery.',
  'Explore':'Jelajahi',
  'Email':'Email',
  'WhatsApp':'WhatsApp',
  'Connect':'Terhubung',
  '© 2026 LC Web Code. All rights reserved.':'© 2026 LC Web Code. Hak cipta dilindungi.',
  'Top':'Atas',
  'Close':'Tutup',
  'Local time —':'Waktu lokal —',
  'Start a conversation →':'Mulai percakapan →',
  "Let's connect":'Mari terhubung',
  'Contact me directly.':'Hubungi saya langsung.',
  'Choose WhatsApp, email, or Instagram — no contact form or third-party submission service.':'Pilih WhatsApp, email, atau Instagram — tanpa form kontak atau layanan pengiriman pihak ketiga.',
  'Client Company Profile · Node.js — 2026':'Company Profile Klien · Node.js — 2026',
  'Designed and developed a responsive company profile for a coffee venue in Puncak, combining authentic brand imagery, venue storytelling, dynamic content delivery, location discovery, and a customer inquiry flow.':'Merancang dan mengembangkan company profile responsif untuk venue kopi di Puncak, memadukan visual brand autentik, storytelling venue, penyajian konten dinamis, informasi lokasi, dan alur pertanyaan pelanggan.',
  'WordPress Hospitality · Client Project':'WordPress Hospitality · Proyek Klien',
  'Designed and delivered a commercial WordPress hospitality website for a real client in Puncak, combining Elementor, WooCommerce, PHP, responsive frontend work, and external booking integration before final handover to the business.':'Merancang dan menyerahkan website hospitality komersial berbasis WordPress untuk klien nyata di Puncak, memadukan Elementor, WooCommerce, PHP, frontend responsif, dan integrasi booking eksternal sebelum handover akhir kepada bisnis.',
  'View Project':'Lihat Proyek',
  'Live Website':'Website Aktif',
  'Real Client Project · Industrial Website':'Proyek Klien Nyata · Website Industri',
  'Designed and developed a responsive client website for construction and metal fabrication services, showcasing rolling doors, garage doors, glass partitions, stainless-steel work, laser cutting, business booths, and direct customer contact flows.':'Merancang dan mengembangkan website klien yang responsif untuk layanan konstruksi dan fabrikasi logam, menampilkan rolling door, pintu garasi, partisi kaca, pekerjaan stainless steel, laser cutting, booth usaha, dan alur kontak pelanggan langsung.',
  'Our Clients & Partners':'Klien & Partner Kami',
  'Available balance':'Saldo tersedia',
  'this month':'bulan ini',
  'Income':'Pemasukan',
  'Latest transaction':'Transaksi terbaru',
  'Student Request':'Pengajuan Mahasiswa',
  'Passed':'Lulus',
  'Requirement validated':'Requirement tervalidasi',
  'Functional flow checked':'Alur fungsional diperiksa',
  'Verification':'Verifikasi',
  'Real Client Project · Hospitality':'Proyek Klien Nyata · Hospitality',
  'Live Website ↗':'Website Aktif ↗',
  'View Project ↗':'Lihat Proyek ↗',

  'Website Development':'Website Development',
  'From concept to launch.':'Dari konsep hingga peluncuran.',
  'Business Systems':'Sistem Bisnis',
  'Smarter digital workflows.':'Alur kerja digital yang lebih baik.',
  'UI/UX & Support':'UI/UX & Dukungan',
  'Made to feel effortless.':'Nyaman digunakan setiap hari.',
  'Karya yang berbicara.':'Karya yang berbicara.',

};
const ABOUT_COPY={en:'We turn your ideas into meaningful digital experiences.',id:'Kami membantu mengubah ide Anda menjadi pengalaman digital yang bermanfaat.'};
function translateText(text){return currentLang==='id'?(I18N[text]||text):text}

function applyAdaptiveGrid(){const FONT_BASE=16,baseWidth=1920,coef=.6666,w=innerWidth,widthReduction=((baseWidth-w)/baseWidth)*100,size=FONT_BASE-(FONT_BASE*(widthReduction*coef))/100;if(size>FONT_BASE)document.documentElement.style.fontSize=size+'px';else document.documentElement.style.removeProperty('font-size')}applyAdaptiveGrid();addEventListener('resize',applyAdaptiveGrid);
// Native scrolling only. Overlays own the scroll lock; normal section navigation never locks the page.
const navOverlay=document.getElementById('navOverlay');
const modal=document.getElementById('contactModal');
const menuBtn=document.getElementById('menuBtn');
const closeMenu=document.getElementById('closeMenu');
const modalClose=document.getElementById('modalClose');
// REV 10: Maintain a single, reversible lock for *visible* overlays only.
// Section navigation never retains the old lock (including after browser page restore).
function syncScrollLock(){
  const menuOpen=Boolean(navOverlay?.classList.contains('open'));
  const contactOpen=Boolean(modal?.classList.contains('open'));
  const isLocked=menuOpen||contactOpen;
  document.documentElement.classList.toggle('no-scroll',isLocked);
  if(!isLocked){
    // Clear stale values left by older implementations/extensions or interrupted transitions.
    document.body.classList.remove('no-scroll');
    document.documentElement.style.removeProperty('overflow');
    document.body.style.removeProperty('overflow');
  }
  menuBtn?.setAttribute('aria-expanded',String(menuOpen));
}
function scrollToId(id){
  const el=document.getElementById(id);
  if(!el)return;
  // Close overlays and release scroll BEFORE calculating the real target position.
  shutMenu();
  closeModal();
  syncScrollLock();
  requestAnimationFrame(()=>{
    const header=document.getElementById('header');
    const headerHeight=header?.getBoundingClientRect().height||70;
    const top=el.getBoundingClientRect().top+window.scrollY-headerHeight-12;
    // CSS scroll-behavior is 'auto' in rev10: a single native smooth scroll
    // remains interruptible by mouse wheel, trackpad, touch and arrow keys.
    window.scrollTo({top:Math.max(0,top),behavior:window.matchMedia('(prefers-reduced-motion: reduce)').matches?'auto':'smooth'});
  });
}
// REV 5: Let the brand film play alone for 3.5 seconds before the hero copy enters.
// The clock starts when video playback actually begins; a fallback handles blocked video.
const HERO_FILM_INTRO_MS = 3500;
const heroReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
const introVideo = document.getElementById('heroVideo');
let heroRevealStarted = false;
let heroRevealFinished = false;
let heroFallbackTimer = null;

document.getElementById('header')?.classList.add('ready');
function revealHeroCopy(){
  if(heroRevealFinished) return;
  heroRevealFinished = true;
  const eyebrow = document.getElementById('heroEyebrow');
  const headline = document.getElementById('heroHeadline');
  const buttons = document.getElementById('heroCtas');
  eyebrow?.classList.add('is-ready');
  if(headline){
    headline.querySelectorAll('.inner').forEach((line,index)=>{
      line.style.transitionDelay = heroReducedMotion ? '0ms' : (index*125)+'ms';
    });
    setTimeout(()=>headline.classList.add('play'),heroReducedMotion ? 0 : 140);
  }
  setTimeout(()=>buttons?.classList.add('is-ready'),heroReducedMotion ? 0 : 780);
  setTimeout(()=>document.getElementById('statusBar')?.classList.add('is-ready'),heroReducedMotion ? 0 : 1020);
}
function startHeroFilmIntro(){
  if(heroRevealStarted || heroRevealFinished) return;
  heroRevealStarted = true;
  if(heroFallbackTimer !== null) clearTimeout(heroFallbackTimer);
  setTimeout(revealHeroCopy,heroReducedMotion ? 0 : HERO_FILM_INTRO_MS);
}
if(heroReducedMotion){
  requestAnimationFrame(revealHeroCopy);
}else if(introVideo){
  introVideo.addEventListener('playing',startHeroFilmIntro,{once:true});
  if(!introVideo.paused && introVideo.readyState>=2) startHeroFilmIntro();
  introVideo.addEventListener('error',startHeroFilmIntro,{once:true});
  // Never leave the homepage text invisible if autoplay is blocked or unavailable.
  heroFallbackTimer=setTimeout(revealHeroCopy,4700);
}else{
  startHeroFilmIntro();
}

const stickyHeader=document.getElementById('header');
function syncStickyHeader(){stickyHeader?.classList.toggle('scrolled',window.scrollY>36)}
window.addEventListener('scroll',syncStickyHeader,{passive:true});
syncStickyHeader();

// Realtime visitor-local clock (not a fixed or hardcoded date/time).
function updateClock(){
  const d=new Date();
  const pad=n=>String(n).padStart(2,'0');
  const time=`${pad(d.getHours())}:${pad(d.getMinutes())}:${pad(d.getSeconds())}`;
  const monthsEn=['January','February','March','April','May','June','July','August','September','October','November','December'];
  const monthsId=['Januari','Februari','Maret','April','Mei','Juni','Juli','Agustus','September','Oktober','November','Desember'];
  const months=currentLang==='id'?monthsId:monthsEn;
  const date=currentLang==='id'?`${d.getDate()} ${months[d.getMonth()]} ${d.getFullYear()}`:`${d.getDate()} ${months[d.getMonth()]}, ${d.getFullYear()}`;
  const clockTime=document.getElementById('clockTime');
  const clockDate=document.getElementById('clockDate');
  const overlayTime=document.getElementById('overlayTime');
  if(clockTime)clockTime.textContent=time;
  if(clockDate)clockDate.textContent=date;
  if(overlayTime)overlayTime.textContent=time;
}
updateClock();
setInterval(updateClock,1000);

function openMenu(){
  if(window.matchMedia('(min-width: 768px)').matches)return; // Mobile-only menu.
  if(!navOverlay || navOverlay.classList.contains('open'))return;
  navOverlay.classList.add('open');
  syncScrollLock();
  navOverlay.querySelectorAll('.overlay-nav button').forEach((b,i)=>b.style.transitionDelay=(80+i*45)+'ms');
  closeMenu?.focus({preventScroll:true});
}
function shutMenu(){
  if(!navOverlay?.classList.contains('open'))return;
  navOverlay.classList.remove('open');
  syncScrollLock();
}
function openModal(){
  shutMenu();
  if(modal?.classList.contains('open'))return;
  modal?.classList.add('open');
  syncScrollLock();
  setTimeout(()=>modal?.querySelector('.contact-choice')?.focus({preventScroll:true}),250);
}
function closeModal(){
  if(!modal?.classList.contains('open'))return;
  modal.classList.remove('open');
  syncScrollLock();
}
if(menuBtn)menuBtn.onclick=openMenu;
if(closeMenu)closeMenu.onclick=()=>{shutMenu();menuBtn?.focus({preventScroll:true});};
if(modalClose)modalClose.onclick=closeModal;
modal?.addEventListener('click',e=>{if(e.target===modal)closeModal()});
document.addEventListener('keydown',e=>{
  if(e.key!=='Escape')return;
  if(modal?.classList.contains('open')){closeModal();return;}
  if(navOverlay?.classList.contains('open')){shutMenu();menuBtn?.focus({preventScroll:true});}
});
document.querySelectorAll('[data-contact]').forEach(x=>x.addEventListener('click',openModal));
document.querySelectorAll('[data-scroll]').forEach(x=>x.addEventListener('click',event=>{
  event.preventDefault();
  scrollToId(x.dataset.scroll);
}));
window.addEventListener('resize',()=>{
  if(window.innerWidth>=768 && navOverlay?.classList.contains('open'))shutMenu();
});
window.addEventListener('pageshow',()=>{
  if(navOverlay?.classList.contains('open'))shutMenu();
  if(modal?.classList.contains('open'))closeModal();
  syncScrollLock();
});
syncScrollLock();
const slideVisuals={
  fullstack:`<svg viewBox="0 0 64 64" role="img" aria-label="Full Stack Development"><rect class="visual-soft" x="7" y="10" width="50" height="44" rx="11"></rect><rect class="visual-stroke" x="12" y="15" width="40" height="30" rx="5"></rect><path class="visual-stroke" d="M12 22h40"></path><circle class="visual-fill" cx="17" cy="18.5" r="1.3"></circle><circle class="visual-fill" cx="21" cy="18.5" r="1.3" opacity=".7"></circle><path class="visual-stroke" d="m25 29-5 4 5 4M39 29l5 4-5 4M35 26l-6 14"></path><path class="visual-stroke visual-white" d="M24 50h16"></path></svg>`,
  qa:`<svg viewBox="0 0 64 64" role="img" aria-label="Quality Assurance"><path class="visual-soft" d="M32 7 52 15v15c0 13-8.1 22.7-20 27-11.9-4.3-20-14-20-27V15L32 7Z"></path><path class="visual-stroke" d="M32 10 49 17v13c0 10.8-6.4 19.1-17 23.3C21.4 49.1 15 40.8 15 30V17l17-7Z"></path><path class="visual-stroke" d="m23 31 6 6 12-13"></path><circle class="visual-fill" cx="32" cy="31" r="2.1"></circle></svg>`,
  debug:`<svg viewBox="0 0 64 64" role="img" aria-label="Problem Solving and Debugging"><circle class="visual-soft" cx="32" cy="31" r="24"></circle><path class="visual-stroke" d="M24 24h16v20H24zM28 20h8M32 16v4M19 28h5M19 35h5M40 28h5M40 35h5M28 28v8M36 28v8"></path><circle class="visual-stroke" cx="42.5" cy="43.5" r="7.5"></circle><path class="visual-stroke" d="m48 49 6 6"></path><path class="visual-stroke" d="m39.5 43.5 2 2 4-4"></path></svg>`
};
const slides=[{caption:'Website Development',title:'From concept to launch.',visual:'fullstack'},{caption:'Business Systems',title:'Smarter digital workflows.',visual:'debug'},{caption:'UI/UX & Support',title:'Made to feel effortless.',visual:'qa'}],cap=document.getElementById('slideCaption'),ttl=document.getElementById('slideTitle'),dots=document.getElementById('dots'),heroSlideVisual=document.getElementById('heroSlideVisual');let slide=0;
function renderSlideVisual(key,animate=true){if(!heroSlideVisual)return;const apply=()=>{heroSlideVisual.innerHTML=slideVisuals[key]||slideVisuals.fullstack;heroSlideVisual.classList.remove('swap-out')};if(!animate){apply();return}heroSlideVisual.classList.add('swap-out');setTimeout(apply,150)}
slides.forEach((_,i)=>{const d=document.createElement('span');d.className='dot'+(i===0?' active':'');dots.appendChild(d)});
function setSlide(step){slide=(slide+step+slides.length)%slides.length;ttl.style.opacity='0';ttl.style.transform=`translateY(${step>0?12:-12}px)`;renderSlideVisual(slides[slide].visual,true);setTimeout(()=>{cap.textContent=translateText(slides[slide].caption);ttl.textContent=translateText(slides[slide].title);ttl.style.transform=`translateY(${step>0?-12:12}px)`;requestAnimationFrame(()=>{ttl.style.opacity='1';ttl.style.transform='translateY(0)'})},120);[...dots.children].forEach((d,i)=>d.classList.toggle('active',i===slide))}
document.getElementById('nextSlide').onclick=e=>{e.stopPropagation();setSlide(1)};document.getElementById('prevSlide').onclick=e=>{e.stopPropagation();setSlide(-1)};document.getElementById('heroCardClick').onclick=()=>setSlide(1);renderSlideVisual(slides[0].visual,false);
const about=document.getElementById('aboutWords'),txt=about.dataset.text;about.innerHTML=txt.split(' ').map((w,i)=>`<span class="word ${i>14?'muted-word':''}">${w}</span>`).join(' ');
const io=new IntersectionObserver(entries=>entries.forEach(entry=>{if(!entry.isIntersecting)return;const el=entry.target;if(el.classList.contains('reveal-heading')){el.querySelectorAll('.inner').forEach((x,i)=>x.style.transitionDelay=(i*100)+'ms');el.classList.add('play')}else if(el===about){about.dataset.revealed='1';[...about.querySelectorAll('.word')].forEach((w,i)=>setTimeout(()=>w.classList.add('play'),i*35))}else if(el.classList.contains('band')){[...el.children].forEach((x,i)=>setTimeout(()=>x.classList.add('is-ready'),i*120))}else if(el.classList.contains('work-grid')){[...el.children].forEach((x,i)=>setTimeout(()=>x.classList.add('is-ready'),i*90))}else if(el.closest?.('#services')&&el.tagName==='UL'){[...el.children].forEach((x,i)=>setTimeout(()=>x.classList.add('is-ready'),i*80))}else if(el.classList.contains('stats-panel')){el.classList.add('is-ready');el.querySelectorAll('.stat-item').forEach((x,i)=>setTimeout(()=>x.classList.add('is-ready'),i*90))}else el.classList.add('in');io.unobserve(el)}),{threshold:.18});document.querySelectorAll('.reveal,.reveal-heading,.about-location,.about-footer,.band,.work-grid,#services> .shell > ul,.stats-panel').forEach(el=>io.observe(el));io.observe(about);
const statItems=[...document.querySelectorAll('.stat-item')];let lastStat=0;function updateStats(){const now=performance.now();if(now-lastStat<30)return;lastStat=now;const vh=innerHeight;statItems.forEach(el=>{const r=el.getBoundingClientRect(),start=vh,end=vh/2-r.height/2,p=Math.max(0,Math.min(1,(start-r.top)/(start-end))),v=Math.round(p*Number(el.dataset.value));el.querySelector('.stat-num span').textContent=v});}addEventListener('scroll',updateStats,{passive:true});addEventListener('resize',updateStats);updateStats();

const i18nEntries=[];
function captureI18nTextNodes(){
  const walker=document.createTreeWalker(document.body,NodeFilter.SHOW_TEXT);
  let node;
  while((node=walker.nextNode())){
    if(node.parentElement?.closest('#aboutWords'))continue;
    const raw=node.nodeValue,key=raw.trim();
    if(I18N[key])i18nEntries.push({node,en:key,prefix:(raw.match(/^\s*/)||[''])[0],suffix:(raw.match(/\s*$/)||[''])[0]});
  }
}
function syncSkillsToggleLabel(){
  const card=document.getElementById('partners'),label=document.getElementById('skillsMoreLabel'),btn=document.getElementById('skillsMoreBtn');
  if(!card||!label||!btn)return;
  const expanded=card.classList.contains('expanded');
  label.textContent=expanded?(currentLang==='id'?'Tampilkan lebih sedikit':'Show less'):(currentLang==='id'?'Lihat lainnya':'See more');
  btn.setAttribute('aria-expanded',expanded?'true':'false');
}
document.getElementById('skillsMoreBtn')?.addEventListener('click',()=>{
  document.getElementById('partners')?.classList.toggle('expanded');
  syncSkillsToggleLabel();
});

function renderAboutLanguage(){
  const aboutEl=document.getElementById('aboutWords');
  if(!aboutEl)return;
  const words=ABOUT_COPY[currentLang].split(' '),muteFrom=currentLang==='id'?16:15,revealed=aboutEl.dataset.revealed==='1';
  aboutEl.dataset.text=ABOUT_COPY[currentLang];
  aboutEl.innerHTML=words.map((w,i)=>`<span class="word ${i>=muteFrom?'muted-word':''}${revealed?' play':''}">${w}</span>`).join(' ');
}
function applyLanguage(lang,save=true){
  currentLang=lang==='id'?'id':'en';
  document.documentElement.lang=currentLang;
  i18nEntries.forEach(entry=>{
    if(!entry.node.isConnected)return;
    const value=currentLang==='id'?(I18N[entry.en]||entry.en):entry.en;
    entry.node.nodeValue=entry.prefix+value+entry.suffix;
  });
  renderAboutLanguage();
  document.querySelectorAll('[data-en-placeholder]').forEach(el=>{el.placeholder=currentLang==='id'?(el.dataset.idPlaceholder||el.dataset.enPlaceholder):el.dataset.enPlaceholder});
  document.title='LC WEB CODE — Website Development & Digital Solutions';
  const meta=document.querySelector('meta[name="description"]');
  if(meta)meta.content=currentLang==='id'?'LC WEB CODE menyediakan jasa pembuatan website, sistem bisnis, UI/UX design, maintenance dan optimasi digital.':'LC WEB CODE provides website development, business systems, UI/UX design, maintenance and digital optimization support.';
  const switcher=document.getElementById('langSwitch');
  if(switcher){
    switcher.querySelector('.lang-en')?.classList.toggle('active',currentLang==='en');
    switcher.querySelector('.lang-id')?.classList.toggle('active',currentLang==='id');
    switcher.setAttribute('aria-label',currentLang==='en'?'Switch language to Indonesian':'Ganti bahasa ke Inggris');
    switcher.title=currentLang==='en'?'Switch to Indonesian':'Ganti ke Bahasa Inggris';
  }
  if(typeof slides!=='undefined'&&typeof slide!=='undefined'){
    cap.textContent=translateText(slides[slide].caption);
    ttl.textContent=translateText(slides[slide].title);
    if(typeof renderSlideVisual==='function')renderSlideVisual(slides[slide].visual,false);
  }
  document.querySelectorAll('[data-t-id][data-t-en]').forEach(el=>{
    const value=currentLang==='id'?el.dataset.tId:el.dataset.tEn;
    el.textContent=value;
  });
  document.querySelectorAll('[data-t-placeholder-id][data-t-placeholder-en]').forEach(el=>{
    el.placeholder=currentLang==='id'?el.dataset.tPlaceholderId:el.dataset.tPlaceholderEn;
  });
  document.querySelector('#works .section-title .inner').textContent=currentLang==='id'?'Karya yang berbicara.':'Work that speaks for itself.';
  const clockLabel=document.querySelector('#header .clock .muted');
  if(clockLabel)clockLabel.textContent=currentLang==='id'?'Waktu lokal':'Local time';
  syncSkillsToggleLabel();
  updateClock();
  if(save)localStorage.setItem('lcWebCodeLang',currentLang);
}
const placeholderMap={
  'Your name':'Nama Anda',
  'you@company.com':'anda@perusahaan.com',
  'A few words about the role, project, timeline, or collaboration.':'Ceritakan singkat tentang posisi, proyek, timeline, atau kolaborasi.'
};
document.querySelectorAll('input[placeholder],textarea[placeholder]').forEach(el=>{el.dataset.enPlaceholder=el.placeholder;el.dataset.idPlaceholder=placeholderMap[el.placeholder]||el.placeholder});
captureI18nTextNodes();
document.getElementById('langSwitch')?.addEventListener('click',()=>applyLanguage(currentLang==='en'?'id':'en'));
applyLanguage(currentLang,false);
// CV files are served as normal PDF assets and open in the browser PDF viewer.
// Hero photo is intentionally static; cursor-driven reveal removed.

// LC Web Code: keep the silent hero motion looping across browsers and tab resumes.
(() => {
  const video = document.getElementById('heroVideo');
  if (!video) return;
  video.muted = true;
  video.defaultMuted = true;
  video.loop = true;
  video.playsInline = true;
  function playVideo() {
    if (document.visibilityState === 'visible' && video.paused) {
      const attempt = video.play();
      if (attempt && typeof attempt.catch === 'function') attempt.catch(() => {});
    }
  }
  video.addEventListener('canplay', playVideo, { once: true });
  document.addEventListener('visibilitychange', playVideo);
  playVideo();
})();


// LC WEB CODE — WhatsApp Business inquiry (opens a prefilled message, no backend).
(() => {
  const form=document.getElementById('projectBriefForm');
  const feedback=document.getElementById('formFeedback');
  const copyBtn=document.getElementById('copyBriefBtn');
  const businessNumber='6283155304498'; // wa.me expects digits, without plus sign
  if(!form)return;
  function briefData(){
    const fd=new FormData(form);
    return {
      name:String(fd.get('name')||'').trim(),
      email:String(fd.get('email')||'').trim(),
      service:String(fd.get('service')||'').trim(),
      message:String(fd.get('message')||'').trim()
    };
  }
  function briefText(){
    const {name,email,service,message}=briefData();
    if(currentLang==='en'){
      return `Hello LC WEB CODE,

I'd like to discuss a project.

Name: ${name}
Email: ${email}
Service: ${service}

Project details:
${message}

Thank you.`;
    }
    return `Halo LC WEB CODE,

Saya ingin mendiskusikan proyek berikut.

Nama: ${name}
Email: ${email}
Layanan: ${service}

Detail proyek:
${message}

Terima kasih.`;
  }
  function showFeedback(text){if(feedback)feedback.textContent=text;}
  form.addEventListener('submit',e=>{
    e.preventDefault();
    if(!form.reportValidity())return;
    const url=`https://wa.me/${businessNumber}?text=${encodeURIComponent(briefText())}`;
    // Open from the submit user gesture, preserving the filled form in this tab.
    // The visitor must confirm Send in WhatsApp; a website cannot auto-send chats.
    window.open(url,'_blank','noopener,noreferrer');
    if(feedback){
      feedback.textContent=currentLang==='id'
        ?'Chat WhatsApp sedang dibuka. Periksa pesannya lalu tekan Kirim. Jika tidak terbuka, '
        :'WhatsApp is opening. Review your message and tap Send. If it did not open, ';
      const fallback=document.createElement('a');
      fallback.href=url;
      fallback.target='_blank';
      fallback.rel='noopener noreferrer';
      fallback.textContent=currentLang==='id'?'buka WhatsApp di sini.':'open WhatsApp here.';
      fallback.className='brief-wa-fallback';
      feedback.append(fallback);
    }
  });
  copyBtn?.addEventListener('click',async()=>{
    if(!form.reportValidity())return;
    const value=briefText();
    try{
      if(navigator.clipboard&&window.isSecureContext){await navigator.clipboard.writeText(value)}
      else{
        const tmp=document.createElement('textarea');tmp.value=value;tmp.setAttribute('readonly','');tmp.style.position='fixed';tmp.style.opacity='0';document.body.appendChild(tmp);tmp.select();const ok=document.execCommand('copy');tmp.remove();if(!ok)throw new Error('copy failed');
      }
      showFeedback(currentLang==='id'?'Brief berhasil disalin. Anda bisa menempelkannya ke WhatsApp atau chat lain.':'Brief copied. Paste it into WhatsApp or another chat.');
    }catch(err){showFeedback(currentLang==='id'?'Gagal menyalin otomatis. Gunakan tombol Kirim ke WhatsApp Business.':'Automatic copy unavailable. Please use Send via WhatsApp Business.');}
  });
  // Accessibility: give keyboard users a way to leave overlays.
  document.querySelectorAll('#navOverlay,#contactModal').forEach(el=>{
    el.addEventListener('keydown',e=>{
      if(e.key!=='Tab'||!el.classList.contains('open'))return;
      const focusables=[...el.querySelectorAll('button:not([disabled]),a[href]')];
      if(!focusables.length)return;
      const first=focusables[0],last=focusables.at(-1);
      if(e.shiftKey&&document.activeElement===first){e.preventDefault();last.focus()}
      else if(!e.shiftKey&&document.activeElement===last){e.preventDefault();first.focus()}
    });
  });
})();
