import { AnimatePresence, motion } from 'framer-motion'
import { useState } from 'react'
import { Link } from 'react-router-dom'
import { ArrowDown, ArrowUpRight, Check } from '@/assets/icons/veil'
import EditorialShell from '@/components/layout/editorial-shell'
import Seo from '@/components/seo'
import { ButtonGroup } from '@/components/ui/button-group'
import { ActionLink, MotionCard, MotionSegment } from '@/components/ui/animated-controls'
import Typography from '@/components/ui/typography'
import { arrive, detents, mechanism, press, timing } from '@/lib/landing-motion'
import { PRICING_PATH, TERM_OF_SERVICE_PATH } from '@/constants/routes'
import { PLANS, formatPrice, PERSONAL_FEATURES, PERSONAL_PLANS, SPACE_FEATURES, SPACE_PLANS } from '@/content/pricing'
import { ROUTE_META } from '@/content/route-meta'
import { APP_URL } from '@/content/site'
import { useLanguage } from '@/hooks/use-language'
import '@/styles/pricing.css'

type Plan = (typeof PLANS)[number]
type Features = typeof PERSONAL_FEATURES | typeof SPACE_FEATURES

type Interval = 'monthly' | 'yearly'

function PlanGroup({
  title,
  unit,
  plans,
  interval,
}: {
  title: string
  unit: string
  plans: readonly Plan[]
  interval: Interval
}) {
  const { language, t } = useLanguage()
  const billingPeriod = interval === 'monthly' ? t('/ เดือน', '/ month') : t('/ ปี', '/ year')

  return (
    <section className="plan-group">
      <header>
        <h2>{title}</h2>
        <p>{unit}</p>
      </header>
      <ul>
        {plans.map((plan) => (
          <li key={plan.name}>
            <h3>{plan.name}</h3>
            <p>{plan.description[language === 'th' ? 0 : 1]}</p>
            <div className="plan-cost">
              <AnimatePresence initial={false} mode="popLayout">
                <motion.strong
                  key={interval}
                  initial={{ clipPath: 'inset(0 100% 0 0)' }}
                  animate={{ clipPath: 'inset(0 0% 0 0)' }}
                  exit={{ opacity: 0, transition: { duration: 0 } }}
                  transition={{ duration: timing.overlay, ease: detents(6) }}
                >
                  ฿{formatPrice(plan[interval])}
                </motion.strong>
              </AnimatePresence>
              <span>{billingPeriod}</span>
            </div>
          </li>
        ))}
      </ul>
    </section>
  )
}

function FeatureTable({
  id,
  title,
  plans,
  features,
}: {
  id: string
  title: string
  plans: readonly Plan[]
  features: Features
}) {
  const { language, t } = useLanguage()
  const captionId = `${id}-caption`
  const column = language === 'th' ? 0 : 1

  return (
    <MotionCard
      className="feature-table"
      variant="outline"
      id={id}
      role="region"
      aria-labelledby={captionId}
      tabIndex={0}
    >
      <table>
        <caption id={captionId}>{title}</caption>
        <thead>
          <tr>
            <th scope="col">{t('ฟีเจอร์', 'Feature')}</th>
            {plans.map(({ name }) => (
              <th key={name} scope="col">
                {name}
              </th>
            ))}
          </tr>
        </thead>
        {features.map(({ heading, rows }) => (
          <tbody key={heading[0]}>
            <tr className="feature-category">
              <th scope="rowgroup" colSpan={plans.length + 1}>
                {heading[column]}
              </th>
            </tr>
            {rows.map(([label, ...values]) => (
              <tr key={label[0]}>
                <th scope="row">{label[column]}</th>
                {values.map((value, index) => {
                  const plan = plans[index].name
                  if (typeof value !== 'boolean') {
                    return <td key={plan}>{typeof value === 'string' ? value : value[column]}</td>
                  }
                  const label = value ? t('มี', 'Included') : t('ไม่มี', 'Not included')
                  return (
                    <td key={plan}>
                      <span role="img" aria-label={label}>
                        {value ? <Check size={16} aria-hidden="true" /> : '—'}
                      </span>
                    </td>
                  )
                })}
              </tr>
            ))}
          </tbody>
        ))}
      </table>
    </MotionCard>
  )
}

export default function Pricing() {
  const [interval, setInterval] = useState<Interval>('monthly')
  const { language, t } = useLanguage()
  const personal = t('แพ็กเกจส่วนตัว', 'Personal plans')
  const space = t('แพ็กเกจพื้นที่ทำงาน', 'Space plans')
  return (
    <EditorialShell>
      <Seo {...ROUTE_META[PRICING_PATH][language]} path={PRICING_PATH} />
      <main className="pricing-page" id="main-content" tabIndex={-1}>
        <motion.header className="pricing-intro" {...arrive}>
          <div>
            <Typography variant="h1">{t('แพ็กเกจและราคา', 'Plans and pricing')}</Typography>
            <p>
              {t(
                'ราคาเป็นเงินบาท (THB) ดูยอดชำระในแอปก่อนยืนยัน',
                'All prices are in Thai baht (THB). Review your total in Veil before paying.',
              )}
            </p>
          </div>
          <a href="#compare" className="text-link">
            {t('เปรียบเทียบฟีเจอร์', 'Compare features')} <ArrowDown size={16} />
          </a>
        </motion.header>
        <motion.div className="pricing-period" {...arrive}>
          <ButtonGroup className="w-fit" label={t('รอบการเรียกเก็บเงิน', 'Billing period')}>
            {(['monthly', 'yearly'] as const).map((period) => (
              <MotionSegment key={period} {...press} selected={interval === period} onClick={() => setInterval(period)}>
                {interval === period && (
                  <motion.span
                    aria-hidden="true"
                    className="billing-selection"
                    layoutId="billing"
                    transition={mechanism}
                  />
                )}
                {period === 'monthly' ? t('รายเดือน', 'Monthly') : t('รายปี', 'Yearly')}
              </MotionSegment>
            ))}
          </ButtonGroup>
        </motion.div>
        <div className="plan-groups">
          <PlanGroup
            title={personal}
            unit={t('ราคาต่อบัญชี', 'Priced per account')}
            plans={PERSONAL_PLANS}
            interval={interval}
          />
          <PlanGroup
            title={space}
            unit={t('ราคาต่อพื้นที่ทำงาน ใช้ร่วมกันได้ทั้งทีม', 'Priced per Space, shared by the team')}
            plans={SPACE_PLANS}
            interval={interval}
          />
        </div>
        <div className="pricing-billing">
          <p>
            {t('แพ็กเกจแบบชำระเงินต่ออายุอัตโนมัติจนกว่าจะยกเลิก', 'Paid plans renew automatically until canceled.')}
          </p>
          <Link className="text-link" to={`${TERM_OF_SERVICE_PATH}#section-14`}>
            {t('เงื่อนไขการยกเลิกและคืนเงิน', 'Cancellation and refunds')} <ArrowUpRight size={16} />
          </Link>
        </div>
        <section className="pricing-comparison" id="compare" aria-labelledby="compare-heading">
          <header>
            <h2 id="compare-heading">{t('เปรียบเทียบฟีเจอร์', 'Compare features')}</h2>
            <nav aria-label={t('ขอบเขตแพ็กเกจ', 'Plan comparisons')}>
              <a className="text-link" href="#compare-personal">
                {personal}
              </a>
              <a className="text-link" href="#compare-space">
                {space}
              </a>
            </nav>
          </header>
          <p className="comparison-scroll-hint">
            {t('เลื่อนตารางเพื่อดูทุกแพ็กเกจ', 'Scroll the tables to see all plans')}
          </p>
          <FeatureTable id="compare-personal" title={personal} plans={PERSONAL_PLANS} features={PERSONAL_FEATURES} />
          <FeatureTable id="compare-space" title={space} plans={SPACE_PLANS} features={SPACE_FEATURES} />
        </section>
        <ActionLink href={APP_URL}>
          {t('เปิด Veil', 'Open Veil')} <ArrowUpRight size={16} />
        </ActionLink>
      </main>
    </EditorialShell>
  )
}
