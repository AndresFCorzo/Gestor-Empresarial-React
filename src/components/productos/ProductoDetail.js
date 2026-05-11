/**
 * Vista detallada de un producto
 * Muestra información completa incluyendo cálculos de IVA
 * 
 * @author Andres Felipe Corzo Angarita
 */

import React from 'react';
import { Modal, Row, Col, Badge, Table } from 'react-bootstrap';
import { FaBox, FaTag, FaMoneyBill, FaLayerGroup, FaPercent, FaCalculator } from 'react-icons/fa';

function ProductoDetail({ show, onHide, producto }) {
  if (!producto) return null;

  const precioConIva = producto.aplicaIva 
    ? producto.precio * (1 + producto.porcentajeIva / 100)
    : producto.precio;
  
  const valorIva = producto.aplicaIva 
    ? producto.precio * (producto.porcentajeIva / 100)
    : 0;

  return (
    <Modal show={show} onHide={onHide} size="lg" centered className="fade-in">
      <Modal.Header closeButton>
        <Modal.Title>
          <FaBox className="me-2 text-primary" />
          Detalle del Producto
        </Modal.Title>
      </Modal.Header>
      <Modal.Body>
        <Row>
          <Col md={6}>
            <div className="mb-3 p-3 bg-light rounded">
              <strong className="d-flex align-items-center mb-2">
                <FaTag className="me-2 text-primary" />
                Información General
              </strong>
              <hr />
              <p><strong>ID:</strong> {producto.idProducto}</p>
              <p><strong>Código:</strong> <Badge bg="secondary">{producto.codigo}</Badge></p>
              <p><strong>Nombre:</strong> {producto.nombre}</p>
              <p><strong>Categoría:</strong> {producto.categoria || 'Sin categoría'}</p>
            </div>
          </Col>
          
          <Col md={6}>
            <div className="mb-3 p-3 bg-light rounded">
              <strong className="d-flex align-items-center mb-2">
                <FaLayerGroup className="me-2 text-primary" />
                Stock
              </strong>
              <hr />
              <p>
                <strong>Stock actual:</strong>{' '}
                <Badge bg={producto.stock <= 5 ? 'danger' : producto.stock <= 10 ? 'warning' : 'success'}>
                  {producto.stock} unidades
                </Badge>
              </p>
              {producto.stock <= 5 && (
                <p className="text-warning small">⚠️ Stock bajo, se recomienda reabastecer</p>
              )}
            </div>
          </Col>
          
          <Col md={12}>
            <div className="mb-3 p-3 bg-light rounded">
              <strong className="d-flex align-items-center mb-2">
                <FaMoneyBill className="me-2 text-primary" />
                Información Fiscal
              </strong>
              <hr />
              <Table borderless size="sm" className="mb-0">
                <tbody>
                  <tr>
                    <th style={{ width: '40%' }}>Precio Base:</th>
                    <td>${producto.precio?.toLocaleString()}</td>
                  </tr>
                  <tr>
                    <th>Condición fiscal:</th>
                    <td>
                      {producto.aplicaIva ? (
                        <Badge bg="info">Sujeto a IVA ({producto.porcentajeIva}%)</Badge>
                      ) : (
                        <Badge bg="secondary">Exento de IVA</Badge>
                      )}
                    </td>
                  </tr>
                  {producto.aplicaIva && (
                    <>
                      <tr>
                        <th>Valor IVA ({producto.porcentajeIva}%):</th>
                        <td>${valorIva?.toLocaleString()}</td>
                      </tr>
                      <tr className="table-primary">
                        <th><strong>Precio con IVA:</strong></th>
                        <td><strong>${precioConIva?.toLocaleString()}</strong></td>
                      </tr>
                    </>
                  )}
                </tbody>
              </Table>
            </div>
          </Col>
        </Row>
      </Modal.Body>
    </Modal>
  );
}

export default ProductoDetail;