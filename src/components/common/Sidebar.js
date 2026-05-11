/**
 * Barra lateral de navegación
 * Proporciona acceso rápido a los módulos del sistema
 */

import React from 'react';
import { Nav } from 'react-bootstrap';
import { NavLink } from 'react-router-dom';
import { 
  FaTachometerAlt, 
  FaUsers, 
  FaBox, 
  FaReceipt, 
  FaChartLine,
  FaCog,
  FaQuestionCircle
} from 'react-icons/fa';

function Sidebar({ collapsed = false }) {
  const menuItems = [
    { path: '/dashboard', icon: <FaTachometerAlt />, label: 'Dashboard' },
    { path: '/clientes', icon: <FaUsers />, label: 'Clientes' },
    { path: '/productos', icon: <FaBox />, label: 'Productos' },
    { path: '/facturas', icon: <FaReceipt />, label: 'Facturas' },
    { path: '/reportes', icon: <FaChartLine />, label: 'Reportes' },
    { path: '/configuracion', icon: <FaCog />, label: 'Configuración' },
    { path: '/ayuda', icon: <FaQuestionCircle />, label: 'Ayuda' }
  ];

  const sidebarStyle = {
    position: 'fixed',
    top: '60px',
    left: 0,
    bottom: 0,
    width: collapsed ? '70px' : '260px',
    backgroundColor: '#2c3e50',
    transition: 'all 0.3s',
    zIndex: 1000,
    overflowY: 'auto'
  };

  const navLinkStyle = ({ isActive }) => ({
    color: isActive ? '#fff' : '#bdc3c7',
    backgroundColor: isActive ? '#34495e' : 'transparent',
    padding: '12px 20px',
    margin: '5px 10px',
    borderRadius: '8px',
    display: 'flex',
    alignItems: 'center',
    gap: '12px',
    textDecoration: 'none',
    transition: 'all 0.3s'
  });

  return (
    <div style={sidebarStyle}>
      <Nav className="flex-column mt-3">
        {menuItems.map((item, index) => (
          <NavLink
            key={index}
            to={item.path}
            style={navLinkStyle}
            end={item.path === '/dashboard'}
          >
            <span style={{ fontSize: '1.2rem' }}>{item.icon}</span>
            {!collapsed && <span>{item.label}</span>}
          </NavLink>
        ))}
      </Nav>
    </div>
  );
}

export default Sidebar;