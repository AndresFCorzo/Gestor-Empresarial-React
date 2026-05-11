/**
 * Configuración de Axios para llamadas a la API
 */

import axios from 'axios';

const API_URL = process.env.REACT_APP_API_URL || 'http://localhost:8080/api';

const api = axios.create({
  baseURL: API_URL,
  timeout: 30000,
  headers: {
    'Content-Type': 'application/json',
  },
});

// Interceptor para manejar errores
api.interceptors.response.use(
  (response) => response.data,
  (error) => {
    if (error.response) {
      // El servidor respondió con un código de error
      const message = error.response.data?.error || error.response.data?.message || 'Error en la petición';
      throw new Error(message);
    } else if (error.request) {
      // La petición se hizo pero no hubo respuesta
      throw new Error('No se pudo conectar con el servidor');
    } else {
      // Algo pasó al configurar la petición
      throw new Error(error.message || 'Error desconocido');
    }
  }
);

export default api;