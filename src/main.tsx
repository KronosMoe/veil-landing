import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './global.css'
import './styles/landing.css'
import App from './App.tsx'
import { preloadVeilIcons } from '@/assets/icons/veil/boot'

preloadVeilIcons()

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <App />
  </StrictMode>,
)
