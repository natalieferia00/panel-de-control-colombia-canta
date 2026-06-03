// src/pages/Eventos.jsx
import { useState } from 'react';

// Datos iniciales de la agenda cultural basados en tu web pública
const EVENTOS_INICIALES = [
  { id: '1', titulo: 'Bambucos en Disney Spring', ciudad: 'Orlando, USA', fecha: 'MAY 15', tipo: 'Giras' },
  { id: '2', titulo: 'Gira USA 2026: Herencia', ciudad: 'Miami, Florida', fecha: 'JUN 20', tipo: 'Giras' },
  { id: '3', titulo: 'Festival de Tradiciones', ciudad: 'Medellín, Colombia', fecha: 'AGO 05', tipo: 'Conciertos' }
];

export default function Eventos() {
  const [eventos, setEventos] = useState(EVENTOS_INICIALES);
  const [showModal, setShowModal] = useState(false);
  const [editingId, setEditingId] = useState(null);

  // Filtro activo para simular las píldoras de la web ("Todos", "Giras", "Conciertos")
  const [filtroActivo, setFiltroActivo] = useState('Todos');

  // Estado del formulario de creación/edición
  const [formData, setFormData] = useState({
    titulo: '',
    ciudad: '',
    fecha: '',
    tipo: 'Giras'
  });

  // Abrir modal para agendar un evento nuevo
  const handleCreateOpen = () => {
    setEditingId(null);
    setFormData({ titulo: '', ciudad: '', fecha: '', tipo: 'Giras' });
    setShowModal(true);
  };

  // Abrir modal cargado con datos para editar
  const handleEditOpen = (evento) => {
    setEditingId(evento.id);
    setFormData({
      titulo: evento.titulo,
      ciudad: evento.ciudad,
      fecha: evento.fecha,
      tipo: evento.tipo
    });
    setShowModal(true);
  };

  // Procesar el envío del formulario (Guardar o Actualizar)
  const handleSubmit = (e) => {
    e.preventDefault();

    if (editingId) {
      // Modificar evento existente
      setEventos(eventos.map(ev => ev.id === editingId ? { ...ev, ...formData } : ev));
    } else {
      // Agendar evento nuevo
      const nuevoEvento = {
        id: String(Date.now()),
        ...formData
      };
      setEventos([...eventos, nuevoEvento]);
    }
    setShowModal(false);
  };

  // Eliminar un evento de la agenda
  const handleDelete = (id) => {
    if (window.confirm('¿Estás seguro de que deseas eliminar este evento de la programación?')) {
      setEventos(eventos.filter(ev => ev.id !== id));
    }
  };

  // Filtrar el array de eventos según la píldora seleccionada
  const eventosFiltrados = eventos.filter(ev => {
    if (filtroActivo === 'Todos') return true;
    return ev.tipo === filtroActivo;
  });

  return (
    <div className="admin-view">
      {/* CABECERA DEL MÓDULO */}
      <div className="admin-view-header">
        <div>
          <span style={{ color: 'var(--amarillo)', fontSize: '11px', fontWeight: '800', letterSpacing: '0.15em', textTransform: 'uppercase' }}>
            Agenda Cultural
          </span>
          <h3 style={{ marginTop: '4px' }}>Programación de Eventos</h3>
        </div>
        <button className="admin-btn-primary" onClick={handleCreateOpen}>
          + Agendar Evento
        </button>
      </div>

      {/* PÍLDORAS DE FILTRADO (Estilo barra de navegación minimalista) */}
      <div style={{ display: 'flex', gap: '10px', marginBottom: '28px' }}>
        {['Todos', 'Giras', 'Conciertos'].map((categoria) => (
          <button
            key={categoria}
            onClick={() => setFiltroActivo(categoria)}
            style={{
              padding: '8px 20px',
              borderRadius: '100px',
              fontSize: '13px',
              fontWeight: '600',
              cursor: 'pointer',
              border: '1px solid var(--border-premium)',
              background: filtroActivo === categoria ? 'var(--gris-destacado)' : '#131622',
              color: filtroActivo === categoria ? '#000000' : 'var(--texto-s)',
              transition: 'all 0.2s ease'
            }}
          >
            {categoria}
          </button>
        ))}
      </div>

      {/* TABLA DE CONTROL DE LA AGENDA */}
      <div className="admin-table-container">
        <div className="admin-table-header-tools">
          <h4>Próximas Presentaciones ({eventosFiltrados.length})</h4>
        </div>
        <table className="admin-table">
          <thead>
            <tr>
              <th>Fecha descriptiva</th>
              <th>Título del Evento</th>
              <th>Ubicación / Sede</th>
              <th>Categoría</th>
              <th>Acciones de Control</th>
            </tr>
          </thead>
          <tbody>
            {eventosFiltrados.map((ev) => (
              <tr key={ev.id}>
                <td><strong>{ev.fecha}</strong></td>
                <td>{ev.titulo}</td>
                <td style={{ color: 'var(--texto-s)' }}>📍 {ev.ciudad}</td>
                <td>
                  <span className="admin-badge">
                    {ev.tipo}
                  </span>
                </td>
                <td>
                  <button className="admin-btn-action" onClick={() => handleEditOpen(ev)}> Editar</button>
                  <button className="admin-btn-action btn-delete" onClick={() => handleDelete(ev.id)}> Eliminar</button>
                </td>
              </tr>
            ))}
            {eventosFiltrados.length === 0 && (
              <tr>
                <td colSpan="5" style={{ textAlign: 'center', padding: '32px', color: 'var(--texto-s)' }}>
                  No hay eventos agendados en esta categoría.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>

      {/* MODAL INTERACTIVO DE AGENDAMIENTO / EDICIÓN */}
      {showModal && (
        <div className="admin-modal-overlay">
          <div className="admin-modal">
            <div className="admin-modal-header">
              <h4>{editingId ? ' Modificar Evento' : ' Agendar Nuevo Evento'}</h4>
              <p style={{ color: 'var(--texto-s)', fontSize: '13px', marginTop: '4px' }}>
                Completa los campos para actualizar la cartelera cultural.
              </p>
            </div>

            <form onSubmit={handleSubmit}>
              <div className="form-group">
                <label>Título del Evento</label>
                <input
                  type="text"
                  value={formData.titulo}
                  onChange={(e) => setFormData({ ...formData, titulo: e.target.value })}
                  placeholder="Ej: Gran Concierto de Gala"
                  required
                />
              </div>

              <div className="form-group">
                <label>Ubicación / Ciudad y País</label>
                <input
                  type="text"
                  value={formData.ciudad}
                  onChange={(e) => setFormData({ ...formData, ciudad: e.target.value })}
                  placeholder="Ej: Medellín, Colombia"
                  required
                />
              </div>

              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '16px' }}>
                <div className="form-group">
                  <label>Fecha de Exhibición</label>
                  <input
                    type="text"
                    value={formData.fecha}
                    onChange={(e) => setFormData({ ...formData, fecha: e.target.value })}
                    placeholder="Ej: AGO 05"
                    required
                  />
                </div>

                <div className="form-group">
                  <label>Categoría de Ruta</label>
                  <select
                    value={formData.tipo}
                    onChange={(e) => setFormData({ ...formData, tipo: e.target.value })}
                  >
                    <option value="Giras">Giras</option>
                    <option value="Conciertos">Conciertos</option>
                  </select>
                </div>
              </div>

              <div className="form-actions">
                <button type="button" className="btn-cancel" onClick={() => setShowModal(false)}>
                  Cancelar
                </button>
                <button type="submit" className="admin-btn-primary">
                  {editingId ? 'Guardar Cambios' : 'Agendar Evento'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}