import { lazy, Suspense, useCallback, useEffect, useState } from 'react'
import { MotionConfig } from 'framer-motion'
import { stateTransition } from './lib/app/motion'
import { BrowserRouter, Navigate, Route, Routes, useLocation } from 'react-router-dom'
import { BASE_PATH, CONTACT_PATH, PRICING_PATH, PRIVACY_POLICY_PATH, TERM_OF_SERVICE_PATH } from './constants/routes'
import SiteHeader from './components/layout/site-header'
import { type Language, LanguageContext, readLanguage, saveLanguage } from './hooks/use-language'
import Contact from './pages/Contact'
import Home from './pages/Home'
import NotFound from './pages/NotFound'
import Pricing from './pages/Pricing'

const Releases = lazy(() => import('./pages/Releases'))
const PrivacyPolicy = lazy(() => import('./pages/PrivacyPolicy'))
const TermsOfService = lazy(() => import('./pages/TermsOfService'))

function PreviousEnglishUrl() {
  const { pathname, search, hash } = useLocation()
  const canonicalPath = '/' + pathname.slice('/en'.length).replace(/^\/+/, '')
  return <Navigate to={{ pathname: canonicalPath, search, hash }} replace />
}

function App() {
  const [language, setLanguageState] = useState(readLanguage)

  // Persist only an explicit choice, so an unset visitor keeps following the browser.
  const setLanguage = useCallback((next: Language) => {
    setLanguageState(next)
    saveLanguage(next)
  }, [])

  useEffect(() => {
    document.documentElement.lang = language
  }, [language])

  return (
    <LanguageContext.Provider value={{ language, setLanguage }}>
      <MotionConfig reducedMotion="user" transition={stateTransition}>
        <BrowserRouter>
          <div className="editorial-site" id="top">
            <SiteHeader />
            <Suspense fallback={null}>
              <Routes>
                <Route path={BASE_PATH} element={<Home />} />
                <Route path="/blog/releases/:version?" element={<Releases />} />
                <Route path={PRICING_PATH} element={<Pricing />} />
                <Route path={CONTACT_PATH} element={<Contact />} />
                <Route path={TERM_OF_SERVICE_PATH} element={<TermsOfService />} />
                <Route path={PRIVACY_POLICY_PATH} element={<PrivacyPolicy />} />
                <Route caseSensitive path="/en/*" element={<PreviousEnglishUrl />} />
                <Route path="*" element={<NotFound />} />
              </Routes>
            </Suspense>
          </div>
        </BrowserRouter>
      </MotionConfig>
    </LanguageContext.Provider>
  )
}

export default App
