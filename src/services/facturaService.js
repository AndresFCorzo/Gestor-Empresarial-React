/**
 * Servicio para gestión de facturación
 * HU-01: Automatización de facturación
 * HU-06: Reportes contables
 */

import api from './api';

const BASE_URL = '/facturas';

export const listarFacturas = async () => {
  return await api.get(BASE_URL);
};

export const obtenerFactura = async (id) => {
  return await api.get(`${BASE_URL}/${id}`);
};

export const emitirFactura = async (factura) => {
  // Validaciones de datos
  if (!factura.numeroFactura) {
    throw new Error('El número de factura es obligatorio');
  }
  if (!factura.idCliente) {
    throw new Error('Debe seleccionar un cliente');
  }
  if (!factura.detalles || factura.detalles.length === 0) {
    throw new Error('La factura debe tener al menos un producto');
  }
  for (const detalle of factura.detalles) {
    if (detalle.cantidad <= 0) {
      throw new Error('La cantidad debe ser mayor a cero');
    }
  }
  return await api.post(BASE_URL, factura);
};

export const anularFactura = async (id) => {
  return await api.put(`${BASE_URL}/${id}/anular`);
};

export const facturasPorCliente = async (idCliente) => {
  return await api.get(`${BASE_URL}/cliente/${idCliente}`);
};

export const facturasPorEstado = async (estado) => {
  return await api.get(`${BASE_URL}/estado/${estado}`);
};

export const reporteVentas = async (fechaInicio, fechaFin) => {
  return await api.get(`${BASE_URL}/reporte/ventas?inicio=${fechaInicio}&fin=${fechaFin}`);
};