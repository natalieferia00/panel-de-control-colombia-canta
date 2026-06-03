// src/main.jsx
import React from 'react'
import ReactDOM from 'react-dom/client'
import { BrowserRouter } from 'react-router-dom' // <── ¡Añade esta importación!
import App from './App.jsx'
import './index.css' // O tus estilos globales por defecto de Vite

ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <BrowserRouter> {/* <── Envuelve tu App aquí */}
      <App />
    </BrowserRouter>
  </React.StrictMode>,
)