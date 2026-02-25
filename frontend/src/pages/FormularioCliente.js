import React, { useState, useEffect } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { crear, actualizar, obtenerPorId } from '../services/clienteService';
import '../styles/FormularioCliente.css';

function FormularioCliente() {
  const [cliente, setCliente] = useState({
    nombre: '',
    email: '',
    telefono: '',
    empresa: '',
    estado: 'ACTIVO',
    notas: ''
  });
  const [error, setError] = useState('');
  const navigate = useNavigate();
  const { id } = useParams();
  const esEdicion = Boolean(id);

  useEffect(() => {
    if (esEdicion) {
      cargarCliente();
    }
  }, [id]);

  const cargarCliente = async () => {
    try {
      const response = await obtenerPorId(id);
      setCliente(response.data);
    } catch (error) {
      console.error('Error al cargar cliente:', error);
      setError('No se pudo cargar el cliente');
    }
  };

  const handleChange = (e) => {
    setCliente({
      ...cliente,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');

    if (!cliente.nombre || !cliente.email) {
      setError('Nombre y email son obligatorios');
      return;
    }

    try {
      if (esEdicion) {
        await actualizar(id, cliente);
      } else {
        await crear(cliente);
      }
      navigate('/clientes');
    } catch (error) {
      console.error('Error al guardar:', error);
      setError('Error al guardar el cliente. Verifica los datos.');
    }
  };

  return (
    <div className="formulario-cliente">
      <h1>{esEdicion ? 'Editar Cliente' : 'Nuevo Cliente'}</h1>
      
      {error && <div className="error-message">{error}</div>}

      <form onSubmit={handleSubmit}>
        <div className="form-group">
          <label>Nombre *</label>
          <input
            type="text"
            name="nombre"
            value={cliente.nombre}
            onChange={handleChange}
            required
          />
        </div>

        <div className="form-group">
          <label>Email *</label>
          <input
            type="email"
            name="email"
            value={cliente.email}
            onChange={handleChange}
            required
          />
        </div>

        <div className="form-group">
          <label>Teléfono</label>
          <input
            type="tel"
            name="telefono"
            value={cliente.telefono}
            onChange={handleChange}
          />
        </div>

        <div className="form-group">
          <label>Empresa</label>
          <input
            type="text"
            name="empresa"
            value={cliente.empresa}
            onChange={handleChange}
          />
        </div>

        <div className="form-group">
          <label>Estado *</label>
          <select
            name="estado"
            value={cliente.estado}
            onChange={handleChange}
            required
          >
            <option value="ACTIVO">Activo</option>
            <option value="INACTIVO">Inactivo</option>
            <option value="PROSPECTO">Prospecto</option>
            <option value="PERDIDO">Perdido</option>
          </select>
        </div>

        <div className="form-group">
          <label>Notas</label>
          <textarea
            name="notas"
            value={cliente.notas}
            onChange={handleChange}
            rows="4"
          />
        </div>

        <div className="form-actions">
          <button type="submit" className="btn-guardar">
            {esEdicion ? 'Actualizar' : 'Crear'} Cliente
          </button>
          <button 
            type="button" 
            className="btn-cancelar"
            onClick={() => navigate('/clientes')}
          >
            Cancelar
          </button>
        </div>
      </form>
    </div>
  );
}

export default FormularioCliente;
