// src/pages/Tienda.jsx
import { useState } from 'react';

// Productos iniciales simulados alineados con la landing pública
const PRODUCTOS_INICIALES = [
  { id: '1', nombre: 'Hoodie Tradición Colombiana', categoria: 'Hoodies', precio: 120000, stock: 12, talla: 'M', emoji: '' },
  { id: '2', nombre: 'Polera Concierto 2026', categoria: 'Poleras', precio: 55000, stock: 4, talla: 'S', emoji: '' },
  { id: '3', nombre: 'Bag Eco Folclor', categoria: 'Bags', precio: 35000, stock: 25, talla: 'Única', emoji: '' },
];

export default function Tienda() {
  const [productos, setProductos] = useState(PRODUCTOS_INICIALES);
  const [showModal, setShowModal] = useState(false);
  const [editingId, setEditingId] = useState(null);

  // Estado del formulario dinámico
  const [formData, setFormData] = useState({
    nombre: '',
    categoria: 'Poleras',
    precio: '',
    stock: '',
    talla: 'M',
    emoji: ''
  });

  // Abrir modal para crear producto nuevo
  const handleCreateOpen = () => {
    setEditingId(null);
    setFormData({ nombre: '', categoria: 'Poleras', precio: '', stock: '', talla: 'M', emoji: '👕' });
    setShowModal(true);
  };

  // Abrir modal cargado con datos para editar producto
  const handleEditOpen = (producto) => {
    setEditingId(producto.id);
    setFormData({
      nombre: producto.nombre,
      categoria: producto.categoria,
      precio: producto.precio,
      stock: producto.stock,
      talla: producto.talla,
      emoji: producto.emoji
    });
    setShowModal(true);
  };

  // Manejar creación o edición al enviar el formulario
  const handleSubmit = (e) => {
    e.preventDefault();

    const datosFormateados = {
      ...formData,
      precio: Number(formData.precio),
      stock: Number(formData.stock)
    };

    if (editingId) {
      // Editar producto existente
      setProductos(productos.map(p => p.id === editingId ? { ...p, ...datosFormateados } : p));
    } else {
      // Crear nuevo producto
      const nuevoProducto = {
        id: String(Date.now()),
        ...datosFormateados
      };
      setProductos([...productos, nuevoProducto]);
    }
    setShowModal(false);
  };

  // Eliminar un producto del inventario
  const handleDelete = (id) => {
    if (window.confirm('¿Estás seguro de que deseas eliminar este artículo de la tienda?')) {
      setProductos(productos.filter(p => p.id !== id));
    }
  };

  return (
    <div className="admin-view">
      {/* CABECERA DEL MÓDULO */}
      <div className="admin-view-header">
        <div>
          <h3>Gestión de Tienda Promocional</h3>
          <p style={{ color: 'var(--texto-s)', marginTop: '4px' }}>
            Control de productos, fijación de precios en COP y alertas automáticas de inventario.
          </p>
        </div>
        <button className="admin-btn-primary" onClick={handleCreateOpen}>
          + Añadir Producto
        </button>
      </div>

      {/* ALERTA DE STOCK CRÍTICO */}
      {productos.some(p => p.stock <= 5) && (
        <div style={{ background: 'rgba(232, 52, 26, 0.1)', border: '1px solid var(--coral)', color: '#ff6b57', padding: '16px 24px', borderRadius: '12px', marginBottom: '24px', fontSize: '14px' }}>
           <strong>¡Alerta de Inventario Crítico!</strong> Tienes productos con 5 unidades o menos en existencia. Revisa la columna de stock.
        </div>
      )}

      {/* TABLA DE PRODUCTOS */}
      <div className="admin-table-container">
        <div className="admin-table-header-tools">
          <h4>Catálogo de Artículos ({productos.length})</h4>
        </div>
        <table className="admin-table">
          <thead>
            <tr>
              <th>Artículo</th>
              <th>Categoría</th>
              <th>Precio (COP)</th>
              <th>Disponibles (Stock)</th>
              <th>Talla</th>
              <th>Acciones de Control</th>
            </tr>
          </thead>
          <tbody>
            {productos.map((prod) => (
              <tr key={prod.id}>
                <td>
                  <span style={{ marginRight: '10px', fontSize: '16px' }}>{prod.emoji}</span>
                  <strong>{prod.nombre}</strong>
                </td>
                <td>
                  <span className={`admin-badge ${prod.categoria === 'Hoodies' ? 'badge-coral' : prod.categoria === 'Poleras' ? 'badge-azul' : 'badge-amarillo'}`}>
                    {prod.categoria}
                  </span>
                </td>
                <td>${prod.precio.toLocaleString('es-CO')}</td>
                <td>
                  <span style={{ 
                    fontWeight: '700',
                    color: prod.stock <= 5 ? 'var(--coral)' : '#10b981'
                  }}>
                    {prod.stock} unds
                  </span>
                  {prod.stock <= 5 && <span style={{ fontSize: '11px', color: 'var(--coral)', marginLeft: '8px' }}>(Bajo)</span>}
                </td>
                <td><code style={{ background: 'var(--bg-input)', padding: '2px 6px', borderRadius: '4px' }}>{prod.talla}</code></td>
                <td>
                  <button className="admin-btn-action" onClick={() => handleEditOpen(prod)}> Editar</button>
                  <button className="admin-btn-action btn-delete" onClick={() => handleDelete(prod.id)}> Eliminar</button>
                </td>
              </tr>
            ))}
          </tbody>
          {productos.length === 0 && (
            <tbody>
              <tr>
                <td colSpan="6" style={{ textAlign: 'center', padding: '32px', color: 'var(--texto-s)' }}>
                  No hay productos registrados en la tienda actualmente.
                </td>
              </tr>
            </tbody>
          )}
        </table>
      </div>

      {/* MODAL INTERACTIVO DE REGISTRO / EDICIÓN */}
      {showModal && (
        <div className="admin-modal-overlay">
          <div className="admin-modal">
            <div className="admin-modal-header">
              <h4>{editingId ? ' Modificar Artículo' : ' Registrar Nuevo Artículo'}</h4>
              <p style={{ color: 'var(--texto-s)', fontSize: '13px', marginTop: '4px' }}>
                Los cambios actualizarán automáticamente la visualización del stock.
              </p>
            </div>

            <form onSubmit={handleSubmit}>
              <div className="form-group">
                <label>Nombre del Producto</label>
                <input
                  type="text"
                  value={formData.nombre}
                  onChange={(e) => setFormData({ ...formData, nombre: e.target.value })}
                  placeholder="Ej: Polera Algodón Logo Bordado"
                  required
                />
              </div>

              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '16px' }}>
                <div className="form-group">
                  <label>Categoría</label>
                  <select
                    value={formData.categoria}
                    onChange={(e) => {
                      const icons = { Poleras: '', Hoodies: '', Bags: '' };
                      setFormData({ ...formData, categoria: e.target.value, emoji: icons[e.target.value] || '' });
                    }}
                  >
                    <option value="Poleras">Poleras</option>
                    <option value="Hoodies">Hoodies</option>
                    <option value="Bags">Bags / Bolsos</option>
                  </select>
                </div>

                <div className="form-group">
                  <label>Talla / Formato</label>
                  <input
                    type="text"
                    value={formData.talla}
                    onChange={(e) => setFormData({ ...formData, talla: e.target.value })}
                    placeholder="Ej: M, L, Única"
                    required
                  />
                </div>
              </div>

              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '16px' }}>
                <div className="form-group">
                  <label>Precio Unitario (COP)</label>
                  <input
                    type="number"
                    value={formData.precio}
                    onChange={(e) => setFormData({ ...formData, precio: e.target.value })}
                    placeholder="Ej: 65000"
                    min="0"
                    required
                  />
                </div>

                <div className="form-group">
                  <label>Cantidad en Stock</label>
                  <input
                    type="number"
                    value={formData.stock}
                    onChange={(e) => setFormData({ ...formData, stock: e.target.value })}
                    placeholder="Ej: 20"
                    min="0"
                    required
                  />
                </div>
              </div>

              <div className="form-actions">
                <button type="button" className="btn-cancel" onClick={() => setShowModal(false)}>
                  Cancelar
                </button>
                <button type="submit" className="admin-btn-primary">
                  {editingId ? 'Guardar Cambios' : 'Publicar Producto'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}