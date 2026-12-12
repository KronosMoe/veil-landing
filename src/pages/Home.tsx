import { Navigate, useLocation } from 'react-router-dom'
import { PRICING_PATH } from '@/constants/routes'
import Seo from '@/components/seo'
import VeilLanding from '@/components/landing/veil-landing'
import { useLanguage } from '@/hooks/use-language'
import { ROUTE_META } from '@/content/route-meta'

export default function Home() {
  const { hash, search } = useLocation()
  const { language } = useLanguage()
  const meta = ROUTE_META['/'][language]
  if (hash === '#pricing') return <Navigate replace to={{ pathname: PRICING_PATH, search }} />
  return (
    <>
      <Seo {...meta} path="/" />
      <VeilLanding />
    </>
  )
}
