// src/App.jsx
import { useState } from 'react';
import { Routes, Route, useNavigate } from 'react-router-dom';

import AdminLayout from "./layouts/AdminLayout";
import Dashboard from "./pages/Dashboard";
import Eventos from "./pages/Eventos";
import Noticias from "./pages/Noticias"; 
import Escuela from "./pages/Escuela";      
import Tienda from "./pages/Tienda";        
import CarruselesFotos from "./pages/CarruselesFotos"; 
import Mensajes from "./pages/Mensajes";    
import Login from "./pages/Login"; // ◄ Asegúrate de importar el Login que creamos

export default function App() {
  // Estado para controlar la sesión activa en la visualización
  const [autenticado, setAutenticado] = useState(false);
  const navigate = useNavigate();

  // Función para abrir sesión
  const iniciarSesion = () => {
    setAutenticado(true);
    navigate('/'); // Te redirige al Home del Dashboard al entrar
  };

  // Función para cerrar sesión
  const cerrarSesion = () => {
    setAutenticado(false);
    navigate('/'); // Resetea la ruta interna
  };

  // Guardrail visual: Si no está autenticado, muestra el Login inmediatamente
  if (!autenticado) {
    return <Login onLoginSimulado={iniciarSesion} />;
  }

  return (
    <Routes>
      {/* Pasamos la función de cerrar sesión al Layout del administrador */}
      <Route path="/" element={<AdminLayout onLogout={cerrarSesion} />}>
        <Route index element={<Dashboard />} />
        <Route path="eventos" element={<Eventos />} />
        <Route path="noticias" element={<Noticias />} /> 
        <Route path="escuela" element={<Escuela />} />
        <Route path="tienda" element={<Tienda />} />
        <Route path="carruseles" element={<CarruselesFotos />} /> 
        <Route path="mensajes" element={<Mensajes />} />
      </Route>
    </Routes>
  );
}