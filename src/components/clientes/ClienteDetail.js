/**
 * Vista detallada de un cliente
 * Muestra información completa del cliente
 */

import React from 'react';
import { Modal, Row, Col, Badge } from 'react-bootstrap';
import { FaUser, FaIdCard, FaMapMarkerAlt, FaPhone, FaEnvelope, FaCalendarAlt } from 'react-icons/fa';

function ClienteDetail({ show, onHide, cliente }) {
  if (!cliente) return null;

  return (
    <Modal show={show} onHide={onHide} size="lg" centered>
      <Modal.Header closeButton>
        <Modal.Title>
          <FaUser className="me-2" />
          Detalle del Cliente
        </Modal.Title>
      </Modal.Header>
      <Modal.Body>
        <Row>
          <Col md={6}>
            <div className="mb-3 p-3 bg-light rounded">
              <strong className="d-flex align-items-center mb-2">
                <FaIdCard className="me-2 text-primary" />
                Información Básica
              </strong>
              <hr />
              <p><strong>ID:</strong> {cliente.idCliente}</p>
              <p><strong>Nombre:</strong> {cliente.nombre}</p>
              <p><strong>NIT:</strong> <Badge bg="secondary">{cliente.nit}</Badge></p>
            </div>
          </Col>
          
          <Col md={6}>
            <div className="mb-3 p-3 bg-light rounded">
              <strong className="d-flex align-items-center mb-2">
                <FaMapMarkerAlt className="me-2 text-primary" />
                Ubicación
              </strong>
              <hr />
              <p><strong>Dirección:</strong> {cliente.direccion || 'No registrada'}</p>
            </div>
          </Col>
          
          <Col md={6}>
            <div className="mb-3 p-3 bg-light rounded">
              <strong className="d-flex align-items-center mb-2">
                <FaPhone className="me-2 text-primary" />
                Contacto
              </strong>
              <hr />
              <p><strong>Teléfono:</strong> {cliente.telefono || 'No registrado'}</p>
              <p><strong>Correo:</strong> {cliente.correo || 'No registrado'}</p>
            </div>
          </Col>
          
          <Col md={6}>
            <div className="mb-3 p-3 bg-light rounded">
              <strong className="d-flex align-items-center mb-2">
                <FaCalendarAlt className="me-2 text-primary" />
                Registro
              </strong>
              <hr />
              <p><strong>Fecha Registro:</strong> {new Date(cliente.fechaRegistro).toLocaleDateString()}</p>
            </div>
          </Col>
        </Row>
      </Modal.Body>
    </Modal>
  );
}

export default ClienteDetail;