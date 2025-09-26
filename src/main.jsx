import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'
import CompleteForm from './components/CVForm.jsx'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <CompleteForm />
  </StrictMode>,
)
