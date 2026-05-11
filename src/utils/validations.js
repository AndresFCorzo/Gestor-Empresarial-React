/**
 * Utilidades para validación de datos
 * Validaciones de formularios, NIT, correo, teléfono, etc.
 * 
 * @author Andres Felipe Corzo Angarita
 */

/**
 * Valida que el campo no esté vacío
 * @param {string} value - Valor a validar
 * @param {string} fieldName - Nombre del campo
 * @returns {string|null} Mensaje de error o null
 */
export const validateRequired = (value, fieldName = 'Campo') => {
  if (!value || value.toString().trim() === '') {
    return `${fieldName} es obligatorio`;
  }
  return null;
};

/**
 * Valida longitud mínima
 * @param {string} value - Valor a validar
 * @param {number} min - Longitud mínima
 * @param {string} fieldName - Nombre del campo
 * @returns {string|null} Mensaje de error o null
 */
export const validateMinLength = (value, min, fieldName = 'Campo') => {
  if (value && value.length < min) {
    return `${fieldName} debe tener al menos ${min} caracteres`;
  }
  return null;
};

/**
 * Valida longitud máxima
 * @param {string} value - Valor a validar
 * @param {number} max - Longitud máxima
 * @param {string} fieldName - Nombre del campo
 * @returns {string|null} Mensaje de error o null
 */
export const validateMaxLength = (value, max, fieldName = 'Campo') => {
  if (value && value.length > max) {
    return `${fieldName} no puede exceder ${max} caracteres`;
  }
  return null;
};

/**
 * Valida formato de NIT
 * @param {string} nit - NIT a validar
 * @returns {boolean} true si es válido
 */
export const isValidNit = (nit) => {
  if (!nit) return false;
  return /^\d{1,10}-\d$/.test(nit);
};

/**
 * Valida formato de correo electrónico
 * @param {string} email - Correo a validar
 * @returns {boolean} true si es válido
 */
export const isValidEmail = (email) => {
  if (!email) return true; // Email opcional
  const regex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  return regex.test(email);
};

/**
 * Valida formato de teléfono
 * @param {string} phone - Teléfono a validar
 * @returns {boolean} true si es válido
 */
export const isValidPhone = (phone) => {
  if (!phone) return true; // Teléfono opcional
  return /^\d{7,15}$/.test(phone);
};

/**
 * Valida formato de código de producto
 * @param {string} codigo - Código a validar
 * @returns {boolean} true si es válido
 */
export const isValidCodigo = (codigo) => {
  if (!codigo) return false;
  return /^[A-Za-z0-9-]{3,20}$/.test(codigo);
};

/**
 * Valida que un número sea positivo
 * @param {number} value - Valor a validar
 * @returns {boolean} true si es positivo
 */
export const isPositive = (value) => {
  return value > 0;
};

/**
 * Valida que un número no sea negativo
 * @param {number} value - Valor a validar
 * @returns {boolean} true si no es negativo
 */
export const isNotNegative = (value) => {
  return value >= 0;
};

/**
 * Valida rango de fecha
 * @param {Date} fechaInicio - Fecha inicio
 * @param {Date} fechaFin - Fecha fin
 * @returns {boolean} true si es válido
 */
export const isValidDateRange = (fechaInicio, fechaFin) => {
  if (!fechaInicio || !fechaFin) return true;
  return new Date(fechaInicio) <= new Date(fechaFin);
};

/**
 * Valida formulario de cliente
 * @param {Object} data - Datos del cliente
 * @returns {Object} Objeto con errores
 */
export const validateCliente = (data) => {
  const errors = {};
  
  if (!data.nombre || data.nombre.trim().length < 3) {
    errors.nombre = 'El nombre debe tener al menos 3 caracteres';
  }
  if (data.nombre && data.nombre.length > 100) {
    errors.nombre = 'El nombre no puede exceder 100 caracteres';
  }
  
  if (!data.nit) {
    errors.nit = 'El NIT es obligatorio';
  } else if (!isValidNit(data.nit)) {
    errors.nit = 'Formato de NIT inválido (Ej: 900123456-1)';
  }
  
  if (data.telefono && !isValidPhone(data.telefono)) {
    errors.telefono = 'El teléfono debe tener entre 7 y 15 dígitos';
  }
  
  if (data.correo && !isValidEmail(data.correo)) {
    errors.correo = 'El correo electrónico no es válido';
  }
  
  return errors;
};

/**
 * Valida formulario de producto
 * @param {Object} data - Datos del producto
 * @returns {Object} Objeto con errores
 */
export const validateProducto = (data) => {
  const errors = {};
  
  if (!data.nombre || data.nombre.trim().length < 3) {
    errors.nombre = 'El nombre debe tener al menos 3 caracteres';
  }
  
  if (!data.codigo) {
    errors.codigo = 'El código es obligatorio';
  } else if (!isValidCodigo(data.codigo)) {
    errors.codigo = 'Código inválido (3-20 caracteres alfanuméricos)';
  }
  
  if (!data.precio) {
    errors.precio = 'El precio es obligatorio';
  } else if (!isPositive(data.precio)) {
    errors.precio = 'El precio debe ser mayor a cero';
  }
  
  if (data.stock !== undefined && !isNotNegative(data.stock)) {
    errors.stock = 'El stock no puede ser negativo';
  }
  
  return errors;
};

/**
 * Valida formulario de factura
 * @param {Object} data - Datos de la factura
 * @returns {Object} Objeto con errores
 */
export const validateFactura = (data) => {
  const errors = {};
  
  if (!data.numeroFactura || data.numeroFactura.trim() === '') {
    errors.numeroFactura = 'El número de factura es obligatorio';
  }
  
  if (!data.idCliente) {
    errors.idCliente = 'Debe seleccionar un cliente';
  }
  
  if (!data.detalles || data.detalles.length === 0) {
    errors.detalles = 'La factura debe tener al menos un producto';
  }
  
  return errors;
};