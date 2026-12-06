import { MotionConfig } from 'framer-motion'
import { BrowserRouter, Route, Routes } from 'react-router-dom'
import { BASE_PATH, CONTACT_PATH, PRIVACY_POLICY_PATH, TERM_OF_SERVICE_PATH } from './constants/routes'
import Contact from './pages/Contact'
import Home from './pages/Home'
import NotFound from './pages/NotFound'
import PrivacyPolicy from './pages/PrivacyPolicy'
import TermsOfService from './pages/TermsOfService'

function App() {
  return (
    <MotionConfig reducedMotion="user" transition={{ duration: 0.24, ease: [0.22, 1, 0.36, 1] }}>
      <BrowserRouter>
        <Routes>
          <Route path={BASE_PATH} element={<Home />} />
          <Route path={TERM_OF_SERVICE_PATH} element={<TermsOfService />} />
          <Route path={PRIVACY_POLICY_PATH} element={<PrivacyPolicy />} />
          <Route path={CONTACT_PATH} element={<Contact />} />
          <Route path="*" element={<NotFound />} />
        </Routes>
      </BrowserRouter>
    </MotionConfig>
  )
}

export default App
