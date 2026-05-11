/**
 * Componente de pie de página
 * Muestra información de copyright y enlaces útiles
 * 
 * @author Andres Felipe Corzo Angarita
 */

import React from 'react';
import { Container, Row, Col } from 'react-bootstrap';
import { FaGithub, FaLinkedin, FaEnvelope } from 'react-icons/fa';

function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-dark text-white mt-auto py-4">
      <Container>
        <Row>
          <Col md={4} className="text-center text-md-start mb-3 mb-md-0">
            <h6 className="text-uppercase fw-bold">Gestor Empresarial</h6>
            <p className="small text-muted mb-0">
              Sistema de gestión contable y administrativa para pequeñas y medianas empresas.
            </p>
          </Col>
          
          <Col md={4} className="text-center mb-3 mb-md-0">
            <h6 className="text-uppercase fw-bold">Enlaces</h6>
            <ul className="list-unstyled small">
              <li><a href="/dashboard" className="text-muted text-decoration-none">Dashboard</a></li>
              <li><a href="/clientes" className="text-muted text-decoration-none">Clientes</a></li>
              <li><a href="/productos" className="text-muted text-decoration-none">Productos</a></li>
              <li><a href="/facturas" className="text-muted text-decoration-none">Facturas</a></li>
            </ul>
          </Col>
          
          <Col md={4} className="text-center text-md-end">
            <h6 className="text-uppercase fw-bold">Contacto</h6>
            <p className="small text-muted mb-2">
              <FaEnvelope className="me-2" />
              soporte@gestorempresarial.com
            </p>
            <div className="d-flex justify-content-center justify-content-md-end gap-3">
              <a href="#" className="text-muted"><FaGithub size={20} /></a>
              <a href="#" className="text-muted"><FaLinkedin size={20} /></a>
            </div>
          </Col>
        </Row>
        <hr className="bg-secondary my-3" />
        <div className="text-center small text-muted">
          &copy; {currentYear} Gestor Empresarial Integrado. Todos los derechos reservados.
          <br />
          <span className="small">
            Desarrollado por Andres Felipe Corzo Angarita & Thomas Felipe Colmenares Perdomo - SENA
          </span>
        </div>
      </Container>
    </footer>
  );
}

export default Footer;