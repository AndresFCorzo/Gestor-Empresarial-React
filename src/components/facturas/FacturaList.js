/**
 * Lista de facturas con opciones de visualización y anulación
 * HU-01: Automatización de facturación
 */

import React, { useState, useEffect } from 'react';
import { Table, Button, Badge } from 'react-bootstrap';
import { FaEye, FaBan } from 'react-icons/fa';
import { toast } from 'react-toastify';
import { listarFacturas, anularFactura } from '../../services/facturaService';
import LoadingSpinner from '../common/LoadingSpinner';
import ConfirmModal from '../common/ConfirmModal';

function FacturaList({ onView }) {
  const [facturas, setFacturas] = useState([]);
  const [loading, setLoading] = useState(true);
  const [showConfirm, setShowConfirm] = useState(false);
  const [selectedFactura, setSelectedFactura] = useState(null);

  const cargarFacturas = async () => {
    setLoading(true);
    try {
      const data = await listarFacturas();
      setFacturas(data);
    } catch (error) {
      toast.error(error.message || 'Error al cargar facturas');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    cargarFacturas();
  }, []);

  const handleAnular = async () => {
    if (!selectedFactura) return;
    
    try {
      await anularFactura(selectedFactura.idFactura);
      toast.success('Factura anulada exitosamente');
      setShowConfirm(false);
      cargarFacturas();
    } catch (error) {
      toast.error(error.message || 'Error al anular factura');
    }
  };

  const handleConfirmAnular = (factura) => {
    if (factura.estado === 'ANULADA') {
      toast.warning('Esta factura ya está anulada');
      return;
    }
    setSelectedFactura(factura);
    setShowConfirm(true);
  };

  const getEstadoBadge = (estado) => {
    switch (estado) {
      case 'EMITIDA':
        return <Badge bg="success">EMITIDA</Badge>;
      case 'ANULADA':
        return <Badge bg="danger">ANULADA</Badge>;
      default:
        return <Badge bg="warning">PENDIENTE</Badge>;
    }
  };

  if (loading) return <LoadingSpinner message="Cargando facturas..." />;

  return (
    <>
      <div className="d-flex justify-content-between align-items-center mb-4">
        <h2 className="mb-0">Lista de Facturas</h2>
      </div>

      <div className="card">
        <div className="card-body p-0">
          <div className="table-responsive">
            <Table hover className="mb-0">
              <thead className="table-dark">
                <tr>
                  <th>ID</th>
                  <th>N° Factura</th>
                  <th>Fecha</th>
                  <th>Cliente</th>
                  <th>Total</th>
                  <th>Estado</th>
                  <th>Acciones</th>
                </tr>
              </thead>
              <tbody>
                {facturas.length === 0 ? (
                  <tr>
                    <td colSpan="7" className="text-center py-4">
                      No hay facturas registradas
                    </td>
                  </tr>
                ) : (
                  facturas.map((factura) => (
                    <tr key={factura.idFactura}>
                      <td>{factura.idFactura}</td>
                      <td>{factura.numeroFactura}</td>
                      <td>{new Date(factura.fecha).toLocaleDateString()}</td>
                      <td>{factura.cliente?.nombre || 'N/A'}</td>
                      <td>${factura.total?.toLocaleString()}</td>
                      <td>{getEstadoBadge(factura.estado)}</td>
                      <td>
                        <Button 
                          variant="info" 
                          size="sm" 
                          className="me-2"
                          onClick={() => onView(factura)}
                        >
                          <FaEye />
                        </Button>
                        <Button 
                          variant="danger" 
                          size="sm"
                          onClick={() => handleConfirmAnular(factura)}
                          disabled={factura.estado === 'ANULADA'}
                        >
                          <FaBan />
                        </Button>
                      </td>
                    </tr>
                  ))
                )}
              </tbody>
            </Table>
          </div>
        </div>
      </div>

      <ConfirmModal
        show={showConfirm}
        onHide={() => setShowConfirm(false)}
        onConfirm={handleAnular}
        title="Anular Factura"
        message={`¿Está seguro que desea anular la factura "${selectedFactura?.numeroFactura}"? Esta acción no se puede deshacer.`}
      />
    </>
  );
}

export default FacturaList;