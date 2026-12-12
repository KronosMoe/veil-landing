// Public reference prices from veil/docs/PRICING-PLANS.md. Checkout reads the live catalog.
export const PLANS = [
  {
    name: 'Veil Free',
    scope: 'personal',
    monthly: 0,
    yearly: 0,
    description: [
      'แชทและโทรส่วนตัว พร้อมพื้นที่ไฟล์แนบ 1 GB',
      'Private chat and calls with 1 GB of attachment storage',
    ],
  },
  {
    name: 'Veil Plus',
    scope: 'personal',
    monthly: 99,
    yearly: 990,
    description: [
      'พื้นที่ไฟล์แนบ 20 GB วิดีโอ 1080p และเครื่องมือจัดการงานส่วนตัวเพิ่ม',
      '20 GB of attachment storage, 1080p video and more personal task tools',
    ],
  },
  {
    name: 'Space Free',
    scope: 'space',
    monthly: 0,
    yearly: 0,
    description: [
      'ช่องแชท ไวท์บอร์ด กระดานงาน และประชุมได้สูงสุด 15 คน',
      'Channels, whiteboards, task boards and meetings for up to 15 people',
    ],
  },
  {
    name: 'Space Team',
    scope: 'space',
    monthly: 249,
    yearly: 2490,
    description: [
      'พื้นที่ไฟล์แนบร่วม 40 GB ประชุมได้สูงสุด 30 คน และบันทึกประวัติการประชุมได้',
      '40 GB of shared attachment storage, meetings for up to 30 and saved meeting history',
    ],
  },
  {
    name: 'Space Business',
    scope: 'space',
    monthly: 599,
    yearly: 5990,
    description: [
      'พื้นที่ไฟล์แนบร่วม 120 GB ประชุมได้สูงสุด 50 คน และกำหนดนโยบายความปลอดภัยกับการเก็บข้อมูลได้',
      '120 GB of shared attachment storage, meetings for up to 50 and configurable security and retention policies',
    ],
  },
] as const

export const formatPrice = new Intl.NumberFormat('th-TH').format

// Keep the public comparison aligned with the standard entitlements in veil/docs/PRICING-PLANS.md.
type Localized = readonly [th: string, en: string]
type Value = Localized | string | boolean
type Row<Values extends readonly Value[]> = readonly [label: Localized, ...values: Values]
type Group<Values extends readonly Value[]> = {
  heading: Localized
  rows: readonly Row<Values>[]
}

const unlimited = ['ไม่จำกัด', 'Unlimited'] as const

export const PERSONAL_FEATURES: readonly Group<[Value, Value]>[] = [
  {
    heading: ['แชทและไฟล์', 'Chat and files'],
    rows: [
      [['แชทส่วนตัวแบบเข้ารหัสจากต้นทางถึงปลายทาง', 'End-to-end encrypted private chat'], true, true],
      [['ดาวน์โหลดข้อมูลส่วนบุคคล', 'Personal data download'], true, true],
      [['พื้นที่เก็บไฟล์แนบ', 'Attachment storage'], '1 GB', '20 GB'],
      [['ขนาดไฟล์สูงสุด', 'Maximum file size'], '25 MB', '250 MB'],
    ],
  },
  {
    heading: ['การโทรและแชร์หน้าจอ', 'Calls and screen sharing'],
    rows: [
      [['การโทรด้วยเสียงและวิดีโอ', 'Private voice and video calls'], true, true],
      [['ความละเอียดกล้อง', 'Camera resolution'], '720p', '1080p'],
      [['คุณภาพการแชร์หน้าจอ', 'Screen sharing'], '720p · 30 fps', '1080p · 60 fps'],
      [['พื้นหลังการประชุมที่กำหนดเอง', 'Custom meeting backgrounds'], false, true],
    ],
  },
  {
    heading: ['งานส่วนตัวและการปรับแต่ง', 'Tasks and personalization'],
    rows: [
      [['งานที่ทำซ้ำและเทมเพลตงานส่วนตัว', 'Recurring personal tasks and templates'], false, true],
      [['รูปโปรไฟล์เคลื่อนไหว', 'Animated avatars'], false, true],
      [['ธีมเพิ่มเติมและการปรับธีม', 'Extra themes and theme editor'], false, true],
      [['เสียงเรียกเข้าและป้าย Veil Plus', 'Custom ringtone and Veil Plus badge'], false, true],
    ],
  },
]

export const SPACE_FEATURES: readonly Group<[Value, Value, Value]>[] = [
  {
    heading: ['สมาชิกและการเชื่อมต่อ', 'Members and integrations'],
    rows: [
      [
        ['สมาชิก ช่อง บทบาท และประวัติข้อความ', 'Members, channels, roles and message history'],
        unlimited,
        unlimited,
        unlimited,
      ],
      [['อิโมจิที่กำหนดเอง', 'Custom emoji slots'], '20', '50', '100'],
      [['พื้นที่ทำงานที่เชื่อมต่อได้', 'Connected Spaces'], '2', '10', '30'],
      [['แอปที่เชื่อมต่อได้', 'Active integrations'], '3', '15', '50'],
      [['เว็บฮุกขาเข้า', 'Incoming webhooks'], '3', '20', '100'],
      [
        ['การจัดการแอปและช่องข้ามพื้นที่ทำงานขั้นสูง', 'Advanced integration and Cross-Space controls'],
        false,
        true,
        true,
      ],
      [['บันทึกกิจกรรมของแอป', 'Integration activity logs'], false, true, true],
    ],
  },
  {
    heading: ['พื้นที่จัดเก็บและการประชุม', 'Storage and meetings'],
    rows: [
      [['พื้นที่เก็บไฟล์แนบ', 'Attachment storage'], ['ตามบัญชีผู้ส่ง', 'Per uploader'], '40 GB', '120 GB'],
      [['ขนาดไฟล์สูงสุด', 'Maximum file size'], '25 MB', '250 MB', '500 MB'],
      [
        ['ระยะเก็บไฟล์แนบนับจากวันที่อัปโหลด', 'Attachment retention from upload'],
        ['6 เดือน', '6 months'],
        ['12 เดือน', '12 months'],
        unlimited,
      ],
      [['ผู้เข้าร่วมต่อการประชุม', 'Participants per meeting'], '15', '30', '50'],
      [['จำนวนการประชุมพร้อมกัน', 'Concurrent meetings'], '2', '5', '10'],
      [['ความละเอียดกล้อง', 'Camera resolution'], '720p', '1080p', '1080p'],
      [['คุณภาพการแชร์หน้าจอ', 'Screen sharing'], '720p · 30 fps', '1080p · 30 fps', '1080p · 60 fps'],
      [['พื้นหลังที่กำหนดเองและห้องรอ', 'Custom backgrounds and waiting room'], false, true, true],
      [['ประวัติการประชุม โพล ถามตอบ และบันทึก', 'Meeting history, polls, Q&A and notes'], false, true, true],
    ],
  },
  {
    heading: ['งานและความปลอดภัย', 'Work and security'],
    rows: [
      [
        ['งานที่ทำซ้ำ สถานะ เทมเพลต และลำดับงาน', 'Recurring tasks, statuses, templates and dependencies'],
        false,
        true,
        true,
      ],
      [
        ['เทมเพลตไวท์บอร์ดและบล็อก และการตั้งเวลาโพสต์', 'Whiteboard and blog templates, and scheduled posts'],
        false,
        true,
        true,
      ],
      [['รายงานโครงการและสถิติผู้อ่านบล็อก', 'Project reports and blog read analytics'], false, false, true],
      [['สถิติพื้นที่ทำงานและนโยบายคำเชิญ', 'Space insights and invitation policies'], false, true, true],
      [['การส่งออกรายการตรวจสอบเป็น CSV', 'Audit log CSV export'], false, true, true],
      [
        ['ระยะเก็บบันทึกการตรวจสอบ', 'Audit log retention'],
        ['30 วัน', '30 days'],
        ['180 วัน', '180 days'],
        ['365 วัน', '365 days'],
      ],
      [['รายงานพื้นที่ทำงานตามกำหนดเวลา', 'Scheduled Space reports'], false, false, true],
      [['การบังคับใช้ 2FA และนโยบายเก็บข้อมูล', 'Enforced 2FA and custom data retention'], false, false, true],
    ],
  },
]

export const PERSONAL_PLANS = PLANS.filter((plan) => plan.scope === 'personal')
export const SPACE_PLANS = PLANS.filter((plan) => plan.scope === 'space')
