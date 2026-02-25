import React, { useEffect, useState } from 'react';
import { obtenerTodos, eliminar, buscarPorNombre } from '../services/clienteService';
import { useNavigate } from 'react-router-dom';
import '../styles/ListaClientes.css';

function ListaClientes() {
  const [clientes, setClientes] = useState([]);
  const [busqueda, setBusqueda] = useState('');
  const navigate = useNavigate();

  useEffect(() => {
    cargarClientes();
  }, []);

  const cargarClientes = async () => {
    try {
      const response = await obtenerTodos();
      setClientes(response.data);
    } catch (error) {
      console.error('Error al cargar clientes:', error);
    }
  };

  const handleBuscar = async () => {
    if (busqueda.trim()) {
      try {
        const response = await buscarPorNombre(busqueda);
        setClientes(response.data);
      } catch (error) {
        console.error('Error en búsqueda:', error);
      }
    } else {
      cargarClientes();
    }
  };

  const handleEliminar = async (id) => {
    if (window.confirm('¿Estás seguro de eliminar este cliente?')) {
      try {
        await eliminar(id);
        cargarClientes();
      } catch (error) {
        console.error('Error al eliminar:', error);
      }
    }
  };

  const getEstadoBadge = (estado) => {
    const clases = {
      ACTIVO: 'badge-activo',
      INACTIVO: 'badge-inactivo',
      PROSPECTO: 'badge-prospecto',
      PERDIDO: 'badge-perdido'
    };
    return clases[estado] || '';
  };

  return (
    <div className="lista-clientes">
      <div className="header">
        <h1>Gestión de Clientes</h1>
        <button className="btn-nuevo" onClick={() => navigate('/clientes/nuevo')}>
          + Nuevo Cliente
        </button>
      </div>

      <div className="search-bar">
        <input
          type="text"
          placeholder="Buscar por nombre..."
          value={busqueda}
          onChange={(e) => setBusqueda(e.target.value)}
          onKeyPress={(e) => e.key === 'Enter' && handleBuscar()}
        />
        <button onClick={handleBuscar}>Buscar</button>
        <button onClick={cargarClientes}>Limpiar</button>
      </div>

      <table className="clientes-table">
        <thead>
          <tr>
            <th>Nombre</th>
            <th>Email</th>
            <th>Teléfono</th>
            <th>Empresa</th>
            <th>Estado</th>
            <th>Acciones</th>
          </tr>
        </thead>
        <tbody>
          {clientes.map(cliente => (
            <tr key={cliente.id}>
              <td>{cliente.nombre}</td>
              <td>{cliente.email}</td>
              <td>{cliente.telefono || '-'}</td>
              <td>{cliente.empresa || '-'}</td>
              <td>
                <span className={`badge ${getEstadoBadge(cliente.estado)}`}>
                  {cliente.estado}
                </span>
              </td>
              <td className="acciones">
                <button 
                  className="btn-editar"
                  onClick={() => navigate(`/clientes/editar/${cliente.id}`)}
                >
                  Editar
                </button>
                <button 
                  className="btn-eliminar"
                  onClick={() => handleEliminar(cliente.id)}
                >
                  Eliminar
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>

      {clientes.length === 0 && (
        <p className="no-data">No hay clientes registrados</p>
      )}
    </div>
  );
}

export default ListaClientes;
