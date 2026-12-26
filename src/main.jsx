import React from 'react'
import ReactDOM from 'react-dom/client'
import App from './App'
import './styles/global.css'

// /Devi/ is a standalone page in public/Devi/; send /devi, /DEVI etc. there too
if (/^\/devi\/?$/i.test(window.location.pathname)) window.location.replace('/Devi/')

ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <App />
  </React.StrictMode>
)
