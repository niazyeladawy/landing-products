import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import "@fontsource/work-sans/400.css";
import './index.css'
import "swiper/css";

import App from './App.tsx'

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <App />
  </StrictMode>,
)
