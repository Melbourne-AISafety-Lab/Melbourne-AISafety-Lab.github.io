import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import News from './News'

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <News />
  </StrictMode>,
)
