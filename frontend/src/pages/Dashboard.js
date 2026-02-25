import React, { useEffect, useState } from 'react';
import { obtenerTodos } from '../services/clienteService';
import '../styles/Dashboard.css';

function Dashboard() {
  const [stats, setStats] = useState({
    total: 0,
    activos: 0,
    prospectos: 0,
    inactivos: 0
  });

  useEffect(() => {
    cargarEstadisticas();
  }, []);

  const cargarEstadisticas = async () => {
    try {
      const response = await obtenerTodos();
      const clientes = response.data;
      
      setStats({
        total: clientes.length,
        activos: clientes.filter(c => c.estado === 'ACTIVO').length,
        prospectos: clientes.filter(c => c.estado === 'PROSPECTO').length,
        inactivos: clientes.filter(c => c.estado === 'INACTIVO').length
      });
    } catch (error) {
      console.error('Error al cargar estadísticas:', error);
    }
  };

  return (
    <div className="dashboard">
      <h1>Dashboard</h1>
      <div className="stats-grid">
        <div className="stat-card">
          <h3>Total Clientes</h3>
          <p className="stat-number">{stats.total}</p>
        </div>
        <div className="stat-card activos">
          <h3>Activos</h3>
          <p className="stat-number">{stats.activos}</p>
        </div>
        <div className="stat-card prospectos">
          <h3>Prospectos</h3>
          <p className="stat-number">{stats.prospectos}</p>
        </div>
        <div className="stat-card inactivos">
          <h3>Inactivos</h3>
          <p className="stat-number">{stats.inactivos}</p>
        </div>
      </div>
    </div>
  );
}

export default Dashboard;
