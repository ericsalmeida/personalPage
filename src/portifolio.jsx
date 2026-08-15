import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import AppPort from './AppPort.jsx'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <AppPort />
  </StrictMode>,
)
