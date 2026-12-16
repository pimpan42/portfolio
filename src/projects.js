// ✏️ แก้ไฟล์นี้ไฟล์เดียวเพื่อใส่ข้อมูล
// ใส่รูป: ก็อปรูปไปไว้ใน public/images/ แล้วใส่ image: 'images/ชื่อไฟล์.png'
// หลายรูป: ใช้ images: ['images/a.png', 'images/b.png']

export const PROFILE = {
  name: 'ฟาร์มผลงานของ Pimpan',
  fullName: 'Pimpan Tavarothorn',
  position: 'Frontend Developer · React.js · JavaScript',
  tagline: 'เลื่อนลงมาเดินชมผลงานด้วยกันนะ 🌱',
  contact: 'สนใจร่วมงานกัน ติดต่อได้เลย',
  email: 'pimpan42@gmail.com',
  phone: '092-947-4746', // ถ้าไม่อยากให้เบอร์อยู่บนเว็บสาธารณะ ให้ลบเป็น ''
  highlights: ['ประสบการณ์ประมาณ 5 ปี', 'งานหน่วยงานรัฐ ธนาคาร และโรงพยาบาล', 'พื้นฐาน UX/UI และ Mobile', 'เริ่มงานได้ภายใน 30 วัน'],
  // ข้อมูลส่วนตัวในฉากตกปลา: ปลา 1 ตัว = 1 หัวข้อ
  about: [
    { fish: '🐟', title: 'เกี่ยวกับฉัน', lines: ['Pimpan Tavarothorn', 'Frontend Developer ประสบการณ์ประมาณ 5 ปี ด้าน React.js, การเชื่อมต่อ REST API และดูแลระบบให้หน่วยงานรัฐ ธนาคาร และโรงพยาบาล', 'ทำงานร่วมกับ System Analyst และทีม Backend ใช้ Claude และ ChatGPT ช่วยให้พัฒนาเร็วขึ้น'] },
    { fish: '🐠', title: 'การศึกษา', lines: ['ปริญญาตรี เทคโนโลยีสารสนเทศ (2018–2022)', 'คณะวิทยาศาสตร์และเทคโนโลยี มหาวิทยาลัยราชภัฏสวนสุนันทา'] },
    { fish: '🐡', title: 'ทักษะด้านเทคนิค', lines: ['JavaScript, React.js, Next.js, React Native, HTML5 / CSS3, REST API, Responsive Web Design', 'Material UI, Ant Design, Tailwind CSS, SQL / PostgreSQL, Java, C#, Xamarin'] },
    { fish: '🦐', title: 'เครื่องมือ', lines: ['Claude, ChatGPT, Figma, Git, OneWeb, Postman, Android Studio, Docker'] },
    { fish: '🐙', title: 'ออกแบบ UX/UI', lines: ['Figma, Adobe XD, UX/UI Design, Responsive Design'] },
    { fish: '🐳', title: 'ติดต่อฉัน', lines: ['✉ pimpan42@gmail.com', '📞 092-947-4746', '📍 Bangkok, Thailand', '🗓 เริ่มงานได้ทันที'] },
  ],
  // รายการสำหรับหน้า "สรุปใน 30 วินาที"
  experience: [
    ['2026–ปัจจุบัน', 'e-Services กรมที่ดิน', 'Frontend Developer'],
    ['2026', 'Workflow งานตรวจสอบ ธอส.', 'ทีมโครงการ'],
    ['2025–2026', 'Project KPI ธนาคารออมสิน', 'Tester'],
    ['2024–2025', 'โรงพยาบาลสัตว์เล็ก จุฬาฯ', 'MA / Frontend Developer'],
    ['2024', 'e-Service MOL', 'System Support · Data Recovery'],
    ['2023–2024', 'ระบบสอบภาษาอังกฤษ VRU', 'Frontend Developer'],
    ['2023', 'Pro-Check กสทช.', 'MA / Developer'],
    ['2023', 'สถาบันทดสอบทางการศึกษา (NIETS)', 'UX/UI Designer'],
    ['2022–2023', 'แอปมิเตอร์ไฟฟ้า กฟภ.', 'Developer · C#, Xamarin'],
    ['2021', 'SABUY Solutions', 'Frontend Developer'],
    ['2021', 'Sunvending Technology', 'Mobile Developer (Intern)'],
    ['Freelance', 'Karin Dental Clinic', 'Frontend Developer · HTML, CSS'],
  ],
  // ที่ทำงาน (เรียงจากเก่าไปใหม่): size = ความสูงตึกหรือขนาดผัก
  careers: [
    {"place": "บริษัท ซันเวนดิ้ง เทคโนโลยี จํากัด (มหาชน)", "short": "SUNVENDING", "years": "2021", "role": "Mobile Developer (Intern)", "works": ["ฝึกงานด้านพัฒนาแอปมือถือ"], "size": 55, "crop": "🥕"},
    {"place": "บริษัท สบาย โซลูชันส์ จำกัด", "short": "SABUY", "years": "2021", "role": "Frontend Developer", "works": ["งานพัฒนา Frontend"], "size": 80, "crop": "🌽"},
    {"place": "บริษัท สี่จุดศูนย์ จำกัด", "short": "4.0", "years": "2022–ปัจจุบัน", "role": "Frontend Developer · UX/UI", "works": ["e-Service Plus กรมที่ดิน", "Workflow งานตรวจสอบ ธอส.", "Project KPI ธนาคารออมสิน (Tester)", "CU HIS โรงพยาบาลสัตว์เล็ก จุฬาฯ", "e-Service MOL (System Support · Data Recovery)", "ระบบสอบภาษาอังกฤษ VRU", "Pro-Check กสทช.", "สถาบันทดสอบทางการศึกษา NIETS (UX/UI)", "AMI Mobile การไฟฟ้าส่วนภูมิภาค"], "size": 160, "crop": "🌳"},
    {"place": "Freelance", "short": "FREELANCE", "years": "งานอิสระ", "role": "Frontend Developer", "works": ["เว็บไซต์ Karin Dental Clinic (HTML, CSS)"], "size": 65, "crop": "🌻"},
  ],
  // ข้อความภาษาอังกฤษ: แก้ข้อมูลภาษาไทยแล้วอย่าลืมแก้ตรงนี้ด้วย
  en: {
    careers: [{"place": "Sunvending Technology", "short": "SUNVENDING", "years": "2021", "role": "Mobile Developer (Intern)", "works": ["Internship in mobile app development"], "size": 55, "crop": "🥕"}, {"place": "SABUY Solutions", "short": "SABUY", "years": "2021", "role": "Frontend Developer", "works": ["Frontend development"], "size": 80, "crop": "🌽"}, {"place": "4.0", "short": "4.0", "years": "2022–Present", "role": "Frontend Developer · UX/UI", "works": ["e-Service Plus, Department of Lands", "Audit Workflow, GH Bank", "Project KPI, Government Savings Bank (Tester)", "CU HIS, Small Animal Teaching Hospital", "e-Service MOL (System Support · Data Recovery)", "VRU English Exam System", "Pro-Check, NBTC", "National Institute of Educational Testing Service, NIETS (UX/UI)", "AMI Mobile, Provincial Electricity Authority"], "size": 160, "crop": "🌳"}, {"place": "Freelance", "short": "FREELANCE", "years": "Independent", "role": "Frontend Developer", "works": ["Karin Dental Clinic website (HTML, CSS)"], "size": 65, "crop": "🌻"}],
    name: "Pimpan's Portfolio Farm",
    tagline: "Scroll down and take a walk through my work 🌱",
    contact: "Interested in working together? Get in touch",
    highlights: ["About 5 years of experience", "Government, banking and hospital projects", "UX/UI and mobile background", "Can start within 30 days"],
    about: [{"fish": "🐟", "title": "About me", "lines": ["Pimpan Tavarothorn", "Frontend Developer with about 5 years of experience in React.js, REST API integration and system maintenance for government agencies, banks and hospitals", "I work with System Analysts and backend teams, and use Claude and ChatGPT to develop faster"]}, {"fish": "🐠", "title": "Education", "lines": ["Bachelor's degree in Information Technology (2018–2022)", "Faculty of Science and Technology, Suan Sunandha Rajabhat University"]}, {"fish": "🐡", "title": "Technical skills", "lines": ["JavaScript, React.js, Next.js, React Native, HTML5 / CSS3, REST API, Responsive Web Design", "Material UI, Ant Design, Tailwind CSS, SQL / PostgreSQL, Java, C#, Xamarin"]}, {"fish": "🦐", "title": "Tools", "lines": ["Claude, ChatGPT, Figma, Git, OneWeb, Postman, Android Studio, Docker"]}, {"fish": "🐙", "title": "UX/UI design", "lines": ["Figma, Adobe XD, UX/UI Design, Responsive Design"]}, {"fish": "🐳", "title": "Contact me", "lines": ["✉ pimpan42@gmail.com", "📞 092-947-4746", "📍 Bangkok, Thailand", "🗓 Available immediately"]}],
    experience: [["2026–Present", "e-Services, Department of Lands", "Frontend Developer"], ["2026", "Audit Workflow, GH Bank", "Project team"], ["2025–2026", "Project KPI, Government Savings Bank", "Tester"], ["2024–2025", "Chulalongkorn Small Animal Teaching Hospital", "MA / Frontend Developer"], ["2024", "e-Service MOL", "System Support · Data Recovery"], ["2023–2024", "VRU English Exam System", "Frontend Developer"], ["2023", "Pro-Check, NBTC", "MA / Developer"], ["2023", "National Institute of Educational Testing Service (NIETS)", "UX/UI Designer"], ["2022–2023", "PEA Electricity Meter App", "Developer · C#, Xamarin"], ["2021", "SABUY Solutions", "Frontend Developer"], ["2021", "Sunvending Technology", "Mobile Developer (Intern)"], ["Freelance", "Karin Dental Clinic", "Frontend Developer · HTML, CSS"]],
  },
};

// theme: spring | summer | autumn | winter | harvest (กำหนดสีพื้นหลังของป้ายนั้น)
export const PROJECTS = [
  { title: 'e-Service Plus กรมที่ดิน', theme: 'spring', season: '🌸 2026–ปัจจุบัน', role: 'Frontend Developer',
    desc: 'ระบบให้บริการอิเล็กทรอนิกส์ของกรมที่ดิน ยื่นคำขอออนไลน์ ติดตามสถานะ ชำระเงินผ่าน QR Code และตู้ Kiosk',
    did: ['พัฒนา Frontend ตามแบบ UI', 'พัฒนาฟังก์ชันของระบบและเชื่อมต่อ REST API'],
    en: {"title": "e-Service Plus, Department of Lands", "season": "🌸 2026–Present", "desc": "Online services of the Department of Lands: submit requests, track their status, and pay by QR code or at a kiosk", "did": ["Built the frontend from UI designs", "Developed system features and integrated REST APIs"]},
    tags: ['Next.js', 'React', 'TypeScript', 'Tailwind CSS', 'REST API'], image: 'images/eservice.png', link: '' },
  { title: 'Workflow งานตรวจสอบ ธอส.', theme: 'spring', season: '🌸 2026', role: '',
    desc: 'ระบบ Workflow แบบ low-code (OneWeb) สนับสนุนงานตรวจสอบของธนาคารอาคารสงเคราะห์ ส่งรายงาน ดึงกลับ ส่งกลับแก้ไข มอบหมายและโอนงาน แนบหลักฐาน แจ้งเตือน จัดการสิทธิ์ และ Dashboard ภาพรวม',
    did: [], // ใส่หน้าที่ของคุณ เช่น ['...', '...'] แล้วหัวข้อ "สิ่งที่ทำ" จะแสดง
    en: {"title": "Audit Workflow, GH Bank", "desc": "A low-code (OneWeb) workflow system supporting audit work at the Government Housing Bank: submit, recall and return reports, assign and transfer tasks, attach evidence, notifications, permissions and an overview dashboard"},
    tags: ['OneWeb', 'Low-code'], image: 'images/ghb-dashboard.png', link: '' },
  { title: 'CU HIS โรงพยาบาลสัตว์เล็ก จุฬาฯ', theme: 'summer', season: '☀️ 2024–2025', role: 'MA / Frontend Developer',
    desc: 'ระบบสารสนเทศโรงพยาบาลสัตว์ ครอบคลุมเวชระเบียน นัดหมาย คิว แล็บ ห้องยา ผู้ป่วยใน การเงิน และคลังยา',
    did: ['เก็บ requirement แก้บั๊ก และพัฒนาต่อยอดด้วย React.js', 'ออกแบบปรับปรุง UI และเชื่อมต่อ REST API', 'เสนอปรับ API กับทีม Backend เพื่อแก้ข้อมูลตอบกลับไม่ครบ', 'Deploy ขึ้น UAT และ Production'],
    en: {"title": "CU HIS, Small Animal Teaching Hospital", "desc": "Veterinary hospital information system covering medical records, appointments, queues, lab, pharmacy, inpatients, finance and inventory", "did": ["Gathered requirements, fixed bugs and extended features with React.js", "Redesigned parts of the UI and integrated REST APIs", "Proposed API changes to the backend team to fix incomplete responses", "Deployed to UAT and Production"]},
    tags: ['React', 'Redux Toolkit', 'MUI', 'Ant Design', 'REST API', 'Docker'], image: 'images/cu-his.png', link: '' },
  { title: 'ระบบสอบภาษาอังกฤษ VRU', theme: 'autumn', season: '🎓 2023–2024', role: 'Frontend Developer · UX/UI',
    desc: 'เว็บจัดการข้อสอบภาษาอังกฤษของมหาวิทยาลัยราชภัฏวไลยอลงกรณ์ ครอบคลุมคลังข้อสอบ การสร้างชุดข้อสอบ การอนุมัติ การเผยแพร่ และรายงานผลสอบ',
    did: ['มีส่วนร่วมในการออกแบบ UX/UI ของระบบ', 'พัฒนาหน้าสร้างข้อสอบ รองรับหลายรูปแบบ เช่น ปรนัย จับคู่ และเติมคำในบทความ', 'พัฒนาคลังข้อสอบและขั้นตอนอนุมัติข้อสอบ', 'พัฒนาระบบจัดการผู้ใช้ สิทธิ์ และหมวดหมู่ข้อสอบ', 'เชื่อมต่อ Frontend กับ REST API'],
    en: {"title": "VRU English Exam System", "season": "🎓 2023–2024", "desc": "A web system for managing English exams at Valaya Alongkorn Rajabhat University, covering the question bank, exam creation, approval, publishing and result reports.", "did": ["Took part in designing the UX/UI of the system", "Built the exam creation screens, supporting several question types such as multiple choice, matching and cloze", "Built the question bank and the exam approval workflow", "Built user, permission and exam category management", "Integrated the frontend with REST APIs"]},
    tags: ['React', 'Redux Toolkit', 'Ant Design', 'Bootstrap', 'REST API', 'UX/UI', 'Figma'], images: ['images/vru-login.png', 'images/vru-logo.png'], link: '' },
  { title: 'Pro-Check สำนักงาน กสทช.', theme: 'autumn', season: '🍁 2023', role: 'MA / Developer',
    desc: 'แอปของสำนักงาน กสทช. ช่วยให้ประชาชนค้นหาและเปรียบเทียบแพ็กเกจมือถือและอินเทอร์เน็ตบ้าน กรองตามผู้ให้บริการ ราคา ปริมาณการใช้งาน และความเร็ว รับผิดชอบงาน MA ทั้ง Android และ iOS',
    did: ['ดูแลและบำรุงรักษาแอป (MA) ทั้งเวอร์ชัน Android และ iOS', 'แก้ไขข้อผิดพลาดให้แอปทำงานได้ราบรื่น', 'ปรับปรุง UI ให้ใช้งานง่ายขึ้น', 'อัปเดตเวอร์ชันและเผยแพร่ขึ้น Play Store และ App Store'],
    en: {"title": "Pro-Check, NBTC", "desc": "A mobile app from the NBTC that helps people find and compare mobile and home internet packages, filtering by provider, price, usage and speed. I maintained it (MA) on both Android and iOS.", "did": ["Maintained the app (MA) on both Android and iOS", "Fixed bugs to keep the app running smoothly", "Improved the UI to make it easier to use", "Released version updates on Play Store and App Store"]},
    tags: ['Android Studio', 'Xcode', 'Android', 'iOS', 'UI'], images: ['images/procheck-logo.jpg', 'images/procheck-login.jpg', 'images/procheck-home.jpg', 'images/procheck-mobile.jpg', 'images/procheck-internet.jpg'], link: '' },
  { title: 'DLT FVP', theme: 'winter', season: '❄️ Mobile App', role: '',
    desc: 'แอปสำหรับรถต่างประเทศและนักท่องเที่ยว มีแผนที่ สายด่วน ข่าวสาร และข้อมูลใบอนุญาตใช้รถ',
    did: ['แผนที่และค้นหาร้านอาหาร โรงพยาบาล สถานีตำรวจ', 'รองรับภาษาไทยและอังกฤษ', 'เผยแพร่แอปขึ้น Play Store และ App Store'],
    en: {"desc": "An app for foreign vehicles and tourists with maps, hotlines, news and vehicle permit information", "did": ["Map and search for restaurants, hospitals and police stations", "Thai and English language support", "Published the app on Play Store and App Store"]},
    tags: ['Android', 'Java', 'iOS', 'Swift'], images: ['images/dlt-icon.jpg', 'images/dlt-news.jpg', 'images/dlt-map.jpg', 'images/dlt-emergency.jpg'], link: '' },
  { title: 'AMI Mobile การไฟฟ้าส่วนภูมิภาค', theme: 'harvest', season: '🌾 2022–2023', role: 'Developer · UX/UI · Logo',
    desc: 'แอปดูข้อมูลการใช้ไฟฟ้า กราฟโหลดโปรไฟล์ และค่าไฟ เข้าใช้งานด้วยลายนิ้วมือหรือใบหน้า',
    did: ['เก็บ requirement และจัดทำเอกสารหน้าจอ', 'ออกแบบ UX/UI และโลโก้เอง', 'พัฒนา cross-platform ทั้ง Android และ iOS'],
    en: {"title": "AMI Mobile, Provincial Electricity Authority", "desc": "An app for electricity usage, load profile charts and bills, with fingerprint or face sign-in", "did": ["Gathered requirements and wrote screen documentation", "Designed the UX/UI and logo myself", "Built cross-platform for Android and iOS"]},
    tags: ['C#', 'Xamarin', 'Android', 'iOS', 'UX/UI', 'Adobe XD', 'Logo Design'], images: ['images/ami-logo.png', 'images/ami-splash.png', 'images/ami-login.png', 'images/ami-dashboard.png'], link: '' },
  { title: 'เว็บไซต์ Karin Dental Clinic', theme: 'spring', season: '🦷 Freelance', role: 'Frontend Developer',
    desc: 'งานฟรีแลนซ์พัฒนาเว็บไซต์ให้คลินิกทันตกรรม Karin Dental',
    did: ['พัฒนา Frontend ด้วย HTML และ CSS'],
    en: {"title": "Karin Dental Clinic Website", "desc": "Freelance website development for Karin Dental Clinic", "did": ["Built the frontend with HTML and CSS"]},
    tags: ['HTML', 'CSS'], images: ['images/karin-home.png', 'images/karin-about.png', 'images/karin-services.png', 'images/karin-promotion.png'], link: '' },
];
