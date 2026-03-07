import axios from 'axios';

const API_URL = 'http://localhost:8080/api/clientes';

export const obtenerTodos = () => axios.get(API_URL);

export const obtenerPorId = (id) => axios.get(`${API_URL}/${id}`);

export const buscarPorNombre = (nombre) => axios.get(`${API_URL}/buscar?nombre=${nombre}`);

export const obtenerPorEstado = (estado) => axios.get(`${API_URL}/estado/${estado}`);

export const crear = (cliente) => axios.post(API_URL, cliente);

export const actualizar = (id, cliente) => axios.put(`${API_URL}/${id}`, cliente);

export const eliminar = (id) => axios.delete(`${API_URL}/${id}`);
