/**
 * Página principal de gestión de productos
 * Integra lista, formulario y detalle
 */

import React, { useState } from 'react';
import ProductoList from '../components/productos/ProductoList';
import ProductoForm from '../components/productos/ProductoForm';
import ProductoDetail from '../components/productos/ProductoDetail';

function ProductosPage() {
  const [showForm, setShowForm] = useState(false);
  const [showDetail, setShowDetail] = useState(false);
  const [selectedProducto, setSelectedProducto] = useState(null);
  const [refreshKey, setRefreshKey] = useState(0);

  const handleEdit = (producto) => {
    setSelectedProducto(producto);
    setShowForm(true);
  };

  const handleView = (producto) => {
    setSelectedProducto(producto);
    setShowDetail(true);
  };

  const handleFormSuccess = () => {
    setShowForm(false);
    setSelectedProducto(null);
    setRefreshKey(prev => prev + 1);
  };

  return (
    <div className="fade-in">
      <ProductoList 
        key={refreshKey}
        onEdit={handleEdit}
        onView={handleView}
      />
      
      <ProductoForm
        show={showForm}
        onHide={() => {
          setShowForm(false);
          setSelectedProducto(null);
        }}
        producto={selectedProducto}
        onSuccess={handleFormSuccess}
      />
      
      <ProductoDetail
        show={showDetail}
        onHide={() => {
          setShowDetail(false);
          setSelectedProducto(null);
        }}
        producto={selectedProducto}
      />
    </div>
  );
}

export default ProductosPage;