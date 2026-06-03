// src/pages/Dashboard.jsx
import { ResponsiveContainer, AreaChart, Area, XAxis, YAxis, Tooltip, PieChart, Pie, Cell } from 'recharts';

const dataInscripciones = [
  { mes: 'Ene', estudiantes: 45 },
  { mes: 'Feb', estudiantes: 70 },
  { mes: 'Mar', estudiantes: 110 },
  { mes: 'Abr', estudiantes: 145 },
  { mes: 'May', estudiantes: 190 },
  { mes: 'Jun', estudiantes: 215 },
];

const dataTienda = [
  { name: 'Hoodies', value: 45 },
  { name: 'Poleras', value: 35 },
  { name: 'Instrumentos', value: 20 }, // Cambiado en sintonía con "Captura de pantalla 2026-06-03 a la(s) 1.58.16 p.m..png"
];

// Paleta: Rosado Corporativo, Blanco Puro y Gris de Contraste
const COLORES_TIENDA = ['#ff5a80', '#ffffff', '#222222'];

export default function Dashboard() {
  const estadisticas = [
    { title: 'Eventos Programados', value: '4 Activos', color: '#fff' },
    { title: 'Ventas del Mes (Tienda)', value: '$3.4M COP', color: 'var(--amarillo)' },
    { title: 'Matrículas Escuela', value: '215 Alumnos', color: 'var(--rosado)' },
    { title: 'Mensajes Recibidos', value: '3 Nuevos', color: '#fff' }
  ];

  return (
    <div className="admin-view">
      <div className="admin-view-header">
        <div>
          <span style={{ color: 'var(--amarillo)', fontSize: '11px', fontWeight: '800', letterSpacing: '0.15em', textTransform: 'uppercase' }}>
            Control de Contenido
          </span>
          <h3 style={{ marginTop: '4px' }}>Resumen General</h3>
        </div>
      </div>

      {/* REJILLA DE METRICAS ESTILO CORAL/BLANCO */}
      <div className="admin-stats-grid">
        {estadisticas.map((stat, idx) => (
          <div className="admin-stat-card" key={idx}>
            <h4>{stat.title}</h4>
            <span className="stat-value" style={{ color: stat.color }}>{stat.value}</span>
          </div>
        ))}
      </div>

      {/* SECCIÓN DE GRÁFICAS ADAPTADAS AL DISEÑO OSCURO */}
      <div style={{ display: 'grid', gridTemplateColumns: '2fr 1fr', gap: '24px', marginTop: '32px' }}>
        
        {/* Gráfica de Área: Matrículas de la Escuela */}
        <div style={{ background: 'var(--bg-surface)', padding: '32px', borderRadius: '20px', border: '1px solid var(--border)' }}>
          <h4 style={{ marginBottom: '24px', fontSize: '12px', textTransform: 'uppercase', color: 'var(--texto-s)', letterSpacing: '0.05em', fontWeight: '700' }}>
            Inscripciones Recientes (Escuela de Música)
          </h4>
          <div style={{ width: '100%', height: 240 }}>
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={dataInscripciones} margin={{ top: 10, right: 10, left: -25, bottom: 0 }}>
                <defs>
                  <linearGradient id="colorRosado" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="var(--rosado)" stopOpacity={0.25}/>
                    <stop offset="95%" stopColor="var(--rosado)" stopOpacity={0}/>
                  </linearGradient>
                </defs>
                <XAxis dataKey="mes" stroke="#444" fontSize={11} tickLine={false} />
                <YAxis stroke="#444" fontSize={11} tickLine={false} />
                <Tooltip 
                  contentStyle={{ background: '#0a0a0a', borderColor: 'var(--border)', borderRadius: '12px', color: '#fff', fontSize: '13px' }}
                />
                <Area type="monotone" dataKey="estudiantes" stroke="var(--rosado)" strokeWidth={2.5} fillOpacity={1} fill="url(#colorRosado)" />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Gráfica de Torta: Distribución de la Tienda */}
        <div style={{ background: 'var(--bg-surface)', padding: '32px', borderRadius: '20px', border: '1px solid var(--border)', display: 'flex', flexDirection: 'column' }}>
          <h4 style={{ marginBottom: '16px', fontSize: '12px', textTransform: 'uppercase', color: 'var(--texto-s)', letterSpacing: '0.05em', fontWeight: '700' }}>
            Líneas de Tienda
          </h4>
          <div style={{ width: '100%', height: 160 }}>
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie data={dataTienda} cx="50%" cy="50%" innerRadius={55} outerRadius={75} paddingAngle={6} dataKey="value">
                  {dataTienda.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={COLORES_TIENDA[index % COLORES_TIENDA.length]} stroke="none" />
                  ))}
                </Pie>
                <Tooltip contentStyle={{ background: '#0a0a0a', borderColor: 'var(--border)', borderRadius: '12px' }}/>
              </PieChart>
            </ResponsiveContainer>
          </div>
          
          <div style={{ display: 'flex', flexDirection: 'column', gap: '10px', marginTop: '24px' }}>
            {dataTienda.map((item, idx) => (
              <div key={item.name} style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', fontSize: '13px' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                  <span style={{ width: '8px', height: '8px', borderRadius: '50%', background: COLORES_TIENDA[idx] }} />
                  <span style={{ color: 'var(--texto-s)', fontWeight: '500' }}>{item.name}</span>
                </div>
                <span style={{ fontWeight: '700' }}>{item.value}%</span>
              </div>
            ))}
          </div>
        </div>

      </div>

      {/* ULTIMAS ACCIONES MINIMALISTAS */}
      <div className="admin-table-container">
        <div className="admin-table-header-tools">
          <h4 style={{ fontSize: '14px', fontWeight: '700' }}>Historial del Centro Cultural</h4>
        </div>
        <table className="admin-table">
          <thead>
            <tr>
              <th>Módulo</th>
              <th>Acción Realizada</th>
              <th>Registro</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td><span className="admin-badge">Escuela</span></td>
              <td>Carlos Mendoza se pre-inscribió en el programa de Guitarra</td>
              <td style={{ color: 'var(--texto-s)' }}>Hace 15 min</td>
            </tr>
            <tr>
              <td><span className="admin-badge">Agenda</span></td>
              <td>Se publicó la fecha de la Gira USA 2026: Herencia</td>
              <td style={{ color: 'var(--texto-s)' }}>Hace 2 horas</td>
            </tr>
          </tbody>
        </table>
      </div>
    </div>
  );
}