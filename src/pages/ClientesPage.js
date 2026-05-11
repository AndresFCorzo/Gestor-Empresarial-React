/**
 * Página principal de gestión de clientes
 * Integra lista, formulario y detalle
 */

import React, { useState } from 'react';
import ClienteList from '../components/clientes/ClienteList';
import ClienteForm from '../components/clientes/ClienteForm';
import ClienteDetail from '../components/clientes/ClienteDetail';

function ClientesPage() {
  const [showForm, setShowForm] = useState(false);
  const [showDetail, setShowDetail] = useState(false);
  const [selectedCliente, setSelectedCliente] = useState(null);
  const [refreshKey, setRefreshKey] = useState(0);

  const handleEdit = (cliente) => {
    setSelectedCliente(cliente);
    setShowForm(true);
  };

  const handleView = (cliente) => {
    setSelectedCliente(cliente);
    setShowDetail(true);
  };

  const handleFormSuccess = () => {
    setShowForm(false);
    setSelectedCliente(null);
    setRefreshKey(prev => prev + 1);
  };

  return (
    <div className="fade-in">
      <ClienteList 
        key={refreshKey}
        onEdit={handleEdit}
        onView={handleView}
      />
      
      <ClienteForm
        show={showForm}
        onHide={() => {
          setShowForm(false);
          setSelectedCliente(null);
        }}
        cliente={selectedCliente}
        onSuccess={handleFormSuccess}
      />
      
      <ClienteDetail
        show={showDetail}
        onHide={() => {
          setShowDetail(false);
          setSelectedCliente(null);
        }}
        cliente={selectedCliente}
      />
    </div>
  );
}

export default ClientesPage;