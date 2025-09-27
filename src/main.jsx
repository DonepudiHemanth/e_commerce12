import { createRoot } from 'react-dom/client'
import './index.css'
import { Website } from './App.jsx'
import { BrowserRouter } from 'react-router-dom'

createRoot(document.getElementById('root')).render(
  <BrowserRouter>
    <Website />
  </BrowserRouter>
)
