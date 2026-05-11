/**
 * Servicio para gestión de clientes (CRUD)
 * HU-01: Gestión de clientes
 */

import api from './api';

const BASE_URL = '/clientes';

export const listarClientes = async () => {
  return await api.get(BASE_URL);
};

export const obtenerCliente = async (id) => {
  return await api.get(`${BASE_URL}/${id}`);
};

export const registrarCliente = async (cliente) => {
  // Validaciones de datos
  if (!cliente.nombre || cliente.nombre.trim().length < 3) {
    throw new Error('El nombre debe tener al menos 3 caracteres');
  }
  if (!cliente.nit) {
    throw new Error('El NIT es obligatorio');
  }
  if (!/^\d{1,10}-\d$/.test(cliente.nit)) {
    throw new Error('Formato de NIT inválido (Ej: 900123456-1)');
  }
  return await api.post(BASE_URL, cliente);
};

export const actualizarCliente = async (id, cliente) => {
  return await api.put(`${BASE_URL}/${id}`, cliente);
};

export const eliminarCliente = async (id) => {
  return await api.delete(`${BASE_URL}/${id}`);
};

export const buscarPorNit = async (nit) => {
  return await api.get(`${BASE_URL}/buscar/nit?nit=${nit}`);
};

export const buscarPorNombre = async (nombre) => {
  return await api.get(`${BASE_URL}/buscar/nombre?nombre=${nombre}`);
};