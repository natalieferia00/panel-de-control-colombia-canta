// src/pages/Login.jsx
import { useState } from 'react';

export default function Login({ onLoginSimulado }) {
  const [correo, setCorreo] = useState('');
  const [password, setPassword] = useState('');

  const handleEntrar = (e) => {
    e.preventDefault();
    // Simulación de autenticación exitosa local
    if (correo && password) {
      onLoginSimulado();
    }
  };

  return (
    <div style={{ width: '100vw', height: '100vh', display: 'grid', placeItems: 'center', backgroundColor: '#000000', padding: '24px' }}>
      <div style={{ background: '#0b0d13', border: '1px solid #1c2030', padding: '40px', borderRadius: '24px', width: '100%', maxWidth: '420px', boxShadow: '0 20px 40px rgba(0,0,0,0.5)' }}>
        
        <div style={{ textAlign: 'center', marginBottom: '32px' }}>
          <h3 style={{ fontSize: '24px', fontWeight: '800', color: '#fff', letterSpacing: '-0.02em' }}>
            Colombia <span style={{ color: '#e2e8f0' }}>Canta</span>
          </h3>
          <p style={{ color: '#64748b', fontSize: '12px', textTransform: 'uppercase', letterSpacing: '0.1em', marginTop: '6px', fontWeight: '700' }}>
            Panel de Control v2026
          </p>
        </div>

        <form onSubmit={handleEntrar} style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
            <label style={{ fontSize: '11px', fontWeight: '700', color: '#64748b', textTransform: 'uppercase', letterSpacing: '0.05em' }}>
              Correo Electrónico
            </label>
            <input 
              type="email" 
              value={correo}
              onChange={(e) => setCorreo(e.target.value)}
              placeholder="natalie.feria@colombiacanta.org"
              style={{ background: '#131622', border: '1px solid #1c2030', padding: '14px 16px', borderRadius: '12px', color: '#fff', fontSize: '14px', outline: 'none' }}
              required
            />
          </div>

          <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
            <label style={{ fontSize: '11px', fontWeight: '700', color: '#64748b', textTransform: 'uppercase', letterSpacing: '0.05em' }}>
              Contraseña de Acceso
            </label>
            <input 
              type="password" 
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="••••••••••••"
              style={{ background: '#131622', border: '1px solid #1c2030', padding: '14px 16px', borderRadius: '12px', color: '#fff', fontSize: '14px', outline: 'none' }}
              required
            />
          </div>

          <button 
            type="submit" 
            style={{ background: '#e2e8f0', color: '#000000', border: 'none', padding: '14px', borderRadius: '12px', fontWeight: '700', fontSize: '14px', textTransform: 'uppercase', letterSpacing: '0.05em', cursor: 'pointer', marginTop: '10px', transition: 'opacity 0.2s' }}
          >
            Iniciar Sesión
          </button>
        </form>

        <p style={{ color: '#64748b', fontSize: '12px', textAlign: 'center', marginTop: '24px' }}>
          Acceso restringido únicamente para personal administrativo.
        </p>
      </div>
    </div>
  );
}