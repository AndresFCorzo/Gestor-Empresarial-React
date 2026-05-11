/**
 * Barra de navegación superior
 * Muestra información del usuario y opciones de navegación
 */

import React, { useContext } from 'react';
import { useNavigate } from 'react-router-dom';
import { Navbar as BootstrapNavbar, Nav, Container, Dropdown } from 'react-bootstrap';
import { FaUserCircle, FaSignOutAlt, FaChartLine, FaBox, FaUsers, FaReceipt } from 'react-icons/fa';
import { AuthContext } from '../../App';

function Navbar() {
  const { usuario, logout } = useContext(AuthContext);
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  return (
    <BootstrapNavbar bg="dark" variant="dark" expand="lg" className="shadow-sm">
      <Container fluid>
        <BootstrapNavbar.Brand href="/dashboard" className="d-flex align-items-center">
          <FaChartLine className="me-2" />
          <strong>Gestor Empresarial</strong>
        </BootstrapNavbar.Brand>
        
        <BootstrapNavbar.Toggle aria-controls="navbar-nav" />
        <BootstrapNavbar.Collapse id="navbar-nav">
          <Nav className="me-auto">
            <Nav.Link href="/dashboard">
              <FaChartLine className="me-1" /> Dashboard
            </Nav.Link>
            <Nav.Link href="/clientes">
              <FaUsers className="me-1" /> Clientes
            </Nav.Link>
            <Nav.Link href="/productos">
              <FaBox className="me-1" /> Productos
            </Nav.Link>
            <Nav.Link href="/facturas">
              <FaReceipt className="me-1" /> Facturas
            </Nav.Link>
            <Nav.Link href="/reportes">
              <FaChartLine className="me-1" /> Reportes
            </Nav.Link>
          </Nav>
          
          <Dropdown align="end">
            <Dropdown.Toggle variant="dark" id="dropdown-user" className="d-flex align-items-center">
              <FaUserCircle className="me-2" size={20} />
              {usuario?.nombre || 'Usuario'}
            </Dropdown.Toggle>
            <Dropdown.Menu>
              <Dropdown.Item disabled>
                <small>{usuario?.correo}</small>
              </Dropdown.Item>
              <Dropdown.Item disabled>
                <small className="text-muted">Rol: {usuario?.rol}</small>
              </Dropdown.Item>
              <Dropdown.Divider />
              <Dropdown.Item onClick={handleLogout}>
                <FaSignOutAlt className="me-2" /> Cerrar Sesión
              </Dropdown.Item>
            </Dropdown.Menu>
          </Dropdown>
        </BootstrapNavbar.Collapse>
      </Container>
    </BootstrapNavbar>
  );
}

export default Navbar;