/**
 * Página principal de gestión de facturas
 * Integra lista, formulario y detalle
 * HU-01: Automatización de facturación
 */

import React, { useState } from 'react';
import { Button } from 'react-bootstrap';
import { FaPlus } from 'react-icons/fa';
import FacturaList from '../components/facturas/FacturaList';
import FacturaForm from '../components/facturas/FacturaForm';
import FacturaDetail from '../components/facturas/FacturaDetail';

function FacturasPage() {
  const [showForm, setShowForm] = useState(false);
  const [showDetail, setShowDetail] = useState(false);
  const [selectedFactura, setSelectedFactura] = useState(null);
  const [refreshKey, setRefreshKey] = useState(0);

  const handleView = (factura) => {
    setSelectedFactura(factura);
    setShowDetail(true);
  };

  const handleFormSuccess = () => {
    setShowForm(false);
    setRefreshKey(prev => prev + 1);
  };

  return (
    <div className="fade-in">
      <div className="d-flex justify-content-between align-items-center mb-4">
        <h2 className="mb-0">Gestión de Facturas</h2>
        <Button variant="primary" onClick={() => setShowForm(true)}>
          <FaPlus className="me-2" /> Nueva Factura
        </Button>
      </div>

      <FacturaList 
        key={refreshKey}
        onView={handleView}
      />
      
      <FacturaForm
        show={showForm}
        onHide={() => setShowForm(false)}
        onSuccess={handleFormSuccess}
      />
      
      <FacturaDetail
        show={showDetail}
        onHide={() => {
          setShowDetail(false);
          setSelectedFactura(null);
        }}
        factura={selectedFactura}
      />
    </div>
  );
}

export default FacturasPage;