export interface SectionMeta {
  id: string;
  number: string;
  shortLabel: string;
  titleTh: string;
  theme: 'navy' | 'cream';
}

export const PRESENTATION_SECTIONS: SectionMeta[] = [
  { id: 'hero', number: '01', shortLabel: 'หน้าแรก', titleTh: 'หน้าเปิดการนำเสนอ', theme: 'navy' },
  { id: 'introduction', number: '02', shortLabel: 'บทนำ', titleTh: 'ความหมายและลักษณะการทำงาน', theme: 'cream' },
  { id: 'how-it-works', number: '03', shortLabel: 'หลักการทำงาน', titleTh: 'หลักการทำงาน', theme: 'cream' },
  { id: 'user-management', number: '04', shortLabel: 'การจัดการสิทธิ์', titleTh: 'การจัดการบัญชีผู้ใช้และสิทธิ์การเข้าถึง', theme: 'cream' },
  { id: 'examples', number: '05', shortLabel: 'ตัวอย่าง', titleTh: 'ตัวอย่างระบบปฏิบัติการ', theme: 'navy' },
  { id: 'application', number: '06', shortLabel: 'การประยุกต์ใช้', titleTh: 'เหมาะกับองค์กรหรือธุรกิจแบบใด?', theme: 'cream' },
  { id: 'conclusion', number: '07', shortLabel: 'สรุป', titleTh: 'สรุป', theme: 'navy' },
];

export interface IntroFeature {
  key: string;
  index: string;
  titleEn: string;
  titleTh: string;
  description: string;
  detail: string;
}

export const INTRO_FEATURES: IntroFeature[] = [
  {
    key: 'accounts',
    index: '01',
    titleEn: 'Multiple Accounts',
    titleTh: 'รองรับผู้ใช้หลายบัญชี',
    description: 'ผู้ใช้แต่ละคนมีบัญชีส่วนตัว แยกโฟลเดอร์ การตั้งค่า และพื้นที่จัดเก็บข้อมูลออกจากกันอย่างชัดเจน',
    detail: 'ช่วยระบุตัวตนและตรวจสอบประวัติการทำงานรายบุคคลได้',
  },
  {
    key: 'resources',
    index: '02',
    titleEn: 'Resource Sharing',
    titleTh: 'แบ่งปันทรัพยากรร่วมกัน',
    description: 'จัดสรร CPU หน่วยความจำ พื้นที่จัดเก็บข้อมูล และอุปกรณ์ต่อพ่วงให้ผู้ใช้หลายคนใช้งานร่วมกันได้อย่างคุ้มค่า',
    detail: 'ลดความซ้ำซ้อนของฮาร์ดแวร์และค่าใช้จ่ายด้านโครงสร้างพื้นฐาน',
  },
  {
    key: 'multitasking',
    index: '03',
    titleEn: 'Multitasking',
    titleTh: 'ทำงานหลายโปรแกรมพร้อมกัน',
    description: 'รองรับการสลับและจัดคิวงานหลายโปรเซสพร้อมกันอย่างรวดเร็ว ทำให้ผู้ใช้รู้สึกเสมือนมีระบบเป็นของตนเอง',
    detail: 'อาศัยกลไก Time-Sharing และตัวจัดตารางเวลาของเคอร์เนล',
  },
  {
    key: 'security',
    index: '04',
    titleEn: 'Security',
    titleTh: 'มีระบบรักษาความปลอดภัย',
    description: 'ควบคุมการเข้าถึงไฟล์และคำสั่งด้วยระบบยืนยันตัวตนและการกำหนดสิทธิ์ เพื่อป้องกันข้อมูลรั่วไหลหรือถูกแก้ไขโดยไม่ได้รับอนุญาต',
    detail: 'แยกขอบเขตการทำงานของผู้ใช้ทั่วไปออกจากผู้ดูแลระบบอย่างเข้มงวด',
  },
];

export interface WorkflowStep {
  id: number;
  stepCode: string;
  titleEn: string;
  titleTh: string;
  summary: string;
  internalAction: string;
  exampleOutput: string;
  systemComponent: string;
}

export const WORKFLOW_STEPS: WorkflowStep[] = [
  {
    id: 1,
    stepCode: '01',
    titleEn: 'User Login',
    titleTh: 'ผู้ใช้เข้าสู่ระบบ',
    summary: 'ผู้ใช้ส่งคำขอเข้าใช้งานระบบผ่านหน้าจอเครื่องลูกข่าย เทอร์มินัล หรือการเชื่อมต่อระยะไกล (เช่น SSH)',
    internalAction: 'ระบบรับชื่อบัญชีผู้ใช้ (Username) และรหัสผ่าน (Password) พร้อมเปิดเซสชันชั่วคราวเพื่อรอการตรวจสอบ',
    exampleOutput: 'ssh student01@lab-server.local',
    systemComponent: 'Login Service / Terminal Interface',
  },
  {
    id: 2,
    stepCode: '02',
    titleEn: 'Authentication',
    titleTh: 'ระบบตรวจสอบบัญชีและรหัสผ่าน',
    summary: 'ระบบนำข้อมูลที่ผู้ใช้กรอกไปเปรียบเทียบกับฐานข้อมูลบัญชีที่เข้ารหัสไว้ เพื่อยืนยันตัวตนที่แท้จริง',
    internalAction: 'ตรวจสอบค่าแฮชของรหัสผ่าน สถานะบัญชี และบันทึกประวัติการเข้าสู่ระบบ หากไม่ถูกต้องจะปฏิเสธการเข้าถึงทันที',
    exampleOutput: 'MATCHED: uid=1004 (student01) · gid=100 (students)',
    systemComponent: 'Authentication Module (PAM / Shadow)',
  },
  {
    id: 3,
    stepCode: '03',
    titleEn: 'Permission',
    titleTh: 'ตรวจสอบสิทธิ์การเข้าถึง',
    summary: 'เมื่อยืนยันตัวตนผ่านแล้ว ระบบจะตรวจสอบว่าบัญชีและกลุ่มผู้ใช้นั้นมีสิทธิ์ทำอะไรกับไฟล์หรือโปรแกรมใดบ้าง',
    internalAction: 'เทียบค่า User ID และ Group ID กับสิทธิ์ Read (r), Write (w), และ Execute (x) ของทรัพยากรเป้าหมาย',
    exampleOutput: 'ACCESS CHECK: /home/student01 → rwx (อนุญาต)',
    systemComponent: 'Access Control & File Permissions',
  },
  {
    id: 4,
    stepCode: '04',
    titleEn: 'Resource Allocation',
    titleTh: 'จัดสรรทรัพยากร',
    summary: 'ระบบปฏิบัติการแบ่งเวลาการทำงานของซีพียู หน่วยความจำ RAM และโควตาพื้นที่ดิสก์ให้กับเซสชันของผู้ใช้อย่างสมดุล',
    internalAction: 'เคอร์เนลสร้างพื้นที่โปรเซสเฉพาะตัวและจำกัดปริมาณการใช้ทรัพยากรไม่ให้ผู้ใช้คนใดดึงระบบจนช้าลงทั้งระบบ',
    exampleOutput: 'QUOTA: CPU Share ปกติ · Memory Space แยกส่วน',
    systemComponent: 'Kernel Scheduler & Memory Manager',
  },
  {
    id: 5,
    stepCode: '05',
    titleEn: 'Execution',
    titleTh: 'ผู้ใช้สามารถทำงานได้',
    summary: 'ผู้ใช้สามารถรันโปรแกรม แก้ไขเอกสาร หรือประมวลผลข้อมูลบนพื้นที่ของตนเองได้พร้อมกับผู้ใช้อื่นอย่างปลอดภัย',
    internalAction: 'ระบบรันคำสั่งภายใต้บริบทสิทธิ์ของผู้ใช้และบันทึกเหตุการณ์สำคัญลงระบบบันทึก (Audit Log) อย่างต่อเนื่อง',
    exampleOutput: 'SESSION ACTIVE: กำลังประมวลผลงานพร้อมผู้ใช้รายอื่น',
    systemComponent: 'User Shell & Isolated Process Space',
  },
];

export interface AccountAttribute {
  index: string;
  termEn: string;
  termTh: string;
  description: string;
  sampleValue: string;
}

export const ACCOUNT_ATTRIBUTES: AccountAttribute[] = [
  {
    index: '01',
    termEn: 'Username',
    termTh: 'ชื่อบัญชีผู้ใช้',
    description: 'ชื่อเฉพาะที่ใช้ระบุตัวตนเมื่อเข้าสู่ระบบและใช้อ้างอิงเจ้าของไฟล์ภายในระบบ',
    sampleValue: 'somchai',
  },
  {
    index: '02',
    termEn: 'Password',
    termTh: 'รหัสผ่าน',
    description: 'ข้อมูลลับสำหรับยืนยันตัวตน โดยระบบจะจัดเก็บในรูปแบบที่เข้ารหัสทางเดียว (Hash) เพื่อความปลอดภัย',
    sampleValue: '••••••••••••',
  },
  {
    index: '03',
    termEn: 'User ID',
    termTh: 'หมายเลขประจำตัว',
    description: 'ตัวเลขไม่ซ้ำกัน (UID) ที่เคอร์เนลใช้ระบุและแยกแยะผู้ใช้แต่ละคนในระดับระบบภายใน',
    sampleValue: 'UID 1001',
  },
  {
    index: '04',
    termEn: 'Group',
    termTh: 'กลุ่มผู้ใช้งาน',
    description: 'การจัดรวมผู้ใช้ที่มีหน้าที่คล้ายกันเพื่อให้กำหนดสิทธิ์เข้าถึงไฟล์หรือทรัพยากรร่วมกันได้สะดวก',
    sampleValue: 'GID 100 (students)',
  },
];

export interface PermissionItem {
  code: 'r' | 'w' | 'x';
  octal: number;
  titleEn: string;
  titleTh: string;
  fileBehavior: string;
  dirBehavior: string;
}

export const PERMISSION_ITEMS: PermissionItem[] = [
  {
    code: 'r',
    octal: 4,
    titleEn: 'Read (r)',
    titleTh: 'อ่านไฟล์',
    fileBehavior: 'เปิดดูหรือคัดลอกเนื้อหาภายในไฟล์ได้ แต่ไม่สามารถเปลี่ยนแปลงข้อมูลได้',
    dirBehavior: 'แสดงรายชื่อไฟล์และโฟลเดอร์ย่อยที่อยู่ภายในได้',
  },
  {
    code: 'w',
    octal: 2,
    titleEn: 'Write (w)',
    titleTh: 'เขียนหรือแก้ไขไฟล์',
    fileBehavior: 'ปรับปรุง เพิ่มเติม หรือแก้ไขเนื้อหาภายในไฟล์ที่มีอยู่ได้',
    dirBehavior: 'สร้าง เปลี่ยนชื่อ หรือลบไฟล์ภายในโฟลเดอร์นั้นได้',
  },
  {
    code: 'x',
    octal: 1,
    titleEn: 'Execute (x)',
    titleTh: 'เรียกใช้โปรแกรม',
    fileBehavior: 'สั่งรันไฟล์โปรแกรมหรือสคริปต์ให้ระบบประมวลผลได้',
    dirBehavior: 'อนุญาตให้เข้าถึงหรือเปลี่ยนเส้นทางเข้าไปในโฟลเดอร์นั้นได้',
  },
];

export interface RoleComparisonRow {
  aspect: string;
  admin: string;
  normalUser: string;
  adminLevel: 'full' | 'high';
  userLevel: 'limited' | 'restricted';
}

export const ROLE_COMPARISON_ROWS: RoleComparisonRow[] = [
  {
    aspect: 'หมายเลขประจำตัว (User ID)',
    admin: 'UID 0 (สิทธิ์สูงสุดของระบบ)',
    normalUser: 'UID 1000 ขึ้นไป (ผู้ใช้ทั่วไป)',
    adminLevel: 'full',
    userLevel: 'limited',
  },
  {
    aspect: 'การจัดการบัญชีผู้ใช้',
    admin: 'สร้าง แก้ไข และลบบัญชีผู้ใช้หรือกลุ่มทั้งหมดได้',
    normalUser: 'แก้ไขได้เฉพาะข้อมูลพื้นฐานของบัญชีตนเองเท่านั้น',
    adminLevel: 'full',
    userLevel: 'limited',
  },
  {
    aspect: 'สิทธิ์การเข้าถึงไฟล์ระบบ',
    admin: 'อ่าน เขียน และแก้ไขไฟล์ระบบได้ทุกตำแหน่ง (rwx)',
    normalUser: 'แก้ไขได้เฉพาะในโฟลเดอร์ส่วนตัวและไฟล์ที่ได้รับสิทธิ์',
    adminLevel: 'full',
    userLevel: 'restricted',
  },
  {
    aspect: 'การติดตั้งซอฟต์แวร์และบริการ',
    admin: 'ติดตั้ง ถอนการติดตั้ง และตั้งค่าระบบได้ทั้งเครื่อง',
    normalUser: 'เรียกใช้ได้เฉพาะโปรแกรมที่ระบบอนุญาตให้ใช้งาน',
    adminLevel: 'full',
    userLevel: 'restricted',
  },
  {
    aspect: 'การกำหนดสิทธิ์และนโยบายความปลอดภัย',
    admin: 'เปลี่ยนสิทธิ์ไฟล์และกำหนดโควตาทรัพยากรให้ผู้อื่นได้',
    normalUser: 'เปลี่ยนสิทธิ์ได้เฉพาะไฟล์ที่ตนเองเป็นเจ้าของเท่านั้น',
    adminLevel: 'high',
    userLevel: 'limited',
  },
  {
    aspect: 'ผลกระทบต่อความปลอดภัยระบบ',
    admin: 'สูงมาก — การตั้งค่าผิดพลาดกระทบต่อผู้ใช้ทุกคน',
    normalUser: 'จำกัด — ความผิดพลาดกระทบเฉพาะขอบเขตงานส่วนตัว',
    adminLevel: 'high',
    userLevel: 'limited',
  },
];

export interface OsExample {
  id: 'unix' | 'linux';
  name: string;
  subtitle: string;
  originNote: string;
  highlights: string[];
  extraFactLabel: string;
  extraFactValue: string;
  distributions?: string[];
}

export const OS_EXAMPLES: OsExample[] = [
  {
    id: 'unix',
    name: 'UNIX',
    subtitle: 'รากฐานของระบบปฏิบัติการหลายผู้ใช้',
    originNote: 'พัฒนาครั้งแรกที่ Bell Labs · ค.ศ. 1969',
    highlights: [
      'รองรับผู้ใช้งานหลายคน',
      'สามารถทำงานหลายโปรแกรมพร้อมกัน',
      'มีระบบจัดการบัญชีและสิทธิ์ไฟล์',
      'นิยมใช้ในระบบองค์กรและเซิร์ฟเวอร์',
    ],
    extraFactLabel: 'จุดเด่นด้านสถาปัตยกรรม',
    extraFactValue: 'ออกแบบโครงสร้างไฟล์แบบลำดับชั้นและมาตรฐาน POSIX ที่สืบทอดมาจนถึงระบบสมัยใหม่',
  },
  {
    id: 'linux',
    name: 'LINUX',
    subtitle: 'ระบบโอเพนซอร์สที่แพร่หลายทั่วโลก',
    originNote: 'เปิดตัวเคอร์เนลครั้งแรก · ค.ศ. 1991',
    highlights: [
      'เป็นระบบปฏิบัติการที่ใช้ Linux Kernel',
      'รองรับผู้ใช้งานหลายคน',
      'มีระบบจัดการสิทธิ์ไฟล์',
      'ตัวอย่าง Distribution ได้แก่ Ubuntu, Debian และ Fedora',
    ],
    extraFactLabel: 'ตัวอย่าง Distribution ที่นิยม',
    extraFactValue: 'ปรับแต่งให้เหมาะทั้งการเรียนรู้ เซิร์ฟเวอร์องค์กร และระบบคลาวด์ขนาดใหญ่',
    distributions: ['Ubuntu', 'Debian', 'Fedora'],
  },
];

export interface ComparisonSpec {
  criteria: string;
  unix: string;
  linux: string;
}

export const OS_COMPARISON_SPECS: ComparisonSpec[] = [
  {
    criteria: 'ลักษณะสัญญาอนุญาต',
    unix: 'ส่วนใหญ่เป็นซอฟต์แวร์เชิงพาณิชย์ของแต่ละผู้ผลิต',
    linux: 'โอเพนซอร์ส (Open Source) เปิดให้ศึกษาและปรับแต่งได้',
  },
  {
    criteria: 'แกนกลางระบบ (Kernel)',
    unix: 'เคอร์เนลเฉพาะของตระกูลระบบ เช่น Solaris, AIX',
    linux: 'ใช้ Linux Kernel เป็นแกนกลางร่วมกันทุก Distribution',
  },
  {
    criteria: 'การใช้งานในปัจจุบัน',
    unix: 'ระบบเมนเฟรม ธนาคาร และโครงสร้างพื้นฐานองค์กรขนาดใหญ่',
    linux: 'เซิร์ฟเวอร์เว็บ คลาวด์ ศูนย์ข้อมูล และคอมพิวเตอร์เพื่อการศึกษา',
  },
  {
    criteria: 'การจัดการผู้ใช้และสิทธิ์',
    unix: 'ใช้ระบบบัญชี UID/GID และสิทธิ์ rwx ตามมาตรฐาน',
    linux: 'ใช้ระบบบัญชี UID/GID และสิทธิ์ rwx พร้อมเครื่องมือเสริมยุคใหม่',
  },
];

export interface ApplicationDomain {
  id: string;
  index: string;
  titleEn: string;
  titleTh: string;
  description: string;
  useCase: string;
  imageUrl: string;
  imageAlt: string;
  caption: string;
}

export const APPLICATION_DOMAINS: ApplicationDomain[] = [
  {
    id: 'education',
    index: '01',
    titleEn: 'Education',
    titleTh: 'สถานศึกษาและมหาวิทยาลัย',
    description: 'ช่วยให้นักเรียน นักศึกษา และอาจารย์ใช้งานห้องปฏิบัติการคอมพิวเตอร์และเซิร์ฟเวอร์กลางร่วมกันได้โดยแยกพื้นที่งานแต่ละบัญชีอย่างเป็นระเบียบ',
    useCase: 'ระบบบัญชีนักศึกษา ห้องแล็บเขียนโปรแกรม และคลังเอกสารวิจัยกลาง',
    imageUrl: '/src/assets/images/app_education_campus_1797753035365.jpg',
    imageAlt: 'ภาพประกอบห้องปฏิบัติการคอมพิวเตอร์และห้องสมุดมหาวิทยาลัยที่เชื่อมต่อกับเซิร์ฟเวอร์กลาง',
    caption: 'ภาพที่ 3 · การเชื่อมโยงเครื่องผู้ใช้ในสถานศึกษาเข้ากับเซิร์ฟเวอร์กลาง',
  },
  {
    id: 'business',
    index: '02',
    titleEn: 'Business',
    titleTh: 'บริษัทและสำนักงาน',
    description: 'รองรับพนักงานหลายแผนกให้เข้าถึงไฟล์งาน ฐานข้อมูลลูกค้า และแอปพลิเคชันองค์กรพร้อมกัน พร้อมกำหนดสิทธิ์ตามตำแหน่งหน้าที่อย่างรัดกุม',
    useCase: 'ระบบแชร์ไฟล์องค์กร บัญชีฝ่ายการเงิน และระบบบริหารงานบุคคล',
    imageUrl: '/src/assets/images/app_business_office_1797753034678.jpg',
    imageAlt: 'ภาพประกอบแผนผังสำนักงานสมัยใหม่ที่เชื่อมโยงโต๊ะทำงานพนักงานกับห้องเซิร์ฟเวอร์ส่วนกลาง',
    caption: 'ภาพที่ 4 · การทำงานร่วมกันของพนักงานหลายแผนกผ่านโครงข่ายสำนักงาน',
  },
  {
    id: 'datacenter',
    index: '03',
    titleEn: 'Data Center',
    titleTh: 'ศูนย์ข้อมูลและผู้ให้บริการเซิร์ฟเวอร์',
    description: 'เป็นหัวใจหลักของระบบโฮสติ้งและคลาวด์ที่ให้บริการลูกค้าหลายรายบนโครงสร้างพื้นฐานเดียวกัน โดยแยกทรัพยากรและความปลอดภัยออกจากกันอย่างแม่นยำ',
    useCase: 'เว็บโฮสติ้ง เซิร์ฟเวอร์เสมือน และระบบประมวลผลข้อมูลขนาดใหญ่',
    imageUrl: '/src/assets/images/app_datacenter_servers_1797753032849.jpg',
    imageAlt: 'ภาพประกอบโถงศูนย์ข้อมูลที่มีตู้เซิร์ฟเวอร์เรียงตัวอย่างสมมาตร',
    caption: 'ภาพที่ 5 · สถาปัตยกรรมตู้เซิร์ฟเวอร์ในศูนย์ข้อมูลระดับองค์กร',
  },
  {
    id: 'healthcare',
    index: '04',
    titleEn: 'Healthcare',
    titleTh: 'โรงพยาบาลและสถานพยาบาล',
    description: 'เปิดให้แพทย์ พยาบาล และเจ้าหน้าที่ห้องปฏิบัติการเข้าถึงเวชระเบียนผู้ป่วยได้อย่างทันท่วงที ภายใต้สิทธิ์การเข้าถึงและการตรวจสอบที่เข้มงวด',
    useCase: 'ระบบเวชระเบียนอิเล็กทรอนิกส์ ผลตรวจทางห้องปฏิบัติการ และระบบนัดหมาย',
    imageUrl: '/src/assets/images/app_healthcare_hospital_1797753036027.jpg',
    imageAlt: 'ภาพประกอบบุคลากรทางการแพทย์ที่เข้าถึงฐานข้อมูลผู้ป่วยจากคลังเซิร์ฟเวอร์ที่ปลอดภัย',
    caption: 'ภาพที่ 6 · การคุ้มครองข้อมูลเวชระเบียนผ่านการควบคุมสิทธิ์รายบทบาท',
  },
];

export const HERO_IMAGE_URL = '/src/assets/images/hero_multiuser_server_1797753031156.jpg';
export const EXAMPLES_DIPTYCH_URL = '/src/assets/images/examples_unix_linux_plate_1797753032780.jpg';
