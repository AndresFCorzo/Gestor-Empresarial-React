/**
 * Utilidades para formateo de datos
 * Moneda, fechas, números, etc.
 * 
 * @author Andres Felipe Corzo Angarita
 */

/**
 * Formatea un número como moneda COP
 * @param {number} value - Valor a formatear
 * @returns {string} Valor formateado (Ej: $1,234,567)
 */
export const formatCurrency = (value) => {
  if (value === undefined || value === null) return '$0';
  return new Intl.NumberFormat('es-CO', {
    style: 'currency',
    currency: 'COP',
    minimumFractionDigits: 0,
    maximumFractionDigits: 0
  }).format(value);
};

/**
 * Formatea un número como moneda con decimales
 * @param {number} value - Valor a formatear
 * @returns {string} Valor formateado (Ej: $1,234.56)
 */
export const formatCurrencyDecimal = (value) => {
  if (value === undefined || value === null) return '$0.00';
  return new Intl.NumberFormat('es-CO', {
    style: 'currency',
    currency: 'COP',
    minimumFractionDigits: 2,
    maximumFractionDigits: 2
  }).format(value);
};

/**
 * Formatea un número con separadores de miles
 * @param {number} value - Valor a formatear
 * @returns {string} Valor formateado (Ej: 1,234,567)
 */
export const formatNumber = (value) => {
  if (value === undefined || value === null) return '0';
  return new Intl.NumberFormat('es-CO').format(value);
};

/**
 * Formatea una fecha a formato local
 * @param {string|Date} date - Fecha a formatear
 * @returns {string} Fecha formateada (Ej: 15/05/2025)
 */
export const formatDate = (date) => {
  if (!date) return '';
  const d = new Date(date);
  return d.toLocaleDateString('es-CO');
};

/**
 * Formatea una fecha con hora
 * @param {string|Date} date - Fecha a formatear
 * @returns {string} Fecha formateada (Ej: 15/05/2025 14:30)
 */
export const formatDateTime = (date) => {
  if (!date) return '';
  const d = new Date(date);
  return d.toLocaleDateString('es-CO') + ' ' + d.toLocaleTimeString('es-CO');
};

/**
 * Formatea un NIT
 * @param {string} nit - NIT a formatear
 * @returns {string} NIT formateado
 */
export const formatNit = (nit) => {
  if (!nit) return '';
  return nit.toUpperCase();
};

/**
 * Formatea un teléfono
 * @param {string} phone - Teléfono a formatear
 * @returns {string} Teléfono formateado
 */
export const formatPhone = (phone) => {
  if (!phone) return '';
  const cleaned = phone.replace(/\D/g, '');
  if (cleaned.length === 10) {
    return `${cleaned.slice(0, 3)} ${cleaned.slice(3, 6)} ${cleaned.slice(6)}`;
  }
  return phone;
};

/**
 * Trunca un texto a una longitud máxima
 * @param {string} text - Texto a truncar
 * @param {number} maxLength - Longitud máxima
 * @returns {string} Texto truncado
 */
export const truncateText = (text, maxLength = 50) => {
  if (!text || text.length <= maxLength) return text;
  return text.substring(0, maxLength) + '...';
};

/**
 * Convierte un texto a mayúsculas iniciales
 * @param {string} text - Texto a convertir
 * @returns {string} Texto con mayúsculas iniciales
 */
export const capitalize = (text) => {
  if (!text) return '';
  return text.charAt(0).toUpperCase() + text.slice(1).toLowerCase();
};

/**
 * Formatea un porcentaje
 * @param {number} value - Valor a formatear
 * @returns {string} Porcentaje formateado (Ej: 19%)
 */
export const formatPercentage = (value) => {
  if (value === undefined || value === null) return '0%';
  return `${value}%`;
};