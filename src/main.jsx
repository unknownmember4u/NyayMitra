import { createElement, StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'

const root = createRoot(document.getElementById('root'))
const entry = window.location.pathname === '/phone-mockups'
  ? import('./pages/PhoneMockups.jsx')
  : import('./App.jsx')

entry.then(({ default: Page }) => {
  root.render(createElement(StrictMode, null, createElement(Page)))
})
