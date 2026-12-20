export interface SectionMeta {
  id: string;
  number: string;
  shortLabel: string;
  titleTh: string;
  theme: 'navy' | 'cream';
}

export const PRESENTATION_SECTIONS: SectionMeta[] = [
  { id: 'hero', number: '01', shortLabel: 'หน้าแรก', titleTh: 'หน้าเปิดการนำเสนอ', theme: 'cream' },
  { id: 'introduction', number: '02', shortLabel: 'บทนำ', titleTh: 'ความหมายและลักษณะ', theme: 'cream' },
  { id: 'how-it-works', number: '03', shortLabel: 'หลักการทำงาน', titleTh: 'หลักการทำงาน', theme: 'cream' },
  { id: 'user-management', number: '04', shortLabel: 'การจัดการสิทธิ์', titleTh: 'บัญชีและสิทธิ์ผู้ใช้', theme: 'cream' },
  { id: 'examples', number: '05', shortLabel: 'ตัวอย่าง', titleTh: 'ตัวอย่างระบบปฏิบัติการ', theme: 'cream' },
  { id: 'application', number: '06', shortLabel: 'การประยุกต์ใช้', titleTh: 'การใช้งานจริง', theme: 'cream' },
  { id: 'conclusion', number: '07', shortLabel: 'สรุป', titleTh: 'สรุป', theme: 'cream' },
];

export interface IntroFeature {
  key: string;
  index: string;
  titleEn: string;
  titleTh: string;
  shortLine: string;
}

export const INTRO_FEATURES: IntroFeature[] = [
  {
    key: 'accounts',
    index: '01',
    titleEn: 'Multiple Accounts',
    titleTh: 'รองรับผู้ใช้หลายบัญชี',
    shortLine: 'แยกพื้นที่งานและข้อมูลรายบุคคล',
  },
  {
    key: 'resources',
    index: '02',
    titleEn: 'Resource Sharing',
    titleTh: 'แบ่งปันทรัพยากรร่วมกัน',
    shortLine: 'ใช้ CPU · RAM · Disk ร่วมกันอย่างคุ้มค่า',
  },
  {
    key: 'multitasking',
    index: '03',
    titleEn: 'Multitasking',
    titleTh: 'ทำงานหลายโปรแกรมพร้อมกัน',
    shortLine: 'สลับงานไว ใช้งานพร้อมกันได้หลายคน',
  },
  {
    key: 'security',
    index: '04',
    titleEn: 'Security',
    titleTh: 'มีระบบรักษาความปลอดภัย',
    shortLine: 'ยืนยันตัวตนและคุมสิทธิ์การเข้าถึง',
  },
];

export interface WorkflowStep {
  id: number;
  stepCode: string;
  titleEn: string;
  titleTh: string;
  summary: string;
  exampleOutput: string;
}

export const WORKFLOW_STEPS: WorkflowStep[] = [
  {
    id: 1,
    stepCode: '01',
    titleEn: 'User Login',
    titleTh: 'ผู้ใช้เข้าสู่ระบบ',
    summary: 'กรอกชื่อบัญชีและรหัสผ่านเพื่อขอเข้าใช้งาน',
    exampleOutput: 'ssh student01@server',
  },
  {
    id: 2,
    stepCode: '02',
    titleEn: 'Authentication',
    titleTh: 'ตรวจสอบบัญชีและรหัสผ่าน',
    summary: 'ยืนยันตัวตนเทียบกับข้อมูลบัญชีในระบบ',
    exampleOutput: 'MATCHED · uid=1004 (student01)',
  },
  {
    id: 3,
    stepCode: '03',
    titleEn: 'Permission',
    titleTh: 'ตรวจสอบสิทธิ์การเข้าถึง',
    summary: 'เช็กสิทธิ์ Read · Write · Execute ของผู้ใช้',
    exampleOutput: 'CHECK · rwx (อนุญาต)',
  },
  {
    id: 4,
    stepCode: '04',
    titleEn: 'Resource Allocation',
    titleTh: 'จัดสรรทรัพยากร',
    summary: 'แบ่งเวลา CPU · RAM · พื้นที่เก็บข้อมูล',
    exampleOutput: 'QUOTA · จัดสรรทรัพยากรแยกส่วน',
  },
  {
    id: 5,
    stepCode: '05',
    titleEn: 'Execution',
    titleTh: 'ผู้ใช้สามารถทำงานได้',
    summary: 'รันโปรแกรมและจัดการไฟล์ได้อย่างปลอดภัย',
    exampleOutput: 'ACTIVE · พร้อมใช้งานร่วมกับผู้อื่น',
  },
];

export interface AccountAttribute {
  index: string;
  termEn: string;
  termTh: string;
  shortDesc: string;
  sampleValue: string;
}

export const ACCOUNT_ATTRIBUTES: AccountAttribute[] = [
  {
    index: '01',
    termEn: 'Username',
    termTh: 'ชื่อบัญชีผู้ใช้',
    shortDesc: 'ชื่อเฉพาะสำหรับระบุตัวตน',
    sampleValue: 'somchai',
  },
  {
    index: '02',
    termEn: 'Password',
    termTh: 'รหัสผ่าน',
    shortDesc: 'เข้ารหัสเพื่อยืนยันตัวตน',
    sampleValue: '••••••••',
  },
  {
    index: '03',
    termEn: 'User ID',
    termTh: 'หมายเลขประจำตัว',
    shortDesc: 'เลข UID ที่ระบบใช้อ้างอิง',
    sampleValue: 'UID 1001',
  },
  {
    index: '04',
    termEn: 'Group',
    termTh: 'กลุ่มผู้ใช้งาน',
    shortDesc: 'จัดกลุ่มเพื่อกำหนดสิทธิ์ร่วมกัน',
    sampleValue: 'GID 100',
  },
];

export interface PermissionItem {
  code: 'r' | 'w' | 'x';
  octal: number;
  titleEn: string;
  titleTh: string;
  shortDesc: string;
}

export const PERMISSION_ITEMS: PermissionItem[] = [
  {
    code: 'r',
    octal: 4,
    titleEn: 'Read (r)',
    titleTh: 'อ่านไฟล์',
    shortDesc: 'เปิดดูหรือคัดลอกข้อมูล',
  },
  {
    code: 'w',
    octal: 2,
    titleEn: 'Write (w)',
    titleTh: 'เขียนหรือแก้ไขไฟล์',
    shortDesc: 'แก้ไข เพิ่ม หรือลบไฟล์',
  },
  {
    code: 'x',
    octal: 1,
    titleEn: 'Execute (x)',
    titleTh: 'เรียกใช้โปรแกรม',
    shortDesc: 'สั่งรันไฟล์หรือเข้าโฟลเดอร์',
  },
];

export interface RoleComparisonRow {
  aspect: string;
  admin: string;
  normalUser: string;
}

export const ROLE_COMPARISON_ROWS: RoleComparisonRow[] = [
  {
    aspect: 'User ID (UID)',
    admin: 'UID 0 (สิทธิ์สูงสุด)',
    normalUser: 'UID 1000 ขึ้นไป',
  },
  {
    aspect: 'จัดการบัญชีผู้ใช้',
    admin: 'สร้าง / แก้ไข / ลบได้ทั้งหมด',
    normalUser: 'แก้ไขได้เฉพาะบัญชีตนเอง',
  },
  {
    aspect: 'เข้าถึงไฟล์ระบบ',
    admin: 'เข้าถึงได้ทุกไฟล์ (rwx)',
    normalUser: 'เฉพาะโฟลเดอร์ที่ได้รับสิทธิ์',
  },
  {
    aspect: 'ติดตั้งโปรแกรม / ตั้งค่า',
    admin: 'จัดการได้ทั้งระบบ',
    normalUser: 'ใช้งานเฉพาะที่อนุญาต',
  },
];

export interface OsExample {
  id: 'unix' | 'linux';
  name: string;
  originNote: string;
  highlights: string[];
  distributions?: string[];
}

export const OS_EXAMPLES: OsExample[] = [
  {
    id: 'unix',
    name: 'UNIX',
    originNote: 'Bell Labs · 1969',
    highlights: [
      'รองรับผู้ใช้งานหลายคน',
      'สามารถทำงานหลายโปรแกรมพร้อมกัน',
      'มีระบบจัดการบัญชีและสิทธิ์ไฟล์',
      'นิยมใช้ในระบบองค์กรและเซิร์ฟเวอร์',
    ],
  },
  {
    id: 'linux',
    name: 'LINUX',
    originNote: 'Open Source · 1991',
    highlights: [
      'เป็นระบบปฏิบัติการที่ใช้ Linux Kernel',
      'รองรับผู้ใช้งานหลายคน',
      'มีระบบจัดการสิทธิ์ไฟล์',
      'ตัวอย่าง: Ubuntu, Debian, Fedora',
    ],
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
    criteria: 'ลักษณะสิทธิ์',
    unix: 'เชิงพาณิชย์ (เฉพาะผู้ผลิต)',
    linux: 'โอเพนซอร์ส (Open Source)',
  },
  {
    criteria: 'แกนระบบ (Kernel)',
    unix: 'Solaris, AIX ฯลฯ',
    linux: 'Linux Kernel',
  },
  {
    criteria: 'การจัดการสิทธิ์',
    unix: 'UID / GID · rwx',
    linux: 'UID / GID · rwx',
  },
  {
    criteria: 'การใช้งานหลัก',
    unix: 'เมนเฟรม ธนาคาร องค์กรใหญ่',
    linux: 'เว็บ คลาวด์ ศูนย์ข้อมูล การศึกษา',
  },
];

export interface ApplicationDomain {
  id: string;
  index: string;
  titleEn: string;
  titleTh: string;
  shortLine: string;
  imageUrl: string;
  imageAlt: string;
}

export const APPLICATION_DOMAINS: ApplicationDomain[] = [
  {
    id: 'education',
    index: '01',
    titleEn: 'Education',
    titleTh: 'สถานศึกษาและมหาวิทยาลัย',
    shortLine: 'ห้องแล็บและบัญชีนักศึกษาเชื่อมเซิร์ฟเวอร์กลาง',
    imageUrl: '/src/assets/images/app_education_campus_1797753035365.jpg',
    imageAlt: 'ภาพประกอบห้องปฏิบัติการคอมพิวเตอร์และห้องสมุดมหาวิทยาลัยที่เชื่อมต่อกับเซิร์ฟเวอร์กลาง',
  },
  {
    id: 'business',
    index: '02',
    titleEn: 'Business',
    titleTh: 'บริษัทและสำนักงาน',
    shortLine: 'แชร์ไฟล์และฐานข้อมูล แยกสิทธิ์ตามแผนก',
    imageUrl: '/src/assets/images/app_business_office_1797753034678.jpg',
    imageAlt: 'ภาพประกอบแผนผังสำนักงานสมัยใหม่ที่เชื่อมโยงโต๊ะทำงานพนักงานกับห้องเซิร์ฟเวอร์ส่วนกลาง',
  },
  {
    id: 'datacenter',
    index: '03',
    titleEn: 'Data Center',
    titleTh: 'ศูนย์ข้อมูลและผู้ให้บริการเซิร์ฟเวอร์',
    shortLine: 'โฮสติ้งและคลาวด์ที่แยกพื้นที่ลูกค้าแต่ละราย',
    imageUrl: '/src/assets/images/app_datacenter_servers_1797753032849.jpg',
    imageAlt: 'ภาพประกอบโถงศูนย์ข้อมูลที่มีตู้เซิร์ฟเวอร์เรียงตัวอย่างสมมาตร',
  },
  {
    id: 'healthcare',
    index: '04',
    titleEn: 'Healthcare',
    titleTh: 'โรงพยาบาลและสถานพยาบาล',
    shortLine: 'เข้าถึงเวชระเบียนปลอดภัยตามบทบาทแพทย์–พยาบาล',
    imageUrl: '/src/assets/images/app_healthcare_hospital_1797753036027.jpg',
    imageAlt: 'ภาพประกอบบุคลากรทางการแพทย์ที่เข้าถึงฐานข้อมูลผู้ป่วยจากคลังเซิร์ฟเวอร์ที่ปลอดภัย',
  },
];

export const HERO_IMAGE_URL = '/src/assets/images/hero_multiuser_server_1797753031156.jpg';
export const EXAMPLES_DIPTYCH_URL = '/src/assets/images/examples_unix_linux_plate_1797753032780.jpg';
