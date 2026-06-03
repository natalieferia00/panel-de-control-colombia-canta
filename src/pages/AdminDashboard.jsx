// src/pages/Dashboard.jsx

export default function Dashboard() {
  return (
    <div className="admin-view">
      {/* Cabecera de la sección */}
      <div className="admin-view-header">
        <div>
          <h3>Resumen del Sitio</h3>
          <p style={{ color: 'var(--texto-secundario)', marginTop: '4px' }}>
            Estado actual de la plataforma Colombia Canta y Encanta (2026).
          </p>
        </div>
      </div>
      
      {/* Grilla de Tarjetas de Métricas */}
      <div className="admin-stats-grid">
        
        {/* Tarjeta 1: Eventos */}
        <div className="admin-stat-card">
          <h4>Próximos Eventos</h4>
          <span className="stat-value">4 activos</span>
          <p style={{ fontSize: '12px', color: 'var(--texto-secundario)', marginTop: '8px' }}>
            Próxima fecha: Gira USA
          </p>
        </div>

        {/* Tarjeta 2: Noticias */}
        <div className="admin-stat-card">
          <h4>Noticias Publicadas</h4>
          <span className="stat-value">12 entradas</span>
          <p style={{ fontSize: '12px', color: 'var(--texto-secundario)', marginTop: '8px' }}>
            Última: Actualización de agenda
          </p>
        </div>

        {/* Tarjeta 3: Escuela */}
        <div className="admin-stat-card">
          <h4>Cursos Activos</h4>
          <span className="stat-value">5 programas</span>
          <p style={{ fontSize: '12px', color: 'var(--texto-secundario)', marginTop: '8px' }}>
            Tiple, Canto, Guitarra y más
          </p>
        </div>

        {/* Tarjeta 4: Contacto */}
        <div className="admin-stat-card">
          <h4>Mensajes Pendientes</h4>
          <span className="stat-value" style={{ color: 'var(--coral)' }}>3 nuevos</span>
          <p style={{ fontSize: '12px', color: 'var(--texto-secundario)', marginTop: '8px' }}>
            Por responder en el formulario
          </p>
        </div>

      </div>

      {/* Sección inferior para actividad reciente (Opcional para expandir luego) */}
      <div className="admin-table-container" style={{ marginTop: '40px', padding: '24px' }}>
        <h4 style={{ marginBottom: '12px', fontFamily: 'var(--font-titulo)' }}>Actividad Reciente</h4>
        <p style={{ fontSize: '14px', color: 'var(--texto-secundario)' }}>
          El panel está listo para conectarse con la base de datos o API externa de la página principal.
        </p>
      </div>
    </div>
  );
}