// src/pages/Escuela.jsx
import { useState } from 'react';

const INSCRITOS_INICIALES = [
  { id: 1, nombre: 'Carlos Mendoza', instrumento: 'Guitarra', celular: '3124567890', estado: 'Pendiente' },
  { id: 2, nombre: 'Mariana Restrepo', instrumento: 'Canto', celular: '3009876543', estado: 'Matriculado' },
  { id: 3, nombre: 'Mateo Tobón', instrumento: 'Tiple', celular: '3152223344', estado: 'Interesado' }
];

export default function Escuela() {
  const [inscritos, setInscritos] = useState(INSCRITOS_INICIALES);
  const [cursos, setCursos] = useState(['Bandola', 'Tiple', 'Guitarra', 'Canto', 'Piano']);

  const handleCambiarEstado = (id, nuevoEstado) => {
    setInscritos(inscritos.map(ins => ins.id === id ? { ...ins, estado: nuevoEstado } : ins));
  };

  return (
    <div className="admin-view">
      <div className="admin-view-header">
        <div>
          <h3>Escuela de Música e Inscripciones</h3>
          <p style={{ color: 'var(--texto-s)', marginTop: '4px' }}>
            Control de aspirantes y programas de formación tradicional.
          </p>
        </div>
      </div>

      {/* TABLA DE INSCRITOS DE LA WEB */}
      <div className="admin-table-container">
        <div className="admin-table-header-tools">
          <h4>Aspirantes registrados ({inscritos.length})</h4>
        </div>
        <table className="admin-table">
          <thead>
            <tr>
              <th>Nombre del Alumno</th>
              <th>Instrumento</th>
              <th>Celular de Contacto</th>
              <th>Estado de Matrícula</th>
              <th>Acciones de Control</th>
            </tr>
          </thead>
          <tbody>
            {inscritos.map((ins) => (
              <tr key={ins.id}>
                <td><strong>{ins.nombre}</strong></td>
                <td>🎵 {ins.instrumento}</td>
                <td>{ins.celular}</td>
                <td>
                  <span className={`admin-badge ${
                    ins.estado === 'Matriculado' ? 'badge-azul' : ins.estado === 'Pendiente' ? 'badge-coral' : 'badge-amarillo'
                  }`}>
                    {ins.estado}
                  </span>
                </td>
                <td>
                  <select 
                    value={ins.estado} 
                    onChange={(e) => handleCambiarEstado(ins.id, e.target.value)}
                    style={{ background: 'var(--bg-input)', color: '#fff', border: '1px solid var(--border)', padding: '4px 8px', borderRadius: '6px', fontSize: '13px', outline: 'none' }}
                  >
                    <option value="Pendiente">Marcar Pendiente</option>
                    <option value="Matriculado">Marcar Matriculado</option>
                    <option value="Interesado">Marcar Interesado</option>
                  </select>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}