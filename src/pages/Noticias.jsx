// src/pages/Noticias.jsx
import { useState } from 'react';

// Datos iniciales de ejemplo basados en el feed de noticias de tu plataforma
const NOTICIAS_INICIALES = [
  { id: '1', titulo: 'Gran lanzamiento de la Escuela de Música en el Sector Estadio', fecha: '28 de Mayo, 2026', categoria: 'Institucional', slug: 'lanzamiento-escuela-estadio' },
  { id: '2', titulo: 'Colombia Canta y Encanta prepara su delegación para la Gira USA 2026', fecha: '15 de Mayo, 2026', categoria: 'Giras', slug: 'preparativos-gira-usa' },
  { id: '3', titulo: 'Abiertas las inscripciones para los talleres vacacionales de Tiple y Canto', fecha: '02 de Mayo, 2026', categoria: 'Talleres', slug: 'talleres-vacacionales-2026' }
];

export default function Noticias() {
  const [noticias, setNoticias] = useState(NOTICIAS_INICIALES);
  const [showModal, setShowModal] = useState(false);
  const [editingId, setEditingId] = useState(null);

  // Estado del formulario dinámico
  const [formData, setFormData] = useState({
    titulo: '',
    categoria: 'Institucional',
    fecha: '',
    slug: ''
  });

  // Generador automático de Slugs amigables para las URLs de tu blog
  const generarSlug = (texto) => {
    return texto
      .toLowerCase()
      .trim()
      .replace(/[^\w ]+/g, '')
      .replace(/ +/g, '-');
  };

  // Manejar cambio de título para actualizar automáticamente el slug sugerido
  const handleTituloChange = (e) => {
    const nuevoTitulo = e.target.value;
    setFormData({
      ...formData,
      titulo: nuevoTitulo,
      slug: editingId ? formData.slug : generarSlug(nuevoTitulo) // Solo auto-genera si es nuevo
    });
  };

  // Abrir modal limpio para redactar noticia
  const handleCreateOpen = () => {
    setEditingId(null);
    setFormData({ titulo: '', categoria: 'Institucional', fecha: '03 de Junio, 2026', slug: '' });
    setShowModal(true);
  };

  // Abrir modal cargado con datos para editar la noticia
  const handleEditOpen = (noticia) => {
    setEditingId(noticia.id);
    setFormData({
      titulo: noticia.titulo,
      categoria: noticia.categoria,
      fecha: noticia.fecha,
      slug: noticia.slug
    });
    setShowModal(true);
  };

  // Procesar envío del formulario (Creación o Edición)
  const handleSubmit = (e) => {
    e.preventDefault();

    if (editingId) {
      // Editar noticia existente
      setNoticias(noticias.map(n => n.id === editingId ? { ...n, ...formData } : n));
    } else {
      // Publicar nueva noticia
      const nuevaNoticia = {
        id: String(Date.now()),
        ...formData
      };
      setNoticias([nuevaNoticia, ...noticias]); // Las más nuevas aparecen primero
    }
    setShowModal(false);
  };

  // Eliminar una noticia del blog
  const handleDelete = (id) => {
    if (window.confirm('¿Estás seguro de que deseas eliminar este artículo del blog? Esta acción no se puede deshacer.')) {
      setNoticias(noticias.filter(n => n.id !== id));
    }
  };

  return (
    <div className="admin-view">
      {/* CABECERA DEL MÓDULO */}
      <div className="admin-view-header">
        <div>
          <span style={{ color: 'var(--amarillo)', fontSize: '11px', fontWeight: '800', letterSpacing: '0.15em', textTransform: 'uppercase' }}>
            Prensa y Comunicaciones
          </span>
          <h3 style={{ marginTop: '4px' }}>Noticias y Blog</h3>
        </div>
        <button className="admin-btn-primary" onClick={handleCreateOpen}>
          + Redactar Artículo
        </button>
      </div>

      {/* TABLA DE ARTÍCULOS PUBLICADOS */}
      <div className="admin-table-container">
        <div className="admin-table-header-tools">
          <h4>Artículos publicados ({noticias.length})</h4>
        </div>
        <table className="admin-table">
          <thead>
            <tr>
              <th>Título de la Noticia</th>
              <th>Categoría</th>
              <th>Fecha de Publicación</th>
              <th>Ruta URL (Slug)</th>
              <th>Acciones de Control</th>
            </tr>
          </thead>
          <tbody>
            {noticias.map((noticia) => (
              <tr key={noticia.id}>
                <td style={{ maxWidth: '320px' }}>
                  <strong>{noticia.titulo}</strong>
                </td>
                <td>
                  <span className="admin-badge">
                    {noticia.categoria}
                  </span>
                </td>
                <td style={{ color: 'var(--texto-s)' }}>{noticia.fecha}</td>
                <td>
                  <code style={{ background: 'var(--bg-input)', padding: '4px 8px', borderRadius: '6px', fontSize: '12px', color: 'var(--texto-s)' }}>
                    /{noticia.slug}
                  </code>
                </td>
                <td>
                  <button className="admin-btn-action" onClick={() => handleEditOpen(noticia)}> Editar</button>
                  <button className="admin-btn-action btn-delete" onClick={() => handleDelete(noticia.id)}> Eliminar</button>
                </td>
              </tr>
            ))}
            {noticias.length === 0 && (
              <tr>
                <td colSpan="5" style={{ textAlign: 'center', padding: '32px', color: 'var(--texto-s)' }}>
                  No hay artículos publicados en el blog actualmente.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>

      {/* MODAL INTERACTIVO DE REDACCIÓN / EDICIÓN */}
      {showModal && (
        <div className="admin-modal-overlay">
          <div className="admin-modal">
            <div className="admin-modal-header">
              <h4>{editingId ? ' Editar Artículo de Prensa' : ' Redactar Nueva Entrada'}</h4>
              <p style={{ color: 'var(--texto-s)', fontSize: '13px', marginTop: '4px' }}>
                Configura los metadatos y el título de tu publicación.
              </p>
            </div>

            <form onSubmit={handleSubmit}>
              <div className="form-group">
                <label>Título del Artículo</label>
                <input
                  type="text"
                  value={formData.titulo}
                  onChange={handleTituloChange}
                  placeholder="Ej: Nuestra escuela rompe récord de inscritos este periodo"
                  required
                />
              </div>

              <div className="form-group">
                <label>Enlace permanente / URL (Slug)</label>
                <input
                  type="text"
                  value={formData.slug}
                  onChange={(e) => setFormData({ ...formData, slug: generarSlug(e.target.value) })}
                  placeholder="ej-nombre-del-articulo"
                  required
                />
              </div>

              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '16px' }}>
                <div className="form-group">
                  <label>Categoría de Contenido</label>
                  <select
                    value={formData.categoria}
                    onChange={(e) => setFormData({ ...formData, categoria: e.target.value })}
                  >
                    <option value="Institucional">Institucional</option>
                    <option value="Giras">Giras / Eventos</option>
                    <option value="Talleres">Talleres / Escuela</option>
                    <option value="Convocatorias">Convocatorias</option>
                  </select>
                </div>

                <div className="form-group">
                  <label>Fecha de Publicación</label>
                  <input
                    type="text"
                    value={formData.fecha}
                    onChange={(e) => setFormData({ ...formData, fecha: e.target.value })}
                    placeholder="Ej: 03 de Junio, 2026"
                    required
                  />
                </div>
              </div>

              <div className="form-actions">
                <button type="button" className="btn-cancel" onClick={() => setShowModal(false)}>
                  Cancelar
                </button>
                <button type="submit" className="admin-btn-primary">
                  {editingId ? 'Guardar Cambios' : 'Publicar Noticia'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}