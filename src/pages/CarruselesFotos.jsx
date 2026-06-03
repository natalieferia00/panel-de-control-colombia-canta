// src/pages/CarruselesFotos.jsx
import { useState } from 'react';

// Mapeo inicial de fotos y videos de la landing page pública
const INVENTARIO_MULTIMEDIA_GLOBAL = [
  /* --- FOTOS --- */
  { id: '1', tipo: 'Foto', seccion: 'Hero Principal', descripcion: 'Imagen principal niños con instrumentos', asset: 'hero.webp', formato: 'WebP' },
  { id: '2', tipo: 'Foto', seccion: 'Historia & Legado', descripcion: 'Fondo rojo degradado con nota musical', asset: 'historia-rojo.webp', formato: 'WebP' },
  { id: '3', tipo: 'Foto', seccion: 'Aliados (Logos)', descripcion: 'Logo Co·Crea', asset: 'aliado-cocrea.webp', formato: 'WebP' },
  
  /* --- VIDEOS --- */
  { id: '4', tipo: 'Video', seccion: 'Hero Principal', descripcion: 'Video promocional Institucional 2026', asset: 'https://youtube.com/watch?v=video1', formato: 'YouTube Link' },
  { id: '5', tipo: 'Video', seccion: 'Historia & Legado', descripcion: 'Presentación Elenco de Danza en Medellín', asset: 'https://youtube.com/watch?v=video2', formato: 'YouTube Link' }
];

export default function CarruselesFotos() {
  const [galeria, setGaleria] = useState(INVENTARIO_MULTIMEDIA_GLOBAL);
  const [filtroSeccion, setFiltroSeccion] = useState('Todas');
  const [filtroTipo, setFiltroTipo] = useState('Todos'); // 'Todos', 'Foto', 'Video'
  const [showModal, setShowModal] = useState(false);
  const [editingId, setEditingId] = useState(null);

  // Estado del formulario dinámico de control
  const [formData, setFormData] = useState({
    tipo: 'Foto',
    seccion: 'Hero Principal',
    descripcion: '',
    asset: ''
  });

  const seccionesDeLaPagina = [
    'Todas',
    'Hero Principal',
    'Historia & Legado',
    'Escuela (Mosaicos)',
    'Aliados (Logos)',
    'Footer'
  ];

  // Abrir modal limpio para añadir asset
  const handleCreateOpen = () => {
    setEditingId(null);
    setFormData({ tipo: 'Foto', seccion: 'Hero Principal', descripcion: '', asset: '' });
    setShowModal(true);
  };

  // Abrir modal con datos cargados para editar
  const handleEditOpen = (item) => {
    setEditingId(item.id);
    setFormData({
      tipo: item.tipo,
      seccion: item.seccion,
      descripcion: item.descripcion,
      asset: item.asset
    });
    setShowModal(true);
  };

  // Ejecutar el Submit del Formulario (Crear o Actualizar)
  const handleSubmit = (e) => {
    e.preventDefault();

    // Limpiar la ruta si es un archivo local subido por input
    const esUrl = formData.asset.startsWith('http://') || formData.asset.startsWith('https://');
    const nombreAsset = esUrl ? formData.asset : formData.asset.split('\\').pop().toLowerCase().replace(/ /g, '-');

    const datosGuardados = {
      tipo: formData.tipo,
      seccion: formData.seccion,
      descripcion: formData.descripcion,
      asset: nombreAsset || 'media-default.webp',
      formato: formData.tipo === 'Video' ? (esUrl ? 'Link Externo' : 'MP4') : 'WebP'
    };

    if (editingId) {
      // Acción: EDITAR
      setGaleria(galeria.map(item => item.id === editingId ? { ...item, ...datosGuardados } : item));
    } else {
      // Acción: CREAR
      const nuevoAsset = {
        id: String(Date.now()),
        ...datosGuardados
      };
      setGaleria([nuevoAsset, ...galeria]);
    }

    setShowModal(false);
  };

  // Acción: ELIMINAR
  const handleDelete = (id, descripcion) => {
    if (window.confirm(`¿Estás segura de que deseas eliminar permanentemente de la web: "${descripcion}"?`)) {
      setGaleria(galeria.filter(item => item.id !== id));
    }
  };

  // Filtrado cruzado inteligente (Por sección + Por Tipo de medio)
  const galeriaFiltrada = galeria.filter(item => {
    const coincideSeccion = filtroSeccion === 'Todas' || item.seccion === filtroSeccion;
    const coincideTipo = filtroTipo === 'Todos' || item.tipo === filtroTipo;
    return coincideSeccion && coincideTipo;
  });

  return (
    <div className="admin-view">
      {/* CABECERA */}
      <div className="admin-view-header">
        <div>
          <span style={{ color: 'var(--amarillo)', fontSize: '11px', fontWeight: '800', letterSpacing: '0.15em', textTransform: 'uppercase' }}>
            Multimedia Hub
          </span>
          <h3 style={{ marginTop: '4px' }}>Carruseles, Fotos y Videos</h3>
        </div>
        <button className="admin-btn-primary" onClick={handleCreateOpen}>
          + Agregar Multimedia
        </button>
      </div>

      {/* FILTROS DE CONTROL SUPERIORES */}
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: '16px', marginBottom: '28px' }}>
        
        {/* Filtro por Secciones */}
        <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap' }}>
          {seccionesDeLaPagina.map((sec) => (
            <button
              key={sec}
              onClick={() => setFiltroSeccion(sec)}
              style={{
                padding: '8px 16px',
                borderRadius: '100px',
                fontSize: '12px',
                fontWeight: '600',
                cursor: 'pointer',
                border: '1px solid var(--border-premium)',
                background: filtroSeccion === sec ? 'var(--gris-destacado)' : '#07090e',
                color: filtroSeccion === sec ? '#000000' : 'var(--texto-s)',
                transition: 'all 0.15s ease'
              }}
            >
              {sec}
            </button>
          ))}
        </div>

        {/* Filtro Tipo: Foto / Video */}
        <div style={{ background: '#0b0d13', padding: '4px', borderRadius: '10px', border: '1px solid var(--border-premium)', display: 'flex', gap: '4px' }}>
          {['Todos', 'Foto', 'Video'].map(tipo => (
            <button
              key={tipo}
              onClick={() => setFiltroTipo(tipo)}
              style={{
                padding: '6px 14px',
                background: filtroTipo === tipo ? '#1c2030' : 'transparent',
                border: 'none',
                color: filtroTipo === tipo ? '#fff' : 'var(--texto-s)',
                borderRadius: '8px',
                fontSize: '12px',
                fontWeight: '600',
                cursor: 'pointer'
              }}
            >
              {tipo}
            </button>
          ))}
        </div>
      </div>

      {/* TABLA DEL INVENTARIO MULTIMEDIA */}
      <div className="admin-table-container" style={{ marginTop: 0 }}>
        <div className="admin-table-header-tools">
          <h4>Elementos en parrilla ({galeriaFiltrada.length})</h4>
        </div>
        <table className="admin-table">
          <thead>
            <tr>
              <th>Elemento / Descripción</th>
              <th>Tipo</th>
              <th>Ubicación</th>
              <th>Ruta Física o Enlace URL</th>
              <th>Acciones</th>
            </tr>
          </thead>
          <tbody>
            {galeriaFiltrada.map((item) => (
              <tr key={item.id}>
                <td>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '14px' }}>
                    <div style={{ width: '44px', height: '44px', background: '#131622', borderRadius: '10px', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '16px', border: '1px solid var(--border-premium)' }}>
                      {item.tipo === 'Foto' ? '' : ''}
                    </div>
                    <strong>{item.descripcion}</strong>
                  </div>
                </td>
                <td>
                  <span style={{ fontSize: '11px', textTransform: 'uppercase', letterSpacing: '0.05em', color: item.tipo === 'Foto' ? 'var(--amarillo)' : '#6393ff' }}>
                    {item.tipo}
                  </span>
                </td>
                <td><span className="admin-badge">{item.seccion}</span></td>
                <td>
                  <code style={{ fontSize: '12px', color: 'var(--texto-s)', wordBreak: 'break-all', maxWidth: '280px', display: 'inline-block' }}>
                    {item.asset}
                  </code>
                </td>
                <td>
                  <button className="admin-btn-action" onClick={() => handleEditOpen(item)}> Editar</button>
                  <button className="admin-btn-action btn-delete" onClick={() => handleDelete(item.id, item.descripcion)}> Eliminar</button>
                </td>
              </tr>
            ))}
            {galeriaFiltrada.length === 0 && (
              <tr>
                <td colSpan="5" style={{ textAlign: 'center', padding: '40px', color: 'var(--texto-s)' }}>
                  No se encontraron fotos o videos en los filtros seleccionados.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>

      {/* MODAL INTERACTIVO UNIFICADO (CREAR / EDITAR) */}
      {showModal && (
        <div className="admin-modal-overlay">
          <div className="admin-modal">
            <div className="admin-modal-header">
              <h4>{editingId ? ' Editar Recurso Multimedia' : ' Agregar Recurso Multimedia'}</h4>
              <p style={{ color: 'var(--texto-s)', fontSize: '13px', marginTop: '4px' }}>
                Los cambios alterarán los carruseles y reproductores en la landing.
              </p>
            </div>

            <form onSubmit={handleSubmit}>
              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '16px' }}>
                <div className="form-group">
                  <label>Tipo de Recurso</label>
                  <select value={formData.tipo} onChange={(e) => setFormData({ ...formData, tipo: e.target.value, asset: '' })}>
                    <option value="Foto">Foto (Imagen)</option>
                    <option value="Video">Video (Streaming / Archivo)</option>
                  </select>
                </div>

                <div className="form-group">
                  <label>Sección de Ubicación</label>
                  <select value={formData.seccion} onChange={(e) => setFormData({ ...formData, seccion: e.target.value })}>
                    {seccionesDeLaPagina.filter(s => s !== 'Todas').map(s => (
                      <option key={s} value={s}>{s}</option>
                    ))}
                  </select>
                </div>
              </div>

              <div className="form-group">
                <label>Descripción del Archivo</label>
                <input 
                  type="text"
                  value={formData.descripcion}
                  onChange={(e) => setFormData({ ...formData, descripcion: e.target.value })}
                  placeholder="Ej: Video resumen de la presentación anual del elenco"
                  required
                />
              </div>

              <div className="form-group">
                <label>{formData.tipo === 'Video' ? 'Enlace URL (YouTube/Vimeo) o Archivo' : 'Seleccionar Foto'}</label>
                {formData.tipo === 'Video' ? (
                  <input 
                    type="text"
                    value={formData.asset}
                    onChange={(e) => setFormData({ ...formData, asset: e.target.value })}
                    placeholder="Pega el enlace https://youtube.com/... o nombre del archivo"
                    required
                  />
                ) : (
                  <input 
                    type="file"
                    accept="image/*"
                    onChange={(e) => setFormData({ ...formData, asset: e.target.value })}
                    required={!editingId} // Solo requerido si se crea uno nuevo
                  />
                )}
              </div>

              <div className="form-actions">
                <button type="button" className="btn-cancel" onClick={() => setShowModal(false)}>
                  Cancelar
                </button>
                <button type="submit" className="admin-btn-primary">
                  {editingId ? 'Guardar Cambios' : 'Insertar Recurso'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}