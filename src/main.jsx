import { StrictMode } from 'react'
import { createRoot, hydrateRoot } from 'react-dom/client'
import './index.css'
import './styles/components.css'
import './styles/hero.css'
import './styles/models.css'
import './styles/projects.css'
import './styles/timeline.css'
import App from './App'

const root = document.getElementById('root')
const app = (
  <StrictMode>
    <App />
  </StrictMode>
)

// Hasil `npm run build` sudah berisi HTML (lihat scripts/prerender.js), jadi
// React tinggal "menghidupkannya". Saat `npm run dev`, React merender dari nol.
if (root.firstElementChild) hydrateRoot(root, app)
else createRoot(root).render(app)
