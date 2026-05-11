/**
 * Servicio para gestión de productos (CRUD)
 * HU-07: Registro de productos fiscales
 */

import api from './api';

const BASE_URL = '/productos';

export const listarProductos = async () => {
  return await api.get(BASE_URL);
};

export const obtenerProducto = async (id) => {
  return await api.get(`${BASE_URL}/${id}`);
};

export const registrarProducto = async (producto) => {
  // Validaciones de datos
  if (!producto.nombre || producto.nombre.trim().length < 3) {
    throw new Error('El nombre debe tener al menos 3 caracteres');
  }
  if (!producto.codigo) {
    throw new Error('El código es obligatorio');
  }
  if (!/^[A-Za-z0-9-]{3,20}$/.test(producto.codigo)) {
    throw new Error('Código inválido (3-20 caracteres alfanuméricos)');
  }
  if (!producto.precio || producto.precio <= 0) {
    throw new Error('El precio debe ser mayor a cero');
  }
  return await api.post(BASE_URL, producto);
};

export const actualizarProducto = async (id, producto) => {
  return await api.put(`${BASE_URL}/${id}`, producto);
};

export const actualizarStock = async (id, stock) => {
  return await api.patch(`${BASE_URL}/${id}/stock?stock=${stock}`);
};

export const eliminarProducto = async (id) => {
  return await api.delete(`${BASE_URL}/${id}`);
};

export const buscarPorCodigo = async (codigo) => {
  return await api.get(`${BASE_URL}/buscar/codigo?codigo=${codigo}`);
};

export const productosStockBajo = async (limite = 5) => {
  return await api.get(`${BASE_URL}/stock-bajo?limite=${limite}`);
};