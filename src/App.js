/**
 * Componente principal de la aplicación
 * Configura las rutas y el contexto de autenticación
 */

import React, { useState, useEffect } from 'react';
import { Routes, Route, Navigate } from 'react-router-dom';
import { ToastContainer } from 'react-toastify';
import 'bootstrap/dist/css/bootstrap.min.css';
import './App.css';

// Componentes
import Navbar from './components/common/Navbar';
import PrivateRoute from './components/auth/PrivateRoute';
import Login from './components/auth/Login';

// Páginas
import Dashboard from './pages/Dashboard';
import ClientesPage from './pages/ClientesPage';
import ProductosPage from './pages/ProductosPage';
import FacturasPage from './pages/FacturasPage';
import ReportesPage from './pages/ReportesPage';

// Contexto de autenticación
export const AuthContext = React.createContext();

function App() {
  const [usuario, setUsuario] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // Verificar si hay usuario en localStorage
    const storedUser = localStorage.getItem('usuario');
    if (storedUser) {
      setUsuario(JSON.parse(storedUser));
    }
    setLoading(false);
  }, []);

  const login = (userData) => {
    setUsuario(userData);
    localStorage.setItem('usuario', JSON.stringify(userData));
  };

  const logout = () => {
    setUsuario(null);
    localStorage.removeItem('usuario');
  };

  if (loading) {
    return (
      <div className="d-flex justify-content-center align-items-center vh-100">
        <div className="spinner-border text-primary" role="status">
          <span className="visually-hidden">Cargando...</span>
        </div>
      </div>
    );
  }

  return (
    <AuthContext.Provider value={{ usuario, login, logout }}>
      <ToastContainer
        position="top-right"
        autoClose={5000}
        hideProgressBar={false}
        newestOnTop
        closeOnClick
        rtl={false}
        pauseOnFocusLoss
        draggable
        pauseOnHover
        theme="light"
      />
      {usuario ? (
        <>
          <Navbar />
          <div className="app-container">
            <Routes>
              <Route path="/" element={<Navigate to="/dashboard" />} />
              <Route path="/dashboard" element={<PrivateRoute><Dashboard /></PrivateRoute>} />
              <Route path="/clientes/*" element={<PrivateRoute><ClientesPage /></PrivateRoute>} />
              <Route path="/productos/*" element={<PrivateRoute><ProductosPage /></PrivateRoute>} />
              <Route path="/facturas/*" element={<PrivateRoute><FacturasPage /></PrivateRoute>} />
              <Route path="/reportes" element={<PrivateRoute><ReportesPage /></PrivateRoute>} />
            </Routes>
          </div>
        </>
      ) : (
        <Routes>
          <Route path="/login" element={<Login onLogin={login} />} />
          <Route path="*" element={<Navigate to="/login" />} />
        </Routes>
      )}
    </AuthContext.Provider>
  );
}

export default App;