// src/layouts/AdminLayout.jsx
import { useState } from 'react';
import { Outlet, Link, useLocation } from 'react-router-dom';
import '../styles/admin.css';

// Recibimos onLogout como prop desde App.jsx
export default function AdminLayout({ onLogout }) {
  const location = useLocation();
  const [menuAbierto, setMenuAbierto] = useState(false);

  const menuItems = [
    { path: '/', label: ' Resumen General' },
    { path: '/eventos', label: ' Agenda de Eventos' },
    { path: '/noticias', label: ' Noticias / Blog' }, 
    { path: '/escuela', label: ' Escuela de Música' },
    { path: '/tienda', label: ' Tienda Promocional' }, 
    { path: '/carruseles', label: ' Carruseles y Fotos' }, 
    { path: '/mensajes', label: 'Bandeja de Contacto' }
  ];

  return (
    <div className="admin-container">
      <button className="menu-hamburguesa" onClick={() => setMenuAbierto(!menuAbierto)}>
        {menuAbierto ? '✕' : '☰'}
      </button>

      <aside className={`admin-sidebar ${menuAbierto ? 'visible' : ''}`}>
        <div className="admin-logo">
          <h3>Colombia <span>Canta</span></h3>
          <p>Panel de Control v2026</p>
        </div>
        
        <nav className="admin-nav">
          {menuItems.map((item) => (
            <Link
              key={item.path}
              to={item.path}
              className={location.pathname === item.path ? 'active' : ''}
              onClick={() => setMenuAbierto(false)}
            >
              {item.label}
            </Link>
          ))}
        </nav>

        {/* ◄ MODIFICADO: Ahora este botón ejecuta el cierre de sesión real de la app */}
        <button className="admin-logout" onClick={onLogout}>
           Cerrar Sesión
        </button>
      </aside>

      {menuAbierto && <div className="sidebar-overlay" onClick={() => setMenuAbierto(false)} />}

      <div className="admin-main">
        <header className="admin-header">
          <h2>Dashboard Administrative</h2>
          <div className="admin-user">Sesión: Natalie Feria</div>
        </header>
        
        <main className="admin-content">
          <Outlet />
        </main>
      </div>
    </div>
  );
}