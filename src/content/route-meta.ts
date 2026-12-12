import { BASE_PATH, CONTACT_PATH, PRICING_PATH, PRIVACY_POLICY_PATH, TERM_OF_SERVICE_PATH } from '../constants/routes'

export const ROUTE_META = {
  [BASE_PATH]: {
    th: {
      title: 'Veil — คุยงานและลงมือทำในพื้นที่ทำงานเดียวกัน',
      description: 'รวมแชท ประชุม ไวท์บอร์ด ไฟล์ และงานของทีมในพื้นที่ทำงาน Veil ใช้งานผ่านเบราว์เซอร์หรือแอปเดสก์ท็อป',
    },
    en: {
      title: 'Veil — Keep the work with the conversation',
      description:
        'Chat, meet, sketch and track tasks together in a Veil Space. Keep decisions, files and people together as the work moves forward.',
    },
  },
  [PRICING_PATH]: {
    th: {
      title: 'แพ็กเกจและราคา — Veil',
      description: 'ดูราคาเป็นเงินบาทและเปรียบเทียบฟีเจอร์ของแพ็กเกจส่วนตัวและแพ็กเกจพื้นที่ทำงานของ Veil',
    },
    en: {
      title: 'Plans and pricing — Veil',
      description: 'Compare personal and Space plans, features, and monthly and annual prices in Thai baht (THB).',
    },
  },
  [PRIVACY_POLICY_PATH]: {
    th: {
      title: 'ประกาศความเป็นส่วนตัว — Veil',
      description: 'วิธีที่ Veil เก็บ ใช้ และเปิดเผยข้อมูลส่วนบุคคล รวมถึงข้อมูลการชำระเงินและสิทธิของคุณตาม PDPA',
    },
    en: {
      title: 'Privacy Notice — Veil',
      description:
        'How Veil handles personal and billing data, how long it keeps records, and how you can exercise your rights under Thailand’s PDPA.',
    },
  },
  [TERM_OF_SERVICE_PATH]: {
    th: {
      title: 'ข้อกำหนดการให้บริการ — Veil',
      description: 'ข้อกำหนดของ Veil ตามกฎหมายไทย รวมราคาแพ็กเกจ การต่ออายุ การยกเลิก และนโยบายคืนเงิน',
    },
    en: {
      title: 'Terms of Service — Veil',
      description:
        'Veil’s terms under Thai law, including plan prices, renewals, subscription cancellation and refunds.',
    },
  },
  [CONTACT_PATH]: {
    th: {
      title: 'ติดต่อ Veil',
      description: 'ติดต่อทีม Veil เรื่องบัญชี การใช้งาน การชำระเงิน หรือข้อมูลส่วนบุคคลที่ support@veil.in.th',
    },
    en: {
      title: 'Contact Veil',
      description:
        'Write to support@veil.in.th for help with your account, a problem in Veil, billing or personal data.',
    },
  },
} as const
