// src/pages/Mensajes.jsx
import { useState } from 'react';

// Datos iniciales simulados con consultas reales que llegarían a la fundación
const MENSAJES_INICIALES = [
  {
    id: '1',
    nombre: 'Alejandro Restrepo',
    correo: 'alejo.res92@gmail.com',
    telefono: '+57 312 456 7890',
    asunto: 'Cotización para presentación de Elenco en boda',
    mensaje: 'Hola, buenas tardes. Quisiera recibir información sobre las tarifas y disponibilidad del Elenco Mayor para una presentación de música tradicional de 45 minutos en un evento privado en Llanogrande el próximo mes. Muchas gracias.',
    fecha: 'Hoy, 11:24 AM',
    leido: false
  },
  {
    id: '2',
    nombre: 'Mariana Gómez',
    correo: 'mari.gomez@outlook.com',
    telefono: '+57 300 765 4321',
    asunto: 'Inscripción clases de Tiple para adulto mayor',
    mensaje: 'Buenas tardes, estoy interesada en matricular a mi papá en los talleres de Tiple y Canto. Me gustaría saber si tienen horarios los sábados por la mañana en la Sede Estadio y cuáles son los costos del ciclo instrumental activo.',
    fecha: 'Ayer, 4:15 PM',
    leido: true
  },
  {
    id: '3',
    nombre: 'Juan Camilo Pérez',
    correo: 'jcperez@empresas-aliadas.co',
    telefono: '+57 315 888 9911',
    asunto: 'Propuesta de Alianza Comercial / Patrocinio',
    mensaje: 'Estimados directores de Colombia Canta y Encanta. Escribo en representación de nuestro grupo empresarial. Nos gustaría agendar una reunión corta para evaluar un posible patrocinio cultural de cara a su próxima Gira USA 2026: Herencia.',
    fecha: '01 Jun, 9:00 AM',
    leido: true
  }
];

export default function Mensajes() {
  const [mensajes, setMensajes] = useState(MENSAJES_INICIALES);
  const [mensajeSeleccionado, setMensajeSeleccionado] = useState(MENSAJES_INICIALES[0]);
  const [filtro, setFiltro] = useState('Todos'); // 'Todos', 'No Leídos'

  // Marcar un mensaje como leído e intercambiar paneles
  const seleccionarMensaje = (msg) => {
    setMensajeSeleccionado(msg);
    if (!msg.leido) {
      setMensajes(mensajes.map(m => m.id === msg.id ? { ...m, leido: true } : m));
    }
  };

  // Eliminar un mensaje de la bandeja de entrada
  const handleEliminarMensaje = (id) => {
    if (window.confirm('¿Estás segura de que deseas eliminar este mensaje de la bandeja de entrada?')) {
      const nuevoListado = mensajes.filter(m => m.id !== id);
      setMensajes(nuevoListado);
      setMensajeSeleccionado(nuevoListado.length > 0 ? nuevoListado[0] : null);
    }
  };

  // Filtrar el listado según la píldora activa
  const mensajesFiltrados = mensajes.filter(m => {
    if (filtro === 'No Leídos') return !m.leido;
    return true;
  });

  return (
    <div className="admin-view">
      {/* CABECERA */}
      <div className="admin-view-header">
        <div>
          <span style={{ color: 'var(--amarillo)', fontSize: '11px', fontWeight: '800', letterSpacing: '0.15em', textTransform: 'uppercase' }}>
            CRM & Soporte
          </span>
          <h3 style={{ marginTop: '4px' }}>Bandeja de Contacto</h3>
        </div>
      </div>

      {/* FILTROS DE LECTURA DE BAJO IMPACTO */}
      <div style={{ display: 'flex', gap: '8px', marginBottom: '8px' }}>
        {['Todos', 'No Leídos'].map((opt) => (
          <button
            key={opt}
            onClick={() => setFiltro(opt)}
            style={{
              padding: '6px 14px',
              borderRadius: '100px',
              fontSize: '12px',
              fontWeight: '600',
              cursor: 'pointer',
              border: '1px solid var(--border-premium)',
              background: filtro === opt ? 'var(--gris-destacado)' : '#131622',
              color: filtro === opt ? '#000000' : 'var(--texto-s)',
              transition: 'all 0.15s ease'
            }}
          >
            {opt} {opt === 'No Leídos' && `(${mensajes.filter(m => !m.leido).length})`}
          </button>
        ))}
      </div>

      {/* DOBLE COLUMNA RESPONSIVE (Alineada 100% a la izquierda usando la clase del CSS) */}
      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1.5fr', gap: '24px', alignItems: 'start', width: '100%' }} className="form-grid-2">
        
        {/* COLUMNA IZQUIERDA: LISTADO DE REMITENTES */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '12px', maxHeight: '600px', overflowY: 'auto' }}>
          {mensajesFiltrados.map((msg) => (
            <div
              key={msg.id}
              onClick={() => seleccionarMensaje(msg)}
              style={{
                background: mensajeSeleccionado?.id === msg.id ? '#131622' : 'var(--bg-surface)',
                border: '1px solid',
                borderColor: mensajeSeleccionado?.id === msg.id ? 'var(--texto-s)' : 'var(--border-premium)',
                padding: '18px',
                borderRadius: '14px',
                cursor: 'pointer',
                transition: 'all 0.2s',
                position: 'relative'
              }}
            >
              {/* Punto de notificación de mensajes sin leer */}
              {!msg.leido && (
                <span style={{ position: 'absolute', top: '22px', right: '20px', width: '8px', height: '8px', background: 'var(--amarillo)', borderRadius: '50%' }} />
              )}
              
              <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '6px' }}>
                <span style={{ fontSize: '12px', color: 'var(--texto-s)', fontWeight: '500' }}>{msg.fecha}</span>
              </div>
              <h5 style={{ fontSize: '15px', fontWeight: '700', color: '#fff', marginBottom: '4px' }}>{msg.nombre}</h5>
              <p style={{ fontSize: '13px', fontWeight: '600', color: msg.leido ? 'var(--texto-s)' : '#fff', marginBottom: '6px', whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis', paddingRight: '20px' }}>
                {msg.asunto}
              </p>
              <p style={{ fontSize: '12px', color: 'var(--texto-s)', display: '-webkit-box', WebkitLineClamp: 2, WebkitBoxOrient: 'vertical', overflow: 'hidden', textOverflow: 'ellipsis', lineHeight: '1.4' }}>
                {msg.mensaje}
              </p>
            </div>
          ))}

          {mensajesFiltrados.length === 0 && (
            <div style={{ textAlign: 'center', padding: '40px', background: 'var(--bg-surface)', borderRadius: '14px', border: '1px solid var(--border-premium)', color: 'var(--texto-s)' }}>
              No tienes mensajes en esta bandeja de entrada.
            </div>
          )}
        </div>

        {/* COLUMNA DERECHA: PANEL DE LECTURA E INFORMACIÓN */}
        <div style={{ background: 'var(--bg-surface)', border: '1px solid var(--border-premium)', borderRadius: '16px', padding: '32px', minHeight: '450px', display: 'flex', flexDirection: 'column' }}>
          {mensajeSeleccionado ? (
            <div style={{ display: 'flex', flexDirection: 'column', height: '100%', flexGrow: 1 }}>
              
              {/* Cabecera Interna de Asunto */}
              <div style={{ borderBottom: '1px solid var(--border-premium)', paddingBottom: '20px', marginBottom: '24px' }}>
                <span style={{ fontSize: '11px', color: 'var(--amarillo)', fontWeight: '700', textTransform: 'uppercase', letterSpacing: '0.05em' }}>
                  Asunto Recibido
                </span>
                <h4 style={{ fontSize: '20px', fontWeight: '800', color: '#fff', marginTop: '4px', marginBottom: '16px', letterSpacing: '-0.01em' }}>
                  {mensajeSeleccionado.asunto}
                </h4>
                
                {/* Cuadro Clínico de Datos del Cliente */}
                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(180px, 1fr))', gap: '12px', background: '#07090e', padding: '14px 18px', borderRadius: '12px', border: '1px solid var(--border-premium)' }}>
                  <div>
                    <span style={{ display: 'block', fontSize: '10px', color: 'var(--texto-s)', textTransform: 'uppercase', fontWeight: '700' }}>Remitente</span>
                    <strong style={{ fontSize: '13px', color: '#fff' }}>{mensajeSeleccionado.nombre}</strong>
                  </div>
                  <div>
                    <span style={{ display: 'block', fontSize: '10px', color: 'var(--texto-s)', textTransform: 'uppercase', fontWeight: '700' }}>Email</span>
                    <a href={`mailto:${mensajeSeleccionado.correo}`} style={{ fontSize: '13px', color: 'var(--gris-destacado)', textDecoration: 'none', fontWeight: '600' }}>{mensajeSeleccionado.correo}</a>
                  </div>
                  <div>
                    <span style={{ display: 'block', fontSize: '10px', color: 'var(--texto-s)', textTransform: 'uppercase', fontWeight: '700' }}>Teléfono</span>
                    <strong style={{ fontSize: '13px', color: '#fff' }}>{mensajeSeleccionado.telefono}</strong>
                  </div>
                </div>
              </div>

              {/* Contenido Completo del Mensaje */}
              <div style={{ flexGrow: 1, marginBottom: '32px' }}>
                <span style={{ display: 'block', fontSize: '11px', color: 'var(--texto-s)', textTransform: 'uppercase', fontWeight: '700', marginBottom: '8px' }}>Mensaje:</span>
                <p style={{ color: '#fff', fontSize: '14px', lineHeight: '1.6', whiteSpace: 'pre-line', background: 'var(--bg-input)', padding: '20px', borderRadius: '12px', border: '1px solid var(--border-premium)' }}>
                  {mensajeSeleccionado.mensaje}
                </p>
              </div>

              {/* Acciones de Contacto */}
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', borderTop: '1px solid var(--border-premium)', paddingTop: '20px', marginTop: 'auto' }}>
                <button
                  onClick={() => handleEliminarMensaje(mensajeSeleccionado.id)}
                  className="admin-btn-action btn-delete"
                  style={{ padding: '10px 20px', borderRadius: '8px' }}
                >
                   Archivar Consulta
                </button>
                <a
                  href={`mailto:${mensajeSeleccionado.correo}?subject=RE: ${mensajeSeleccionado.asunto}`}
                  className="admin-btn-primary"
                  style={{ textDecoration: 'none', textAlign: 'center', display: 'inline-block' }}
                >
                  ✉️ Responder por Correo
                </a>
              </div>

            </div>
          ) : (
            <div style={{ display: 'grid', placeItems: 'center', height: '100%', flexGrow: 1, color: 'var(--texto-s)', textAlign: 'center' }}>
              <div>
                <span style={{ fontSize: '32px' }}>📬</span>
                <p style={{ marginTop: '12px', fontSize: '14px' }}>Selecciona un elemento de la lista izquierda para visualizar su mensaje completo.</p>
              </div>
            </div>
          )}
        </div>

      </div>
    </div>
  );
}