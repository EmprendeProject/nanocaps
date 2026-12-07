import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import Mayorista from './Mayorista.tsx'

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <Mayorista />
  </StrictMode>,
)
