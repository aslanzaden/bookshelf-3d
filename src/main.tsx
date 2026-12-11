import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import '@aslanzaden/ui-kit/style.css'
import './index.css'
import App from './App.tsx'
import { MotionGlobalConfig } from 'motion/react'

// Debug: open the page with ?static to jump every animation to its end state.
if (new URLSearchParams(location.search).has('static')) MotionGlobalConfig.skipAnimations = true

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <App />
  </StrictMode>,
)
