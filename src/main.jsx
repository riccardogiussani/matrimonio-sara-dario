import React from 'react'
import { createRoot } from 'react-dom/client'
import '@fontsource/manrope/latin-400.css'
import '@fontsource/manrope/latin-500.css'
import '@fontsource/manrope/latin-600.css'
import '@fontsource/cormorant-garamond/latin-400.css'
import '@fontsource/cormorant-garamond/latin-500.css'
import '@fontsource/cormorant-garamond/latin-400-italic.css'
import '@fontsource/great-vibes/latin-400.css'
import './styles.css'

createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <main className="hero" style={{ minHeight: '100svh', display: 'grid', alignItems: 'center' }}>
      <div className="hero-content">
        <p className="eyebrow hero-eyebrow" lang="en">Work in progress</p>
        <h1 className="couple">
          <span>Sara</span><span className="couple-amp">&amp;</span><span>Dario</span>
        </h1>
        <p className="hero-invitation">Presto troverete qui tutti i dettagli<br />del nostro matrimonio e potrete<br />confermare la vostra partecipazione.</p>
      </div>
    </main>
  </React.StrictMode>,
)
