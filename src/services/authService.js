/**
 * Servicio de autenticación
 */

import api from './api';

export const login = async (correo, contrasena) => {
  return await api.post('/auth/login', { correo, contrasena });
};

export const registro = async (usuario) => {
  return await api.post('/auth/registro', usuario);
};

export const logout = () => {
  localStorage.removeItem('usuario');
};