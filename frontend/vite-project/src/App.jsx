import React, { useEffect, useState } from 'react'
import AppRoutes from './routes/appRoutes'
import './App.css'

const THEME_VARS = {
  light: {
    '--bg': '#f7f8fb',
    '--card-bg': '#ffffff',
    '--text': '#0f1724',
    '--muted': '#6b7280',
    '--accent': '#ff5a5f',
    '--accent-variant': '#ff8476',
    '--border': 'rgba(15,23,36,0.08)',
    '--shadow': '0 6px 18px rgba(15,23,36,0.08)',
    '--input-bg': '#fafafa'
  },
  dark: {
    '--bg': '#0b1220',
    '--card-bg': '#0f1724',
    '--text': '#e6eef8',
    '--muted': '#9aa6b2',
    '--accent': '#ff6b6b',
    '--accent-variant': '#ff8a80',
    '--border': 'rgba(255,255,255,0.06)',
    '--shadow': '0 8px 24px rgba(2,6,23,0.6)',
    '--input-bg': '#071126'
  }
}

function applyTheme(theme) {
  const vars = THEME_VARS[theme]
  if (!vars) return
  const root = document.documentElement
  Object.entries(vars).forEach(([k, v]) => root.style.setProperty(k, v))
}

function App() {
  const [theme, setTheme] = useState('light')

  useEffect(() => {
    const stored = localStorage.getItem('theme')
    let initial = stored
    if (!initial) {
      const prefersDark = window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches
      initial = prefersDark ? 'dark' : 'light'
    }

    setTheme(initial)

    if (initial === 'dark') {
      document.documentElement.classList.add('dark')
      document.documentElement.setAttribute('data-theme', 'dark')
    } else {
      document.documentElement.classList.remove('dark')
      document.documentElement.setAttribute('data-theme', 'light')
    }

    applyTheme(initial)
  }, [])

  const toggleTheme = () => {
    const next = theme === 'dark' ? 'light' : 'dark'

    if (next === 'dark') {
      document.documentElement.classList.add('dark')
      document.documentElement.setAttribute('data-theme', 'dark')
    } else {
      document.documentElement.classList.remove('dark')
      document.documentElement.setAttribute('data-theme', 'light')
    }

    applyTheme(next)
    setTheme(next)
    localStorage.setItem('theme', next)
  }

  return (
    <>
      <div style={{ position: 'fixed', right: 16, top: 12, zIndex: 60 }}>
        <button
          onClick={toggleTheme}
          aria-label="Toggle theme"
          className="btn"
          style={{ padding: '8px 10px', borderRadius: 8, border: '1px solid var(--border)', display: 'flex', alignItems: 'center', gap: 8, background: 'transparent' }}
        >
          {theme === 'dark' ? (
            <>
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden>
                <path d="M21 12.79A9 9 0 1111.21 3 7 7 0 0021 12.79z" fill="currentColor" />
              </svg>
              <span style={{ fontSize: 13 }}>Dark</span>
            </>
          ) : (
            <>
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden>
                <path d="M6.76 4.84l-1.8-1.79L3.17 5.84l1.79 1.8 1.8-2.8zM1 13h3v-2H1v2zm10 9h2v-3h-2v3zm7.03-2.03l1.79 1.8 1.79-1.79-1.8-1.8-1.78 1.79zM17 13a4 4 0 11-8 0 4 4 0 018 0zm2.24-8.76l1.8-1.8-1.79-1.8-1.8 1.8 1.79 1.8zM20 11v2h3v-2h-3zM4.24 19.77l1.79-1.79-1.79-1.8L2.45 18l1.79 1.77z" fill="currentColor" />
              </svg>
              <span style={{ fontSize: 13 }}>Light</span>
            </>
          )}
        </button>
      </div>
      <AppRoutes />
    </>
  )
}

export default App
